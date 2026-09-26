import React, { useState } from 'react';
import { UserSession } from '../../types';
import { storage } from '../../services/storageService';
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

interface LoginPageProps {
  onLoginSuccess: (session: UserSession) => void;
  onBackToLanding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBackToLanding }) => {
  const [role, setRole] = useState<'admin' | 'resident' | 'shop'>('admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('1234');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleRoleSelect = (newRole: 'admin' | 'resident' | 'shop') => {
    setRole(newRole);
    setErrorMessage(null);
    if (newRole === 'admin') {
      setUsername('admin');
      setPassword('1234');
    } else if (newRole === 'resident') {
      setUsername('apt4'); // Khalid Abdurrahman in Demo
      setPassword('1234');
    } else if (newRole === 'shop') {
      setUsername('shop1'); // Noor Pharmacy in Demo
      setPassword('1234');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const cleanUser = username.trim().toLowerCase();

      if (role === 'admin') {
        if (cleanUser === 'admin' && password === '1234') {
          onLoginSuccess({
            role: 'admin',
            username: 'admin',
            name: 'مدير الصندوق والنظام',
          });
          return;
        } else {
          setErrorMessage('اسم المستخدم أو كلمة المرور غير صحيحة (استخدم: admin / 1234)');
          return;
        }
      }

      // Check Resident or Shop
      const accounts = storage.getAccounts();
      const matched = accounts.find(
        a => a.username.toLowerCase() === cleanUser && a.type === role
      );

      if (matched) {
        onLoginSuccess({
          role: matched.type,
          username: matched.username,
          name: matched.name,
          buildingId: matched.buildingId,
          accountId: matched.id,
          unitNumber: matched.unitNumber,
        });
      } else {
        // Fallback demo login if matching username was not found
        const firstByType = accounts.find(a => a.type === role) || accounts[0];
        if (firstByType && password === '1234') {
          onLoginSuccess({
            role,
            username: cleanUser,
            name: `${firstByType.name}`,
            buildingId: firstByType.buildingId,
            accountId: firstByType.id,
            unitNumber: firstByType.unitNumber,
          });
        } else {
          setErrorMessage('بيانات الدخول غير صحيحة. يرجى التأكد من اسم المستخدم أو مراجعة إدارة المبنى.');
        }
      }
    }, 350);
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
      <div className="w-full max-w-sm bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-amber-500 mx-auto flex items-center justify-center text-slate-950 font-black text-xl shadow-xs mb-3">
            ص
          </div>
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
            <span className="font-bold text-slate-800 block">بيانات تجربة العرض:</span>
            {role === 'admin' ? (
              <p>المدير: <code className="font-bold text-amber-700">admin</code> · كلمة المرور: <code className="font-bold text-amber-700">1234</code></p>
            ) : role === 'resident' ? (
              <p>الساكن: <code className="font-bold text-amber-700">apt4</code> · كلمة المرور: <code className="font-bold text-amber-700">1234</code></p>
            ) : (
              <p>المحل: <code className="font-bold text-amber-700">shop1</code> · كلمة المرور: <code className="font-bold text-amber-700">1234</code></p>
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
