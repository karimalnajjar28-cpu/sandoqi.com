import React, { useState } from 'react';
import { Building } from '../../types';
import { storage } from '../../services/storageService';
import { formatCurrency } from '../../services/financialService';
import { 
  Building2, 
  Plus, 
  MapPin, 
  Layers, 
  Phone, 
  MessageSquare, 
  Check, 
  Edit3, 
  Trash2, 
  X,
  ExternalLink,
  Store,
  Home
} from 'lucide-react';
import { subscriptionService } from '../../services/subscriptionService';
import { ENTITLEMENTS, PLAN_LABEL } from '../../data/plans';

interface BuildingManagerProps {
  buildings: Building[];
  activeBuildingId: string;
  onSelectBuilding: (id: string) => void;
  onRefresh: () => void;
}

export const BuildingManager: React.FC<BuildingManagerProps> = ({
  buildings,
  activeBuildingId,
  onSelectBuilding,
  onRefresh,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState<Building | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [floors, setFloors] = useState(4);
  const [apartments, setApartments] = useState(12);
  const [shops, setShops] = useState(2);
  const [subscription, setSubscription] = useState(150);
  const [currency, setCurrency] = useState('₪');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [logo, setLogo] = useState('');
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const planId = subscriptionService.planId();
  const ent = ENTITLEMENTS[planId];
  const canAddBuilding = ent.multiBuilding || buildings.length < 1;

  const openAddModal = () => {
    if (!canAddBuilding) {
      setLimitNotice(`باقتك (${PLAN_LABEL[planId]}) تدعم مبنى واحداً. باقة الشركات تدعم إدارة عدة مبانٍ.`);
      return;
    }
    setLimitNotice(null);
    setLogo('');
    setEditingBuilding(null);
    setName('');
    setAddress('');
    setFloors(4);
    setApartments(12);
    setShops(2);
    setSubscription(150);
    setCurrency('₪');
    setPhone('');
    setWhatsapp('');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (b: Building) => {
    setEditingBuilding(b);
    setName(b.name);
    setAddress(b.address);
    setFloors(b.floors);
    setApartments(b.apartmentCount);
    setShops(b.shopCount);
    setSubscription(b.defaultSubscription);
    setCurrency(b.currency || '₪');
    setPhone(b.contactPhone);
    setWhatsapp(b.whatsappNumber);
    setNotes(b.notes || '');
    setLogo(b.logo || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (!editingBuilding && !canAddBuilding) return;
    const logoValue = ent.receiptLogo && logo.trim().startsWith('https://') ? logo.trim() : undefined;

    const buildingData: Building = {
      id: editingBuilding ? editingBuilding.id : 'b-' + Date.now().toString(36),
      name: name.trim(),
      address: address.trim(),
      floors: Number(floors) || 1,
      apartmentCount: Number(apartments) || 0,
      shopCount: Number(shops) || 0,
      defaultSubscription: Number(subscription) || 100,
      currency: currency || '₪',
      contactPhone: phone.trim(),
      whatsappNumber: whatsapp.trim() || phone.trim(),
      notes: notes.trim(),
      logo: logoValue,
      createdAt: editingBuilding ? editingBuilding.createdAt : new Date().toISOString().split('T')[0],
    };

    storage.saveBuilding(buildingData);
    setIsModalOpen(false);
    onRefresh();
    if (!editingBuilding) {
      onSelectBuilding(buildingData.id);
    }
  };

  const handleDelete = (id: string, bName: string) => {
    if (buildings.length <= 1) {
      alert('يجب الإبقاء على مبنى واحد على الأقل في النظام.');
      return;
    }
    if (confirm(`هل أنت متأكد من رغبتك في حذف أو أرشفة "${bName}"؟`)) {
      storage.deleteBuilding(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-800">إدارة المباني والمجمعات</h2>
            <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md">
              {buildings.length} مباني مسجلة
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            صندوقي منصة SaaS متعددة المباني (Multi-Tenant). كل مبنى يمتلك بيانات منفصلة تماماً من وحدات وسكان واشتراكات ومصاريف.
          </p>
        </div>
        <button
          onClick={openAddModal}
          title={canAddBuilding ? undefined : 'متاح في باقة الشركات'}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0"
        >
          <Plus className="w-4 h-4" />
          إضافة مبنى جديد
        </button>
      </div>

      {/* Buildings Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buildings.map(b => {
          const isActive = b.id === activeBuildingId;
          const units = storage.getUnits(b.id);
          const accounts = storage.getAccounts(b.id);

          return (
            <div
              key={b.id}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'border-amber-500 shadow-md ring-2 ring-amber-500/20'
                  : 'border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isActive ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">{b.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate max-w-[180px]">{b.address}</span>
                      </div>
                    </div>
                  </div>

                  {isActive ? (
                    <span className="text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      المبنى النشط
                    </span>
                  ) : (
                    <button
                      onClick={() => onSelectBuilding(b.id)}
                      className="text-xs text-slate-600 hover:text-amber-600 font-bold border border-slate-200 hover:border-amber-400 rounded-lg px-2.5 py-1 transition-colors"
                    >
                      تفعيل وإدارة
                    </button>
                  )}
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-center text-xs">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] block">الطوابق</span>
                    <span className="font-bold text-slate-800">{b.floors}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] block">الشقق</span>
                    <span className="font-bold text-slate-800">{b.apartmentCount}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] block">المحلات</span>
                    <span className="font-bold text-slate-800">{b.shopCount}</span>
                  </div>
                </div>

                {/* Info List */}
                <div className="space-y-2 pt-4 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">الاشتراك الشهري الافتراضي:</span>
                    <span className="font-bold text-slate-800">
                      {formatCurrency(b.defaultSubscription, b.currency || '₪')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">الحسابات المسجلة:</span>
                    <span className="font-semibold text-slate-800">
                      {accounts.length} حساب
                    </span>
                  </div>
                  {b.contactPhone && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">هاتف التواصل:</span>
                      <span className="font-mono text-slate-700">{b.contactPhone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectBuilding(b.id)}
                  className={`text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    isActive ? 'text-amber-700' : 'text-slate-700 hover:text-amber-600'
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>فتح لوحة التحكم</span>
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(b)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition-colors"
                    title="تعديل بيانات المبنى"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(b.id, b.name)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="حذف المبنى"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {limitNotice && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between gap-3">
          <span>{limitNotice}</span>
          <button onClick={() => setLimitNotice(null)} className="font-bold text-amber-800 shrink-0">إغلاق</button>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h2 className="text-base font-bold text-slate-800">
                {editingBuilding ? 'تعديل بيانات المبنى' : 'إضافة مبنى أو مجمع جديد'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المبنى / المجمع *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="مثال: عمارة النور السكنية أو برج السلام"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">العنوان والموقع</label>
                <input
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="مثال: شارع القدس، حي الزهور"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">عدد الشقق</label>
                  <input
                    type="number"
                    min="0"
                    value={apartments}
                    onChange={e => setApartments(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">عدد المحلات</label>
                  <input
                    type="number"
                    min="0"
                    value={shops}
                    onChange={e => setShops(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الاشتراك الشهري الافتراضي</label>
                  <input
                    type="number"
                    min="0"
                    value={subscription}
                    onChange={e => setSubscription(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رمز العملة المعتمد</label>
                  <select
                    value={currency}
                    onChange={e => setCurrency(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                  >
                    <option value="₪">₪ (شيكل)</option>
                    <option value="$">$ (دولار)</option>
                    <option value="د.أ">د.أ (دينار أردني)</option>
                    <option value="ر.س">ر.س (ريال سعودي)</option>
                    <option value="ج.م">ج.م (جنيه مصري)</option>
                    <option value="د.إ">د.إ (درهم إماراتي)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">هاتف التواصل</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="0599000000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500 text-left"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رقم WhatsApp للإشعارات</label>
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={e => setWhatsapp(e.target.value)}
                    placeholder="0599000000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500 text-left"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شعار المبنى على الإيصالات (رابط https)</label>
                {ent.receiptLogo ? (
                  <input
                    type="url"
                    value={logo}
                    onChange={e => setLogo(e.target.value)}
                    placeholder="https://example.com/logo.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500 text-left font-mono"
                  />
                ) : (
                  <p className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">
                    شعار المبنى على الإيصالات متاح في باقة الشركات.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظات وتعليمات</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="ملاحظات حول مرافق المبنى، جدول النظافة، أو أرقام الطوارئ..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                >
                  {editingBuilding ? 'حفظ التعديلات' : 'إنشاء المبنى'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
