import { Building, Unit, Account, Payment, Expense, AuditLog } from '../types';
import {
  INITIAL_BUILDINGS,
  INITIAL_UNITS_NOUR,
  INITIAL_ACCOUNTS_NOUR,
  INITIAL_PAYMENTS_NOUR,
  INITIAL_EXPENSES_NOUR,
  INITIAL_AUDIT_LOGS,
} from '../data/demoData';

const STORAGE_KEYS = {
  BUILDINGS: 'sandoqi_buildings_v1',
  ACTIVE_BUILDING_ID: 'sandoqi_active_building_id_v1',
  UNITS: 'sandoqi_units_v1',
  ACCOUNTS: 'sandoqi_accounts_v1',
  PAYMENTS: 'sandoqi_payments_v1',
  EXPENSES: 'sandoqi_expenses_v1',
  AUDIT_LOGS: 'sandoqi_audit_logs_v1',
};

class StorageService {
  private get<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      if (!data) return defaultValue;
      return JSON.parse(data) as T;
    } catch (err) {
      console.error(`Failed to read ${key} from storage`, err);
      return defaultValue;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Failed to write ${key} to storage`, err);
    }
  }

  public init() {
    // If buildings do not exist, populate initial sample dataset
    if (!localStorage.getItem(STORAGE_KEYS.BUILDINGS)) {
      this.resetToDemoData();
    }
  }

  public resetToDemoData(): void {
    this.set(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS);
    this.set(STORAGE_KEYS.ACTIVE_BUILDING_ID, INITIAL_BUILDINGS[0].id);
    this.set(STORAGE_KEYS.UNITS, INITIAL_UNITS_NOUR);
    this.set(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS_NOUR);
    this.set(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS_NOUR);
    this.set(STORAGE_KEYS.EXPENSES, INITIAL_EXPENSES_NOUR);
    this.set(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
  }

  // --- Active Building ---
  public getActiveBuildingId(): string {
    const buildings = this.getBuildings();
    const stored = this.get<string>(STORAGE_KEYS.ACTIVE_BUILDING_ID, buildings[0]?.id || 'b-nour');
    if (buildings.some(b => b.id === stored)) {
      return stored;
    }
    return buildings[0]?.id || 'b-nour';
  }

  public setActiveBuildingId(id: string): void {
    this.set(STORAGE_KEYS.ACTIVE_BUILDING_ID, id);
  }

  // --- Buildings ---
  public getBuildings(): Building[] {
    return this.get<Building[]>(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS);
  }

  public getBuildingById(id: string): Building | undefined {
    return this.getBuildings().find(b => b.id === id);
  }

  public saveBuilding(building: Building): void {
    const list = this.getBuildings();
    const index = list.findIndex(b => b.id === building.id);
    if (index >= 0) {
      list[index] = building;
    } else {
      list.push(building);
    }
    this.set(STORAGE_KEYS.BUILDINGS, list);

    this.logActivity({
      buildingId: building.id,
      type: index >= 0 ? 'account_update' : 'building_create',
      user: 'مدير النظام',
      description: index >= 0 ? `تحديث بيانات المبنى: ${building.name}` : `إنشاء مبنى جديد: ${building.name}`,
    });
  }

  public deleteBuilding(id: string): void {
    const list = this.getBuildings().filter(b => b.id !== id);
    this.set(STORAGE_KEYS.BUILDINGS, list);
    if (this.getActiveBuildingId() === id && list.length > 0) {
      this.setActiveBuildingId(list[0].id);
    }
  }

  // --- Units ---
  public getUnits(buildingId?: string): Unit[] {
    const units = this.get<Unit[]>(STORAGE_KEYS.UNITS, INITIAL_UNITS_NOUR);
    if (buildingId) {
      return units.filter(u => u.buildingId === buildingId);
    }
    return units;
  }

  public saveUnit(unit: Unit): void {
    const list = this.getUnits();
    const index = list.findIndex(u => u.id === unit.id);
    if (index >= 0) {
      list[index] = unit;
    } else {
      list.push(unit);
    }
    this.set(STORAGE_KEYS.UNITS, list);
  }

  public deleteUnit(id: string): void {
    const list = this.getUnits().filter(u => u.id !== id);
    this.set(STORAGE_KEYS.UNITS, list);
  }

  // --- Accounts / Residents & Shops ---
  public getAccounts(buildingId?: string): Account[] {
    const accounts = this.get<Account[]>(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS_NOUR);
    if (buildingId) {
      return accounts.filter(a => a.buildingId === buildingId);
    }
    return accounts;
  }

  public getAccountById(id: string): Account | undefined {
    return this.getAccounts().find(a => a.id === id);
  }

  public saveAccount(account: Account): void {
    const list = this.getAccounts();
    const index = list.findIndex(a => a.id === account.id);
    const isNew = index < 0;

    if (index >= 0) {
      list[index] = account;
    } else {
      list.push(account);
    }
    this.set(STORAGE_KEYS.ACCOUNTS, list);

    // Update associated unit status
    if (account.unitId) {
      const units = this.getUnits();
      const unit = units.find(u => u.id === account.unitId);
      if (unit) {
        unit.status = 'occupied';
        unit.residentName = account.name;
        unit.accountId = account.id;
        this.saveUnit(unit);
      }
    }

    this.logActivity({
      buildingId: account.buildingId,
      type: isNew ? 'account_create' : 'account_update',
      user: 'مدير الصندوق',
      description: isNew ? `إضافة حساب جديد: ${account.name} (${account.unitNumber})` : `تحديث بيانات الحساب: ${account.name}`,
    });
  }

  public deleteAccount(id: string): void {
    const account = this.getAccountById(id);
    const list = this.getAccounts().filter(a => a.id !== id);
    this.set(STORAGE_KEYS.ACCOUNTS, list);

    if (account?.unitId) {
      const units = this.getUnits();
      const unit = units.find(u => u.id === account.unitId);
      if (unit) {
        unit.status = 'vacant';
        unit.residentName = undefined;
        unit.accountId = undefined;
        this.saveUnit(unit);
      }
    }
  }

  // --- Payments ---
  public getPayments(buildingId?: string): Payment[] {
    const payments = this.get<Payment[]>(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS_NOUR);
    if (buildingId) {
      return payments.filter(p => p.buildingId === buildingId);
    }
    return payments;
  }

  public savePayment(payment: Payment): void {
    const list = this.getPayments();
    const index = list.findIndex(p => p.id === payment.id);
    if (index >= 0) {
      list[index] = payment;
    } else {
      list.push(payment);
    }
    this.set(STORAGE_KEYS.PAYMENTS, list);

    this.logActivity({
      buildingId: payment.buildingId,
      type: 'payment',
      user: 'أمين الصندوق',
      description: `تسجيل دفعة بقيمة ${payment.amount} لـ ${payment.residentName} (${payment.unitNumber})`,
      amount: payment.amount,
    });
  }

  public deletePayment(id: string): void {
    const list = this.getPayments().filter(p => p.id !== id);
    this.set(STORAGE_KEYS.PAYMENTS, list);
  }

  // --- Expenses ---
  public getExpenses(buildingId?: string): Expense[] {
    const expenses = this.get<Expense[]>(STORAGE_KEYS.EXPENSES, INITIAL_EXPENSES_NOUR);
    if (buildingId) {
      return expenses.filter(e => e.buildingId === buildingId);
    }
    return expenses;
  }

  public saveExpense(expense: Expense): void {
    const list = this.getExpenses();
    const index = list.findIndex(e => e.id === expense.id);
    if (index >= 0) {
      list[index] = expense;
    } else {
      list.push(expense);
    }
    this.set(STORAGE_KEYS.EXPENSES, list);

    this.logActivity({
      buildingId: expense.buildingId,
      type: 'expense',
      user: 'أمين الصندوق',
      description: `تسجيل مصروف: ${expense.description}`,
      amount: expense.amount,
    });
  }

  public deleteExpense(id: string): void {
    const list = this.getExpenses().filter(e => e.id !== id);
    this.set(STORAGE_KEYS.EXPENSES, list);
  }

  // --- Audit Logs ---
  public getAuditLogs(buildingId?: string): AuditLog[] {
    const logs = this.get<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    if (buildingId) {
      return logs.filter(l => !l.buildingId || l.buildingId === buildingId);
    }
    return logs;
  }

  public logActivity(log: {
    buildingId?: string;
    type: AuditLog['type'];
    user: string;
    description: string;
    amount?: number;
  }): void {
    const logs = this.getAuditLogs();
    const now = new Date();
    const newLog: AuditLog = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      buildingId: log.buildingId,
      type: log.type,
      user: log.user,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      description: log.description,
      amount: log.amount,
    };
    logs.unshift(newLog);
    // keep max 200 logs
    this.set(STORAGE_KEYS.AUDIT_LOGS, logs.slice(0, 200));
  }
}

export const storage = new StorageService();
// Initialize on import
storage.init();
