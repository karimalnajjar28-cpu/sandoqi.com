import React from 'react';
import { BuildingFinancialSummary, Building } from '../../types';
import { formatCurrency } from '../../services/financialService';
import { 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  TrendingDown, 
  Vault, 
  Home, 
  Users, 
  AlertCircle 
} from 'lucide-react';

interface StatCardsProps {
  financials: BuildingFinancialSummary;
  building: Building;
}

export const StatCards: React.FC<StatCardsProps> = ({ financials, building }) => {
  const currency = building.currency || '₪';

  const cards = [
    {
      id: 'required',
      title: 'إجمالي المطلوب',
      value: formatCurrency(financials.totalRequired, currency),
      sub: 'الاشتراكات المستحقة',
      icon: DollarSign,
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'paid',
      title: 'إجمالي المدفوع',
      value: formatCurrency(financials.totalPaid, currency),
      sub: `${Math.round((financials.totalPaid / (financials.totalRequired || 1)) * 100)}% نسبة التحصيل`,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
    },
    {
      id: 'outstanding',
      title: 'المتبقي (المتأخرات)',
      value: formatCurrency(financials.totalOutstanding, currency),
      sub: `${financials.overdueAccountsCount} وحدة متأخرة`,
      icon: Clock,
      iconBg: 'bg-rose-50 text-rose-600',
      valueColor: financials.totalOutstanding > 0 ? 'text-rose-700' : 'text-slate-900',
    },
    {
      id: 'netCash',
      title: 'صافي رصيد الصندوق',
      value: formatCurrency(financials.netCash, currency),
      sub: 'السيولة المتاحة فعلياً',
      icon: Vault,
      iconBg: 'bg-amber-50 text-amber-700',
      valueColor: 'text-slate-900',
    },
    {
      id: 'expenses',
      title: 'إجمالي المصاريف',
      value: formatCurrency(financials.totalExpenses, currency),
      sub: 'كهرباء، نظافة، وصيانة',
      icon: TrendingDown,
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'units',
      title: 'عدد الوحدات',
      value: `${financials.totalUnits} وحدة`,
      sub: `${building.apartmentCount} شقة · ${building.shopCount} محل`,
      icon: Home,
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'accounts',
      title: 'الحسابات النشطة',
      value: `${financials.totalAccounts} حساب`,
      sub: 'ملاك ومستأجرون',
      icon: Users,
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'overdueCount',
      title: 'وحدات بحاجة لمتابعة',
      value: `${financials.overdueAccountsCount} وحدة`,
      sub: 'ديون متراكمة',
      icon: AlertCircle,
      iconBg: financials.overdueAccountsCount > 0 ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map(card => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border border-slate-200/90 shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-[11px] sm:text-xs font-semibold text-slate-500 leading-tight">
                {card.title}
              </span>
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
            <div>
              <div className={`text-base sm:text-xl font-black tracking-tight ${card.valueColor || 'text-slate-900'}`}>
                {card.value}
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 mt-1 truncate">
                {card.sub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
