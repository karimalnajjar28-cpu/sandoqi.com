import React, { useState } from 'react';
import { UserSession, Building } from '../../types';
import { storage } from '../../services/storageService';
import { calculateBuildingFinancials, formatCurrency } from '../../services/financialService';
import { StatCards } from './StatCards';
import { FinancialCharts } from './FinancialCharts';
import { BuildingManager } from '../buildings/BuildingManager';
import { UnitsManager } from '../units/UnitsManager';
import { ResidentsManager } from '../residents/ResidentsManager';
import { PaymentsManager } from '../payments/PaymentsManager';
import { ExpensesManager } from '../expenses/ExpensesManager';
import { StatementsManager } from '../statements/StatementsManager';
import { AuditLogManager } from '../transactions/AuditLogManager';
import { LocalAssistant } from '../assistant/LocalAssistant';
import { SettingsManager } from '../settings/SettingsManager';
import { ExcelImportModal } from '../import/ExcelImportModal';
import { ReceiptModal } from '../payments/ReceiptModal';
import { 
  LayoutDashboard, 
  Building2, 
  Home, 
  Users, 
  CreditCard, 
  TrendingDown, 
  Clock, 
  FileText, 
  History, 
  FileSpreadsheet, 
  Bot, 
  Settings as SettingsIcon, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown, 
  Plus, 
  CheckCircle2, 
  Eye, 
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Calendar,
  Grid
} from 'lucide-react';
import { BrandMark } from '../brand/BrandMark';
import { subscriptionService } from '../../services/subscriptionService';
import { ENTITLEMENTS, Entitlements, PLAN_LABEL } from '../../data/plans';

interface AdminDashboardProps {
  session: UserSession;
  onLogout: () => void;
  onBackToLanding: () => void;
}

