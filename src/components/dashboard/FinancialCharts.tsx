import React from 'react';
import { Payment, Expense, BuildingFinancialSummary, Building } from '../../types';
import { formatCurrency } from '../../services/financialService';

interface FinancialChartsProps {
  financials: BuildingFinancialSummary;
  payments: Payment[];
  expenses: Expense[];
  building: Building;
}

export const FinancialCharts: React.FC<FinancialChartsProps> = ({
  financials,
  payments,
  expenses,
  building,
}) => {
  const currency = building.currency || '₪';

  // Group payments and expenses by month (e.g. "01", "02", "03")
  const months = [
    { key: '2026-01', label: 'يناير' },
    { key: '2026-02', label: 'فبراير' },
    { key: '2026-03', label: 'مارس' },
  ];

  const monthlyData = months.map(m => {
    const monthPayments = payments
      .filter(p => p.month === m.key || p.paymentDate.startsWith(m.key))
      .reduce((s, p) => s + (Number(p.amount) || 0), 0);

    const monthExpenses = expenses
      .filter(e => e.date.startsWith(m.key))
      .reduce((s, e) => s + (Number(e.amount) || 0), 0);

    return {
      month: m.label,
      payments: monthPayments,
      expenses: monthExpenses,
      net: monthPayments - monthExpenses,
    };
  });

  const maxBarValue = Math.max(
    ...monthlyData.map(d => Math.max(d.payments, d.expenses)),
    1000
  );

  // Paid vs Outstanding ratio
  const totalDue = financials.totalRequired || 1;
  const paidPercent = Math.min(100, Math.round((financials.totalPaid / totalDue) * 100));
  const outstandingPercent = Math.max(0, 100 - paidPercent);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: التحصيل والمصاريف الشهرية */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">مقارنة التحصيل والمصاريف الشهرية</h3>
              <p className="text-xs text-slate-500">حركة التدفق النقدي للأشهر الحالية لعام 2026</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-blue-600 block"></span>
                <span className="text-slate-600">التحصيل</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-amber-500 block"></span>
                <span className="text-slate-600">المصاريف</span>
              </div>
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="space-y-5 pt-4">
            {monthlyData.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">{item.month}</span>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span>تحصيل: {formatCurrency(item.payments, currency)}</span>
                    <span>مصاريف: {formatCurrency(item.expenses, currency)}</span>
                  </div>
                </div>

                {/* Bars */}
                <div className="space-y-1">
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (item.payments / maxBarValue) * 100)}%` }}
                    />
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (item.expenses / maxBarValue) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>متوسط التحصيل الشهري: {formatCurrency(Math.round(financials.totalPaid / 3), currency)}</span>
          <span className="font-semibold text-slate-700">السيولة موجبة</span>
        </div>
      </div>

      {/* Chart 2: المدفوع مقابل المتبقي وتطور الصندوق */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">المدفوع مقابل المتبقي وحالة الصندوق</h3>
              <p className="text-xs text-slate-500">توزيع الالتزامات المالية وموقف الصندوق الراهن</p>
            </div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
              نسبة التحصيل: {paidPercent}%
            </span>
          </div>

          {/* Progress Segmented Bar */}
          <div className="space-y-3 pt-2">
            <div className="h-6 w-full bg-slate-100 rounded-xl overflow-hidden flex p-1 gap-1">
              <div
                style={{ width: `${paidPercent}%` }}
                className="bg-emerald-600 rounded-lg flex items-center justify-center text-[11px] font-bold text-white transition-all duration-500"
                title={`المدفوع: ${paidPercent}%`}
              >
                {paidPercent > 15 ? `${paidPercent}%` : ''}
              </div>
              <div
                style={{ width: `${outstandingPercent}%` }}
                className="bg-rose-500 rounded-lg flex items-center justify-center text-[11px] font-bold text-white transition-all duration-500"
                title={`المتبقي: ${outstandingPercent}%`}
              >
                {outstandingPercent > 15 ? `${outstandingPercent}%` : ''}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                <span className="text-slate-600 font-medium">المدفوع الفعلي: {formatCurrency(financials.totalPaid, currency)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span className="text-slate-600 font-medium">المتأخرات: {formatCurrency(financials.totalOutstanding, currency)}</span>
              </div>
            </div>
          </div>

          {/* Net Cash Box */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-500 block mb-0.5">صافي الرصيد المتاح في الصندوق</span>
              <div className="text-xl font-black text-slate-900">
                {formatCurrency(financials.netCash, currency)}
              </div>
            </div>
            <div className="text-left text-xs">
              <span className="text-emerald-700 font-bold block">✓ صندوق نشط</span>
              <span className="text-slate-400 text-[11px]">محدث لحظياً</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>عدد الحسابات المتأخرة: <b className="text-rose-600">{financials.overdueAccountsCount}</b></span>
          <span>الحسابات الملتزمة: <b className="text-emerald-600">{financials.totalAccounts - financials.overdueAccountsCount}</b></span>
        </div>
      </div>
    </div>
  );
};
