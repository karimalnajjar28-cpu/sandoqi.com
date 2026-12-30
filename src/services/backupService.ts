/**
 * نسخ احتياطي واستعادة لكل بيانات صندوقي من المتصفح.
 * الملف JSON يُنشأ ويُحمَّل محلياً. لا يُرسل لأي خادم.
 * تحذير: النسخة تحتوي كلمات مرور الحسابات كنص صريح (نفس تخزين المتصفح).
 */

// نفس مفاتيح storageService. أي مفتاح جديد لازم يُضاف هنا.
export const BACKUP_KEYS = [
  'sandoqi_buildings_v1',
  'sandoqi_active_building_id_v1',
  'sandoqi_units_v1',
  'sandoqi_accounts_v1',
  'sandoqi_payments_v1',
  'sandoqi_expenses_v1',
  'sandoqi_audit_logs_v1',
] as const;

// المفاتيح اللي قيمتها قائمة (مصفوفة). المفتاح النشط قيمته نص وليس قائمة.
const ARRAY_KEYS = new Set<string>([
  'sandoqi_buildings_v1',
  'sandoqi_units_v1',
  'sandoqi_accounts_v1',
  'sandoqi_payments_v1',
  'sandoqi_expenses_v1',
  'sandoqi_audit_logs_v1',
]);

const FORMAT = 'sandoqi-backup';
const VERSION = 1;

export interface BackupFile {
  format: typeof FORMAT;
  version: number;
  createdAt: string;
  data: Record<string, string | null>; // قيم JSON خام لكل مفتاح
}

export function createBackup(): BackupFile {
  const data: Record<string, string | null> = {};
  for (const key of BACKUP_KEYS) {
    data[key] = localStorage.getItem(key);
  }
  return {
    format: FORMAT,
    version: VERSION,
    createdAt: new Date().toISOString(),
    data,
  };
}

export function downloadBackup(): void {
  const json = JSON.stringify(createBackup(), null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sandoqi-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * يتحقق من الملف قبل أي كتابة. يرجع رسالة خطأ بالعربية، أو null إذا صالح.
 */
export function validateBackup(obj: unknown): string | null {
  if (!obj || typeof obj !== 'object') return 'الملف ليس نسخة احتياطية صالحة.';
  const b = obj as Partial<BackupFile>;
  if (b.format !== FORMAT) return 'الملف ليس نسخة احتياطية من صندوقي.';
  if (b.version !== VERSION) return 'إصدار النسخة غير مدعوم.';
  if (!b.data || typeof b.data !== 'object') return 'بيانات النسخة مفقودة.';

  for (const key of Object.keys(b.data)) {
    if (!(BACKUP_KEYS as readonly string[]).includes(key)) {
      return `يحتوي مفتاحاً غير معروف: ${key}`;
    }
  }
  for (const key of BACKUP_KEYS) {
    const raw = (b.data as Record<string, unknown>)[key];
    if (raw === undefined || raw === null) continue; // مفتاح غير موجود في النسخة
    if (typeof raw !== 'string') return `قيمة غير صالحة للمفتاح ${key}.`;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return `بيانات تالفة في ${key}.`;
    }
    if (ARRAY_KEYS.has(key) && !Array.isArray(parsed)) {
      return `المفتاح ${key} يجب أن يكون قائمة.`;
    }
  }
  return null;
}

/**
 * يستبدل البيانات الحالية بالنسخة. يُستدعى بعد validateBackup ونجاح التأكيد.
 */
export function restoreBackup(backup: BackupFile): void {
  for (const key of BACKUP_KEYS) {
    const raw = backup.data[key];
    if (raw === null || raw === undefined) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, raw);
    }
  }
}
