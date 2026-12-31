import React, { useState } from 'react';
import { UserSession, Account, Building, Payment } from '../../types';
import { storage } from '../../services/storageService';
import { 
  formatCurrency, 
  calculateAccountBalance, 
  generateAccountMonthlyStatements 
} from '../../services/financialService';
import { ReceiptModal } from '../payments/ReceiptModal';
import { 
  ShieldCheck, 
  Home, 
  Store, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Eye, 
  LogOut, 
  Lock,
  Phone,
  MessageCircle,
  Calendar,
  FileText
} from 'lucide-react';
import { BrandMark } from '../brand/BrandMark';

interface ResidentDashboardProps {
  session: UserSession;
  onLogout: () => void;
}

export const ResidentDashboard: React.FC<ResidentDashboardProps> = ({ session, onLogout }) => {
  const buildingId = session.buildingId || storage.getActiveBuildingId();
  const building = storage.getBuildingById(buildingId) || storage.getBuildings()[0];
  const accounts = storage.getAccounts(building.id);
  const payments = storage.getPayments(building.id);
  const currency = building.currency || '₪';

  // Find this specific resident's account
  const account = accounts.find(
    a => a.id === session.accountId || a.username.toLowerCase() === session.username.toLowerCase()
  ) || accounts[0];

  const [selectedReceipt, setSelectedReceipt] = useState<Payment | null>(null);

  if (!account) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 text-center max-w-sm">
          <p className="text-sm text-slate-600 mb-4">لم يتم العثور على بيانات هذا الحساب.</p>
          <button
            onClick={onLogout}
            className="min-h-[44px] px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
          >
            تسجيل الخروج
          </button>
        </div>
      </div>
    );
  }

  // Calculate personal financials
  const balanceInfo = calculateAccountBalance(account, payments);
  const myPayments = payments.filter(p => p.accountId === account.id || p.unitNumber === account.unitNumber);
  const statements = generateAccountMonthlyStatements(account, payments, 2026);

  const isPaid = balanceInfo.outstanding === 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* Top Navbar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandMark size={34} />
            <div>
              <span className="font-bold text-slate-900 text-xs sm:text-sm block leading-tight">بوابة الساكن · صندوقي</span>
              <span className="text-[10px] text-slate-400 font-medium">{building.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-left hidden sm:block">
              <span className="text-xs font-bold text-slate-800 block">{account.name}</span>
              <span className="text-[10px] text-slate-400 font-mono">وحدة {account.unitNumber}</span>
            </div>
            <button
              onClick={onLogout}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>تسجيل خروج</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        
        {/* Strict Privacy Assurance Banner */}
        <div className="bg-blue-50/80 border border-blue-200/80 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3 text-blue-950">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
          <div className="text-xs leading-relaxed">
            <span className="font-bold block text-xs sm:text-sm mb-0.5">ضمان الخصوصية وسرية البيانات:</span>
            "هذه البيانات خاصة بحسابك فقط، ولا يمكن للمستخدمين الآخرين الاطلاع عليها."
          </div>
        </div>

        {/* Member Card: بطاقة هوية الحساب عند الدخول */}
        <div className="resident-card relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-6 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center backdrop-blur-sm">
                {account.type === 'shop' ? <Store className="w-5 h-5" /> : <Home className="w-5 h-5" />}
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.08em] text-white/70 font-semibold">
                  {account.type === 'shop' ? 'بطاقة صاحب المحل' : 'بطاقة الساكن'}
                </span>
                <span className="block text-xs font-bold text-white/90">{building.name}</span>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm ${
                isPaid ? 'bg-emerald-400/25 text-white border border-white/30' : 'bg-rose-500/30 text-white border border-white/30'
              }`}
            >
              {isPaid ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {isPaid ? 'حساب مسدد' : 'عليه متأخرات'}
            </span>
          </div>

          <div className="mt-6">
            <span className="block text-[11px] text-white/70">اسم صاحب الحساب</span>
            <h2 className="text-lg sm:text-xl font-black tracking-tight truncate">{account.name}</h2>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
            <div>
              <span className="block text-[10px] text-white/65">الوحدة</span>
              <span className="block font-bold tabular-nums">{account.unitNumber}</span>
            </div>
            <div>
              <span className="block text-[10px] text-white/65">الطابق</span>
              <span className="block font-bold tabular-nums">{account.floor === 0 ? 'الأرضي' : account.floor}</span>
            </div>
            <div>
              <span className="block text-[10px] text-white/65">الاشتراك</span>
              <span className="block font-bold tabular-nums">{formatCurrency(account.monthlySubscription, currency)}</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/20 flex items-end justify-between gap-3">
            <div>
              <span className="block text-[10px] text-white/65">الرصيد المتبقي</span>
              <span className="block text-lg font-black tabular-nums">{formatCurrency(balanceInfo.outstanding, currency)}</span>
            </div>
            <span className="text-[10px] text-white/60 font-mono">SND-{String(account.id).slice(-6).toUpperCase()}</span>
          </div>
        </div>

        {/* Profile Card & Financial Balance Header */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-700 shrink-0">
                {account.type === 'shop' ? <Store className="w-6 h-6" /> : <Home className="w-6 h-6" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-xl font-bold text-slate-900">{account.name}</h1>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isPaid ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {isPaid ? 'مسدد' : 'متأخرات'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                  <span>وحدة <b>{account.unitNumber}</b></span>
                  <span>·</span>
                  <span>طابق {account.floor === 0 ? 'الأرضي' : account.floor}</span>
                  <span>·</span>
                  <span>{account.type === 'shop' ? 'محل تجاري' : 'شقة سكنية'}</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Treasurer */}
            {building.whatsappNumber && (
              <a
                href={`https://api.whatsapp.com/send?phone=${building.whatsappNumber.replace(/[^0-9]/g, '')}&text=${encodeURIComponent(`مرحباً، أود الاستفسار حول اشتراك وحدة ${account.unitNumber} في ${building.name}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>مراسلة أمين الصندوق (واتساب)</span>
              </a>
            )}
          </div>

          {/* 4 Financial Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-500 block mb-1">الاشتراك الشهري</span>
              <div className="text-lg font-black text-slate-900">
                {formatCurrency(account.monthlySubscription, currency)}
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5 block">يستحق بداية الشهر</span>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[11px] text-slate-600 block mb-1 font-semibold">إجمالي المطلوب</span>
              <div className="text-lg font-black text-slate-900">
                {formatCurrency(balanceInfo.totalRequired, currency)}
              </div>
              <span className="text-[10px] text-slate-400 mt-0.5 block">كامل الفترة</span>
            </div>

            <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-100">
              <span className="text-[11px] text-emerald-800 block mb-1 font-semibold">إجمالي المدفوع</span>
              <div className="text-lg font-black text-emerald-600">
                {formatCurrency(balanceInfo.totalPaid, currency)}
              </div>
              <span className="text-[10px] text-emerald-600 mt-0.5 block">مثبتة بإيصالات</span>
            </div>

            <div className={`p-3.5 rounded-xl border ${isPaid ? 'bg-slate-50 border-slate-100' : 'bg-rose-50 border-rose-200'}`}>
              <span className={`text-[11px] block mb-1 font-semibold ${isPaid ? 'text-slate-500' : 'text-rose-800'}`}>
                الرصيد المتبقي
              </span>
              <div className={`text-lg font-black ${isPaid ? 'text-slate-700' : 'text-rose-600'}`}>
                {formatCurrency(balanceInfo.outstanding, currency)}
              </div>
              <span className={`text-[10px] mt-0.5 block ${isPaid ? 'text-emerald-600 font-bold' : 'text-rose-500 font-medium'}`}>
                {isPaid ? 'لا توجد ديون' : 'يرجى التسديد'}
              </span>
            </div>
          </div>
        </div>

        {/* Section: Monthly Statement */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">كشف الحساب الشهري لعام 2026</h2>
              <p className="text-xs text-slate-500">تفصيل المبالغ المطلوبة والمسددة لكل شهر</p>
            </div>
          </div>

          {/* Mobile Statement Cards */}
          <div className="md:hidden p-3 space-y-2.5">
            {statements.map((st, i) => (
              <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">شهر {st.month}</span>
                  <span className="text-[11px] text-slate-400">
                    مطلوب: {formatCurrency(st.required, currency)} · مدفوع: {formatCurrency(st.paid, currency)}
                  </span>
                </div>
                <div>
                  {st.status === 'مسدد' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      مسدد
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                      <Clock className="w-3 h-3" />
                      متأخر ({formatCurrency(st.outstanding, currency)})
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Statement Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">الشهر</th>
                  <th className="py-3 px-4">المبلغ المطلوب</th>
                  <th className="py-3 px-4">المبلغ المدفوع</th>
                  <th className="py-3 px-4">المتبقي</th>
                  <th className="py-3 px-4">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {statements.map((st, i) => (
                  <tr key={i} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-800">{st.month}</td>
                    <td className="py-3 px-4 font-semibold text-slate-700">{formatCurrency(st.required, currency)}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">{formatCurrency(st.paid, currency)}</td>
                    <td className="py-3 px-4 font-bold">
                      {st.outstanding > 0 ? (
                        <span className="text-rose-600">{formatCurrency(st.outstanding, currency)}</span>
                      ) : (
                        <span className="text-slate-400">0 {currency}</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {st.status === 'مسدد' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3 h-3" />
                          مسدد
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                          <Clock className="w-3 h-3" />
                          متأخر
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section: Payment History & Receipts */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">سجل إيصالات الدفع الصادرة لك</h2>
              <p className="text-xs text-slate-500">إثباتات السداد الرسمية الصادرة من إدارة الصندوق</p>
            </div>
          </div>

          {/* Mobile Payment Cards */}
          <div className="md:hidden p-3 space-y-2.5">
            {myPayments.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">لا توجد دفعات مسجلة بعد.</p>
            ) : (
              myPayments.map(p => (
                <div key={p.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-xs text-amber-800">{p.receiptNumber}</span>
                      <span className="text-[10px] text-slate-400">· {p.paymentDate}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-700 block mt-0.5">شهر {p.month}</span>
                    <span className="text-sm font-black text-emerald-600 block mt-0.5">
                      {formatCurrency(p.amount, currency)}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedReceipt(p)}
                    className="min-h-[40px] px-3 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>الإيصال</span>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Desktop Payment Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">رقم الإيصال</th>
                  <th className="py-3 px-4">عن شهر</th>
                  <th className="py-3 px-4">المبلغ المستلم</th>
                  <th className="py-3 px-4">طريقة الدفع</th>
                  <th className="py-3 px-4">تاريخ السند</th>
                  <th className="py-3 px-4 text-center">الإيصال</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myPayments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      لا توجد دفعات مسجلة بعد لهذا الحساب.
                    </td>
                  </tr>
                ) : (
                  myPayments.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-mono font-bold text-amber-700">{p.receiptNumber}</td>
                      <td className="py-3 px-4 font-mono text-slate-700">{p.month}</td>
                      <td className="py-3 px-4 font-black text-slate-900">{formatCurrency(p.amount, currency)}</td>
                      <td className="py-3 px-4">
                        <span className="text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                          {p.paymentMethod === 'cash' ? 'نقداً' : p.paymentMethod === 'bank_transfer' ? 'تحويل بنكي' : 'إلكتروني'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 font-mono">{p.paymentDate}</td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => setSelectedReceipt(p)}
                          className="min-h-[34px] px-2.5 py-1 text-slate-600 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors font-semibold text-[11px] inline-flex items-center gap-1 border border-slate-200 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>عرض الإيصال</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <ReceiptModal
          payment={selectedReceipt}
          building={building}
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
        />
      )}
    </div>
  );
};
