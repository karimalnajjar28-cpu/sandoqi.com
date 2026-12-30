import React, { useState } from 'react';
import { UserSession } from '../../types';
import { storage } from '../../services/storageService';
import { supabase } from '../../services/supabaseClient';

// حساب المدير في Supabase Auth. كلمة المرور لا تُخزَّن هنا ولا في المتصفح.
const ADMIN_EMAIL = 'admin@sandoqi.app';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight,
  AlertCircle,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { BrandMark } from '../brand/BrandMark';

interface LoginPageProps {
  onLoginSuccess: (session: UserSession) => void;
  onBackToLanding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBackToLanding }) => {
  const [role, setRole] = useState<'admin' | 'resident' | 'shop'>('admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleRoleSelect = (newRole: 'admin' | 'resident' | 'shop') => {
    setRole(newRole);
    setErrorMessage(null);
    if (newRole === 'admin') {
      setUsername('admin');
      setPassword('');
    } else if (newRole === 'resident') {
      setUsername('apt4'); // Khalid Abdurrahman in Demo
      setPassword('');
    } else if (newRole === 'shop') {
      setUsername('shop1'); // Noor Pharmacy in Demo
      setPassword('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // المدير: التحقق عبر Supabase Auth
    if (role === 'admin') {
      if (username.trim().toLowerCase() !== 'admin') {
        setErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة.');
        return;
      }
      if (!supabase) {
        setErrorMessage('خدمة تسجيل الدخول غير مُعدّة. تواصل مع الدعم.');
        return;
      }
      setIsLoading(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email: ADMIN_EMAIL,
        password,
      });
      setIsLoading(false);
      if (error || !data.session) {
        setErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة، أو تعذّر الاتصال بالخادم.');
        return;
      }
      onLoginSuccess({
        role: 'admin',
        username: 'admin',
        name: 'مدير الصندوق والنظام',
      });
      return;
    }

    // الساكن والمحل: التحقق من كلمة المرور عبر Supabase، ثم التأكد أن الدور صحيح
    const cleanUser = username.trim().toLowerCase();
    if (!supabase) {
      setErrorMessage('خدمة تسجيل الدخول غير مُعدّة. تواصل مع الدعم.');
      return;
    }
    setIsLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: `${cleanUser}@sandoqi.app`,
      password,
    });
    if (error || !data.user) {
      setIsLoading(false);
      setErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة، أو تعذّر الاتصال بالخادم.');
      return;
    }

    // الدور لازم يطابق: الساكن لا يدخل كمحل والعكس
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, account_id')
      .eq('id', data.user.id)
      .maybeSingle();
    setIsLoading(false);
    if (!profile || profile.role !== role) {
      await supabase.auth.signOut();
      setErrorMessage('هذا الحساب غير مسجل بهذا النوع. اختر النوع الصحيح.');
      return;
    }

    // تحميل بيانات المبنى من السيرفر، ثم البحث عن الحساب المرتبط بالدخول
    const loaded = await storage.hydrate();
    const matched = loaded ? storage.getAccounts().find(a => a.id === profile.account_id) : undefined;
    if (!matched) {
      await supabase.auth.signOut();
      setErrorMessage('تعذّر تحميل بيانات الحساب. حاول مرة أخرى أو راجع إدارة المبنى.');
      return;
    }

    onLoginSuccess({
      role: matched.type,
      username: matched.username,
      name: matched.name,
      buildingId: matched.buildingId,
      accountId: matched.id,
      unitNumber: matched.unitNumber,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 selection:bg-amber-100 selection:text-amber-900">
      
      {/* Top back link */}
      <div className="w-full max-w-sm mb-4 flex items-center justify-between">
        <button
          onClick={onBackToLanding}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </button>

        <span className="text-[11px] text-slate-400 font-medium">اتصال آمن ومشفّر</span>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-sm bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs anim-fade-up">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <BrandMark size={60} className="mx-auto mb-3" />
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">صندوقي</h1>
          <p className="text-xs text-slate-500 mt-1">
            تسجيل الدخول إلى حساب الصندوق
          </p>
        </div>

        {/* Role Segmented Selector */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl mb-5 text-xs font-bold border border-slate-200/70">
          <button
            type="button"
            onClick={() => handleRoleSelect('admin')}
            className={`min-h-[40px] py-1.5 rounded-lg transition-all ${
              role === 'admin'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            مدير المبنى
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('resident')}
            className={`min-h-[40px] py-1.5 rounded-lg transition-all ${
              role === 'resident'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            ساكن شقة
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('shop')}
            className={`min-h-[40px] py-1.5 rounded-lg transition-all ${
              role === 'shop'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            محل تجاري
          </button>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {role === 'admin' ? 'اسم مستخدم المدير' : 'اسم المستخدم أو رقم الوحدة'}
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder={role === 'admin' ? 'admin' : 'apt4 أو shop1'}
                className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors text-left font-mono"
              />
              <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors text-left font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center absolute left-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Demo Hint */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 space-y-1">
            <span className="font-bold text-slate-800 block">أمثلة لأسماء الدخول:</span>
            {role === 'admin' ? (
              <p>المدير: <code className="font-bold text-amber-700">admin</code> · كلمة المرور: الخاصة بالمدير</p>
            ) : role === 'resident' ? (
              <p>الساكن: <code className="font-bold text-amber-700">apt4</code> · كلمة المرور: التي أعطتك إياها الإدارة</p>
            ) : (
              <p>المحل: <code className="font-bold text-amber-700">shop1</code> · كلمة المرور: التي أعطتك إياها الإدارة</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full min-h-[48px] py-3 bg-amber-500 hover:bg-amber-400 active:scale-[0.99] text-slate-950 font-bold rounded-xl text-sm transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>تسجيل الدخول</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
          منصة سحابية لإدارة عقارات ومجمعات سكنية
        </div>
      </div>
    </div>
  );
};
