// خطط الأسعار: عدّل الأرقام هنا فقط وستنعكس على صفحة الأسعار وصفحة الدفع.
export type BillingCycle = 'monthly' | 'yearly';

export interface Plan {
  id: 'basic' | 'pro' | 'business';
  label: string;          // اسم الفئة الصغير
  title: string;          // اسم الباقة
  desc: string;
  currency: string;       // رمز العملة
  monthly: number;        // السعر الشهري
  yearly: number;         // السعر الشهري عند الدفع السنوي
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PLANS: Plan[] = [
  {
    id: 'basic',
    label: 'الباقة الأساسية',
    title: 'المباني الفردية',
    desc: 'مثالية للعمارات الصغيرة حتى 10 وحدات',
    currency: '$',
    monthly: 9,
    yearly: 7,
    features: [
      'حتى 10 وحدات (شقق ومحلات)',
      'تسجيل الدفعات والمصاريف',
      'إرسال الإيصالات عبر WhatsApp',
      'بوابة الساكن الفردية',
    ],
    ctaLabel: 'ابدأ التجربة مجاناً',
  },
  {
    id: 'pro',
    label: 'الباقة المتقدمة',
    title: 'المجمعات والأبراج',
    desc: 'للأبراج والمجمعات السكنية والتجارية',
    currency: '$',
    monthly: 19,
    yearly: 15,
    highlighted: true,
    features: [
      'وحدات غير محدودة للمبنى',
      'استيراد ذكي وفوري من Excel',
      'تقارير مالية وتفقيط المبالغ بالعربية',
      'مساعد الصندوق الذكي للإحصاءات',
      'سجل التدقيق والحركات (Audit Log)',
    ],
    ctaLabel: 'ابدأ الآن مع الباقة المتقدمة',
  },
  {
    id: 'business',
    label: 'باقة الشركات',
    title: 'إدارة الأملاك',
    desc: 'للشركات والمستثمرين أصحاب المباني المتعددة',
    currency: '$',
    monthly: 49,
    yearly: 39,
    features: [
      'إدارة مبانٍ ومجمعات متعددة',
      'حسابات وفصول مالية منفصلة',
      'دعم فني مخصص وأولوية في التحديثات',
      'تخصيص شعار المبنى على الإيصالات',
    ],
    ctaLabel: 'تواصل معنا للشركات',
  },
];

export const getPlan = (id: string): Plan | undefined => PLANS.find(p => p.id === id);

export const priceFor = (plan: Plan, cycle: BillingCycle): number =>
  cycle === 'yearly' ? plan.yearly : plan.monthly;
