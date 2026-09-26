import React, { useState } from 'react';
import { Building } from '../../types';
import { storage } from '../../services/storageService';
import { 
  Settings as SettingsIcon, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  Building2, 
  Phone, 
  DollarSign, 
  Bell,
  Lock,
  Database
} from 'lucide-react';

interface SettingsManagerProps {
  building: Building;
  onRefresh: () => void;
}

export const SettingsManager: React.FC<SettingsManagerProps> = ({ building, onRefresh }) => {
  const [name, setName] = useState(building.name);
  const [address, setAddress] = useState(building.address);
  const [currency, setCurrency] = useState(building.currency || '₪');
  const [defaultSubscription, setDefaultSubscription] = useState(building.defaultSubscription || 150);
  const [contactPhone, setContactPhone] = useState(building.contactPhone || '');
  const [whatsappNumber, setWhatsappNumber] = useState(building.whatsappNumber || '');
  const [floors, setFloors] = useState(building.floors || 4);
  const [apartmentCount, setApartmentCount] = useState(building.apartmentCount || 12);
  const [shopCount, setShopCount] = useState(building.shopCount || 2);
  const [notes, setNotes] = useState(building.notes || '');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: Building = {
      ...building,
      name: name.trim(),
      address: address.trim(),
      currency,
      defaultSubscription: Number(defaultSubscription) || 100,
      contactPhone: contactPhone.trim(),
      whatsappNumber: whatsappNumber.trim(),
      floors: Number(floors) || 1,
      apartmentCount: Number(apartmentCount) || 0,
      shopCount: Number(shopCount) || 0,
      notes: notes.trim(),
    };

    storage.saveBuilding(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    onRefresh();
  };

  const handleResetDemo = () => {
    if (confirm('هل ترغب في إعادة تعيين كافة البيانات إلى بيانات العرض التجريبية النموذجية؟ سيتم حذف التعديلات غير المحفوظة.')) {
      storage.resetToDemoData();
      onRefresh();
      alert('تمت استعادة البيانات التجريبية بنجاح.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-800">إعدادات الصندوق والمبنى</h2>
            <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-md">
              {building.name}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            تخصيص الهوية والعملة المعتمدة وأرقام التواصل وقيمة الاشتراكات الافتراضية لهذا المبنى.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            تم حفظ التعديلات بنجاح!
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Card 1: General Info */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-5 h-5 text-amber-600" />
            <h3 className="text-sm font-bold text-slate-800">بيانات المبنى والعنوان</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">اسم المبنى أو المجمع *</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">العنوان والموقع</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">عدد الطوابق</label>
              <input
                type="number"
                min="1"
                value={floors}
                onChange={e => setFloors(parseInt(e.target.value) || 1)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">عدد الشقق السكنية</label>
              <input
                type="number"
                min="0"
                value={apartmentCount}
                onChange={e => setApartmentCount(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">عدد المحلات التجارية</label>
              <input
                type="number"
                min="0"
                value={shopCount}
                onChange={e => setShopCount(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Card 2: Financial Settings */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-800">الإعدادات المالية والعملة</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">رمز العملة المعتمد</label>
              <select
                value={currency}
                onChange={e => setCurrency(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 font-bold"
              >
                <option value="₪">₪ (شيكل جديد)</option>
                <option value="$">$ (دولار أمريكي)</option>
                <option value="د.أ">د.أ (دينار أردني)</option>
                <option value="ر.س">ر.س (ريال سعودي)</option>
                <option value="ج.م">ج.م (جنيه مصري)</option>
                <option value="د.إ">د.إ (درهم إماراتي)</option>
                <option value="د.ك">د.ك (دينار كويتي)</option>
              </select>
              <span className="text-[11px] text-slate-400 mt-1 block">
                تطبق هذه العملة على كافة الإيصالات والتقارير المالية للمبنى.
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الاشتراك الشهري الافتراضي</label>
              <input
                type="number"
                min="0"
                value={defaultSubscription}
                onChange={e => setDefaultSubscription(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 font-bold"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                القيمة التلقائية عند إضافة وحدة جديدة (يمكن تعديلها لكل وحدة بشكل مستقل).
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Contact and Notifications */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-800">بيانات التواصل وإشعارات WhatsApp</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">هاتف الإدارة أو الحارس</label>
              <input
                type="text"
                value={contactPhone}
                onChange={e => setContactPhone(e.target.value)}
                placeholder="+970 599 123 456"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 text-left font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">رقم WhatsApp لإرسال الإيصالات</label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={e => setWhatsappNumber(e.target.value)}
                placeholder="+970 599 123 456"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 text-left font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظات وتعليمات عامة للمبنى</label>
            <textarea
              rows={2}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="معلومات إضافية تظهر في تذييل الإيصالات أو للمقيمين..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
          >
            <Save className="w-4 h-4" />
            حفظ إعدادات المبنى
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 text-slate-600 hover:text-rose-600 hover:border-rose-300 rounded-xl text-xs font-bold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            استعادة بيانات Demo التجريبية
          </button>
        </div>
      </form>
    </div>
  );
};