export type AdminTab = 
  | 'overview' 
  | 'buildings' 
  | 'units' 
  | 'residents' 
  | 'subscriptions' 
  | 'payments' 
  | 'overdue' 
  | 'expenses' 
  | 'reports' 
  | 'audit' 
  | 'import' 
  | 'assistant' 
  | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  session,
  onLogout,
  onBackToLanding,
}) => {
  const [activeTab, setActiveTabRaw] = useState<AdminTab>('overview');
  const [lockedTab, setLockedTab] = useState<AdminTab | null>(null);
  const ent = subscriptionService.entitlements();
  const planId = subscriptionService.planId();

  // الميزات المقفلة حسب الباقة
  const TAB_REQUIRES: Partial<Record<AdminTab, keyof Entitlements>> = {
    audit: 'auditLog',
    import: 'excelImport',
    assistant: 'assistant',
  };
  const LOCKED_LABEL: Partial<Record<AdminTab, string>> = {
    audit: 'سجل التدقيق والحركات',
    import: 'استيراد Excel',
    assistant: 'مساعد الصندوق الذكي',
  };
  const setActiveTab = (tab: AdminTab) => {
    const req = TAB_REQUIRES[tab];
    if (req && !ent[req]) {
      setLockedTab(tab);
      return;
    }
    setLockedTab(null);
    setActiveTabRaw(tab);
  };
  const openExcel = () => {
    if (!ent.excelImport) {
      setLockedTab('import');
      return;
    }
    setIsExcelModalOpen(true);
  };
  const renderTab = lockedTab ? '__locked__' : activeTab;
  const [activeBuildingId, setActiveBuildingId] = useState<string>(() => storage.getActiveBuildingId());
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // For statements drill-down from accounts
  const [selectedStatementAccountId, setSelectedStatementAccountId] = useState<string | undefined>(undefined);

  const triggerRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const buildings = storage.getBuildings();
  const currentBuilding = buildings.find(b => b.id === activeBuildingId) || buildings[0];

  const handleSelectBuilding = (id: string) => {
    storage.setActiveBuildingId(id);
    setActiveBuildingId(id);
    triggerRefresh();
  };

  // Data for active building
  const accounts = storage.getAccounts(currentBuilding.id);
  const units = storage.getUnits(currentBuilding.id);
  const payments = storage.getPayments(currentBuilding.id);
  const expenses = storage.getExpenses(currentBuilding.id);
  const logs = storage.getAuditLogs(currentBuilding.id);

  const financials = calculateBuildingFinancials(accounts, payments, expenses, units.length);
  const currency = currentBuilding.currency || '₪';

  // Recent items
  const lastPayment = payments[0];
  const lastExpense = expenses[0];
  const lastAccount = accounts[accounts.length - 1];
  const lastImportLog = logs.find(l => l.type === 'import');

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'الرئيسية', icon: LayoutDashboard },
    { id: 'buildings', label: 'المباني والمجمعات', icon: Building2 },
    { id: 'units', label: 'الوحدات والمحلات', icon: Home },
    { id: 'residents', label: 'السكان وأصحاب المحلات', icon: Users },
    { id: 'payments', label: 'سجل الدفعات', icon: CreditCard },
    { id: 'overdue', label: 'المتأخرات والديون', icon: Clock },
    { id: 'expenses', label: 'المصاريف وسندات الصرف', icon: TrendingDown },
    { id: 'reports', label: 'التقارير والكشوفات', icon: FileText },
    { id: 'audit', label: 'الحركات المالية (Audit)', icon: History },
    { id: 'import', label: 'استيراد Excel', icon: FileSpreadsheet },
    { id: 'assistant', label: 'مساعد الصندوق', icon: Bot },
    { id: 'settings', label: 'الإعدادات', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800 font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Mobile Top Compact Header (Sticky, clean, minimal) */}
      <header className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrandMark size={32} />
          <div>
            <span className="font-bold text-slate-900 text-xs block leading-tight">صندوقي</span>
            <div className="flex items-center gap-1">
              <select
                value={activeBuildingId}
                onChange={e => handleSelectBuilding(e.target.value)}
                className="text-[11px] text-slate-600 bg-transparent font-medium border-0 p-0 focus:outline-none focus:ring-0 max-w-[130px] truncate"
              >
                {buildings.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Quick action shortcuts on mobile */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('payments')}
            className="min-h-[44px] px-3 py-2 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>دفعة</span>
          </button>
          <button
            onClick={() => openExcel()}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-1.5 bg-slate-100 text-emerald-700 rounded-lg text-xs"
            title="استيراد Excel"
          >
            <FileSpreadsheet className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. Desktop Clean Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-l border-slate-200/90 flex-col justify-between shrink-0 h-screen sticky top-0">
        <div className="flex flex-col h-full overflow-hidden">
          
          {/* Logo & Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div 
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <BrandMark size={38} />
              <div>
                <span className="font-black text-slate-900 text-base tracking-tight leading-tight block">صندوقي</span>
                <span className="text-[10px] text-slate-400 font-medium">لوحة إدارة الصندوق · الباقة {PLAN_LABEL[planId]}</span>
              </div>
            </div>
          </div>

          {/* Active Building Selector */}
          <div className="p-3 mx-3 my-2 bg-slate-50 rounded-xl border border-slate-200/70">
            <label className="block text-[10px] font-semibold text-slate-500 mb-1">المبنى النشط:</label>
            <select
              value={activeBuildingId}
              onChange={e => handleSelectBuilding(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-bold focus:outline-none focus:border-amber-500 shadow-2xs"
            >
              {buildings.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 overflow-y-auto flex-1 no-scrollbar">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'import') {
                      openExcel();
                    } else {
                      setActiveTab(item.id);
                      if (item.id !== 'reports') {
                        setSelectedStatementAccountId(undefined);
                      }
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-right cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-slate-500'}`} />
                  <span className="flex-1">{item.label}</span>
                  {item.id === 'overdue' && financials.overdueAccountsCount > 0 && (
                    <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                      {financials.overdueAccountsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Footer User Info */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900 block truncate max-w-[140px]">{session.name}</span>
                <span className="text-[10px] text-slate-400">مدير النظام</span>
              </div>
              <button
                onClick={onLogout}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                title="تسجيل الخروج"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={onBackToLanding}
              className="w-full text-center text-[11px] text-slate-400 hover:text-slate-700 transition-colors pt-1 block cursor-pointer"
            >
              ← العودة للموقع التعريفي
            </button>
          </div>

        </div>
      </aside>

      {/* 3. Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 pb-24 md:pb-8">
        {lockedTab && (
          <div className="max-w-xl mx-auto mt-8 bg-white border border-amber-200 rounded-2xl p-6 text-center space-y-3 shadow-xs">
            <div className="text-lg font-black text-slate-900">هذه الميزة غير متاحة في باقتك الحالية</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              باقتك الحالية: <span className="font-bold">{PLAN_LABEL[planId]}</span>.
              ترقَّ إلى الباقة المتقدمة أو باقة الشركات لتفعيل: <span className="font-bold">{LOCKED_LABEL[lockedTab]}</span>.
            </p>
            <button
              onClick={onBackToLanding}
              className="min-h-[44px] px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm"
            >
              عرض الباقات والترقية
            </button>
          </div>
        )}
        
        {/* Desktop Context Bar */}
        <div className="hidden md:flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-900">{currentBuilding.name}</h1>
                <span className="text-xs bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                  {units.length} وحدة ({currentBuilding.apartmentCount} شقة، {currentBuilding.shopCount} محل)
                </span>
              </div>
              <p className="text-xs text-slate-400">{currentBuilding.address}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => openExcel()}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>استيراد Excel</span>
            </button>

            <button
              onClick={() => setActiveTab('payments')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>تسجيل دفعة</span>
            </button>

            <button
              onClick={() => setActiveTab('expenses')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>تسجيل مصروف</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Action Buttons Bar */}
        <div className="md:hidden flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setActiveTab('payments')}
            className="min-h-[44px] px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shrink-0 shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>تسجيل دفعة</span>
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            className="min-h-[44px] px-3.5 py-2 bg-white border border-slate-200 text-slate-800 font-bold rounded-xl text-xs shrink-0 shadow-2xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-slate-600" />
            <span>تسجيل مصروف</span>
          </button>
          <button
            onClick={() => openExcel()}
            className="min-h-[44px] px-3.5 py-2 bg-white border border-slate-200 text-slate-800 font-bold rounded-xl text-xs shrink-0 shadow-2xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>استيراد Excel</span>
          </button>
        </div>

        {/* Tab 1: Overview Dashboard */}
        {renderTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* 8 Stat Cards in clean mobile 2x2 grid */}
            <StatCards financials={financials} building={currentBuilding} />

            {/* Financial Charts */}
            <FinancialCharts
              financials={financials}
              payments={payments}
              expenses={expenses}
              building={currentBuilding}
            />

            {/* Recent Activity Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Last Payment */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">آخر دفعة مستلمة</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                  {lastPayment ? (
                    <div>
                      <div className="text-sm font-bold text-slate-900">{lastPayment.residentName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{lastPayment.unitNumber} · شهر {lastPayment.month}</div>
                      <div className="text-base font-black text-emerald-600 mt-2">
                        {formatCurrency(lastPayment.amount, currency)}
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">لا توجد دفعات بعد</span>
                  )}
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 mt-3 font-mono">
                  {lastPayment ? lastPayment.paymentDate : '—'}
                </div>
              </div>

              {/* Last Expense */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">آخر مصروف مسجل</span>
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  </div>
                  {lastExpense ? (
                    <div>
                      <div className="text-sm font-bold text-slate-900 truncate">{lastExpense.description}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{lastExpense.category}</div>
                      <div className="text-base font-black text-rose-600 mt-2">
                        {formatCurrency(lastExpense.amount, currency)}
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">لا توجد مصاريف بعد</span>
                  )}
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 mt-3 font-mono">
                  {lastExpense ? lastExpense.date : '—'}
                </div>
              </div>

              {/* Last Account */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">آخر حساب مسجل</span>
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  </div>
                  {lastAccount ? (
                    <div>
                      <div className="text-sm font-bold text-slate-900">{lastAccount.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{lastAccount.unitNumber} ({lastAccount.type === 'shop' ? 'محل' : 'شقة'})</div>
                      <div className="text-xs font-bold text-slate-700 mt-2">
                        اشتراك: {formatCurrency(lastAccount.monthlySubscription, currency)}
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">لا توجد حسابات</span>
                  )}
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 mt-3 font-mono">
                  انضم: {lastAccount ? lastAccount.joinedDate : '—'}
                </div>
              </div>

              {/* Last Import */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">استيراد Excel</span>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  </div>
                  {lastImportLog ? (
                    <div>
                      <div className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                        {lastImportLog.description}
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">لم يتم تنفيذ استيراد مؤخراً</span>
                  )}
                </div>
                <button
                  onClick={() => openExcel()}
                  className="pt-3 border-t border-slate-100 text-[11px] text-amber-700 font-bold hover:underline mt-3 block text-right cursor-pointer"
                >
                  فتح نافذة الاستيراد ←
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Buildings */}
        {renderTab === 'buildings' && (
          <BuildingManager
            buildings={buildings}
            activeBuildingId={activeBuildingId}
            onSelectBuilding={handleSelectBuilding}
            onRefresh={triggerRefresh}
          />
        )}

        {/* Tab 3: Units */}
        {renderTab === 'units' && (
          <UnitsManager
            building={currentBuilding}
            onRefresh={triggerRefresh}
          />
        )}

        {/* Tab 4: Residents & Shops */}
        {renderTab === 'residents' && (
          <ResidentsManager
            building={currentBuilding}
            onRefresh={triggerRefresh}
            onSelectAccountStatements={(accId) => {
              setSelectedStatementAccountId(accId);
              setActiveTab('reports');
            }}
          />
        )}

        {/* Tab 5: Payments */}
        {renderTab === 'payments' && (
          <PaymentsManager
            building={currentBuilding}
            onRefresh={triggerRefresh}
            onOpenExcelImport={() => openExcel()}
          />
        )}

        {/* Tab 6: Overdue Balances */}
        {renderTab === 'overdue' && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg font-bold text-slate-900">المتأخرات والديون المستحقة</h2>
              </div>
              <p className="text-xs text-slate-500">
                متابعة الحسابات التي لم تسدد كامل الاشتراكات في <span className="font-semibold text-slate-700">{currentBuilding.name}</span>.
              </p>
            </div>
            <ResidentsManager
              building={currentBuilding}
              onRefresh={triggerRefresh}
              onSelectAccountStatements={(accId) => {
                setSelectedStatementAccountId(accId);
                setActiveTab('reports');
              }}
            />
          </div>
        )}

        {/* Tab 7: Expenses */}
        {renderTab === 'expenses' && (
          <ExpensesManager
            building={currentBuilding}
            onRefresh={triggerRefresh}
          />
        )}

        {/* Tab 8: Reports & Statements */}
        {renderTab === 'reports' && (
          <StatementsManager
            building={currentBuilding}
            initialAccountId={selectedStatementAccountId}
          />
        )}

        {/* Tab 9: Audit Log */}
        {renderTab === 'audit' && (
          <AuditLogManager building={currentBuilding} />
        )}

        {/* Tab 10: Local Assistant */}
        {renderTab === 'assistant' && (
          <LocalAssistant
            building={currentBuilding}
            accounts={accounts}
            payments={payments}
            expenses={expenses}
            totalUnits={units.length}
          />
        )}

        {/* Tab 11: Settings */}
        {renderTab === 'settings' && (
          <SettingsManager
            building={currentBuilding}
            onRefresh={triggerRefresh}
          />
        )}
      </main>

      {/* 4. Mobile Bottom Navigation Bar (Fixed bottom, Thumb-Friendly) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 z-40 pb-safe shadow-lg">
        <div className="grid grid-cols-5 h-14">
          
          {/* Item 1: Overview */}
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex flex-col items-center justify-center text-[10px] font-bold transition-colors ${
              activeTab === 'overview' ? 'text-amber-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 mb-0.5" />
            <span>الرئيسية</span>
          </button>

          {/* Item 2: Units */}
          <button
            onClick={() => setActiveTab('units')}
            className={`flex flex-col items-center justify-center text-[10px] font-bold transition-colors ${
              activeTab === 'units' ? 'text-amber-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span>الوحدات</span>
          </button>

          {/* Item 3: Payments */}
          <button
            onClick={() => setActiveTab('payments')}
            className={`flex flex-col items-center justify-center text-[10px] font-bold transition-colors ${
              activeTab === 'payments' ? 'text-amber-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-4 h-4 mb-0.5" />
            <span>الدفعات</span>
          </button>

          {/* Item 4: Expenses */}
          <button
            onClick={() => setActiveTab('expenses')}
            className={`flex flex-col items-center justify-center text-[10px] font-bold transition-colors ${
              activeTab === 'expenses' ? 'text-amber-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <TrendingDown className="w-4 h-4 mb-0.5" />
            <span>المصاريف</span>
          </button>

          {/* Item 5: More Menu Button */}
          <button
            onClick={() => setIsMoreMenuOpen(true)}
            className={`flex flex-col items-center justify-center text-[10px] font-bold transition-colors ${
              ['buildings', 'residents', 'overdue', 'reports', 'audit', 'assistant', 'settings'].includes(activeTab)
                ? 'text-amber-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Grid className="w-4 h-4 mb-0.5" />
            <span>المزيد</span>
          </button>
        </div>
      </nav>

      {/* 5. Mobile "More" Drawer / Bottom Sheet */}
      {isMoreMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto p-5 pb-safe space-y-4 shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Grid className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-slate-900 text-sm">القائمة الكاملة</span>
              </div>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <button
                onClick={() => { setActiveTab('buildings'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <Building2 className="w-4 h-4 text-slate-600" />
                <span>المباني والمجمعات</span>
              </button>

              <button
                onClick={() => { setActiveTab('residents'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <Users className="w-4 h-4 text-slate-600" />
                <span>السكان والمحلات</span>
              </button>

              <button
                onClick={() => { setActiveTab('overdue'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <Clock className="w-4 h-4 text-rose-600" />
                <span>المتأخرات والديون</span>
              </button>

              <button
                onClick={() => { setActiveTab('reports'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <FileText className="w-4 h-4 text-slate-600" />
                <span>التقارير والكشوفات</span>
              </button>

              <button
                onClick={() => { openExcel(); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>استيراد Excel</span>
              </button>

              <button
                onClick={() => { setActiveTab('audit'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <History className="w-4 h-4 text-slate-600" />
                <span>سجل الحركات Audit</span>
              </button>

              <button
                onClick={() => { setActiveTab('assistant'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <Bot className="w-4 h-4 text-amber-600" />
                <span>مساعد الصندوق</span>
              </button>

              <button
                onClick={() => { setActiveTab('settings'); setIsMoreMenuOpen(false); }}
                className="min-h-[44px] p-3 rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800 flex items-center gap-2.5 text-right hover:bg-white"
              >
                <SettingsIcon className="w-4 h-4 text-slate-600" />
                <span>إعدادات المبنى</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                onClick={onBackToLanding}
                className="min-h-[44px] text-slate-500 hover:text-slate-800"
              >
                العودة للرئيسية
              </button>
              <button
                onClick={onLogout}
                className="min-h-[44px] text-rose-600 font-bold flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Excel Import Modal */}
      {isExcelModalOpen && (
        <ExcelImportModal
          building={currentBuilding}
          isOpen={isExcelModalOpen}
          onClose={() => setIsExcelModalOpen(false)}
          onImportSuccess={triggerRefresh}
        />
      )}
    </div>
  );
};
