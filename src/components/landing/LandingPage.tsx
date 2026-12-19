import React, { useState, useRef } from 'react';
import {
  Building2,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  TrendingDown,
  FileSpreadsheet,
  Lock,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Home,
  Menu,
  X,
  Play,
  Check,
  AlertTriangle,
  BarChart3,
  FileText,
} from 'lucide-react';
import { BrandMark } from '../brand/BrandMark';
import { Coin3D } from '../brand/Coin3D';

interface LandingPageProps {
  onStartDemo: () => void;
  onOpenLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartDemo, onOpenLogin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [previewTab, setPreviewTab] = useState<'admin' | 'resident'>('admin');
  const sceneRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ميلان ثلاثي الأبعاد يتبع مؤشر الفأرة
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !sceneRef.current) return;
    const r = sceneRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    sceneRef.current.style.setProperty('--rx', `${(10 - y * 14).toFixed(2)}deg`);
    sceneRef.current.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`);
  };
  const handlePointerLeave = () => {
    if (!sceneRef.current) return;
    sceneRef.current.style.setProperty('--rx', '10deg');
    sceneRef.current.style.setProperty('--ry', '0deg');
  };

  const features = [
    {
      title: 'إدارة الوحدات والمحلات',
      desc: 'تسجيل الشقق والمحلات السكنية والتجارية مع تحديد الطوابق والملاك وشاغلي الوحدات.',
      icon: Home,
    },
    {
      title: 'إدارة الاشتراكات الشهرية',
      desc: 'ضبط مبالغ الاشتراكات وتخصيص رسوم مختلفة للمحلات أو الشقق الكبيرة بنقرة واحدة.',
      icon: CreditCard,
    },
    {
      title: 'تسجيل ومتابعة الدفعات',
      desc: 'توثيق الدفعات النقدية والبنكية مع كشف لحظي لمن سدد ومن تأخر.',
      icon: CheckCircle2,
    },
    {
      title: 'متابعة المتأخرات والديون',
      desc: 'احتساب تلقائي وفوري للأرصدة المستحقة على كل وحدة دون الحاجة لدفاتر ورقية.',
      icon: BarChart3,
    },
    {
      title: 'إدارة المصاريف والنفقات',
      desc: 'تبويب فواتير المصعد والكهرباء والصيانة وإصدار سندات صرف موثقة.',
      icon: TrendingDown,
    },
    {
      title: 'تقارير مالية جاهزة للطباعة',
      desc: 'كشوفات حساب شهرية وسنوية رسمية معتمدة لعرضها في اجتماعات السكان ولجان المبنى.',
      icon: FileText,
    },
    {
      title: 'إيصالات فورية عبر WhatsApp',
      desc: 'إصدار سند قبض فوري وإرسال تفاصيل السداد مباشرة لهاتف الساكن عبر واتساب.',
      icon: MessageCircle,
    },
    {
      title: 'استيراد ذكي من Excel',
      desc: 'رفع ملفات الإكسيل القديمة بضغطة زر مع فحص تلقائي وتفادي التكرار.',
      icon: FileSpreadsheet,
    },
    {
      title: 'بوابة خاصة ومحمية للساكن',
      desc: 'رابط خاص لكل ساكن وصاحب محل لمتابعة اشتراكاته وإيصالاته بكل خصوصية.',
      icon: Lock,
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'أنشئ حساب المبنى',
      desc: 'حدد اسم البناية والمدينة والعملة المفضلة (شيكل، دينار، ريال، دولار).',
    },
    {
      step: '02',
      title: 'أضف الشقق والمحلات',
      desc: 'أدخل أرقام الوحدات أو ارفعها دفعة واحدة من ملف إكسيل بكل سرعة.',
    },
    {
      step: '03',
      title: 'حدد قيمة الاشتراكات',
      desc: 'اضبط مبالغ الرسوم الشهرية التلقائية للشقق أو المحلات التجارية.',
    },
    {
      step: '04',
      title: 'تابع الدفعات والمصاريف',
      desc: 'سجل السداد، أصدر إيصالات واتساب، وراقب سيولة الصندوق أولاً بأول.',
    },
  ];

  const faqs = [
    {
      q: 'هل يدعم البرنامج إدارة أكثر من مبنى في نفس الوقت؟',
      a: 'نعم بالتأكيد. منصة "صندوقي" تدعم تعدد المباني والمجمعات بحسابات مستقلة تماماً، ومثالية للجان المباني، والملاك، وشركات إدارة الأملاك.',
    },
    {
      q: 'كيف يضمن النظام خصوصية بيانات السكان والمحلات؟',
      a: 'يمتلك كل ساكن أو محل بوابة دخول خاصة تقتصر على عرض اشتراكاته وإيصالاته الخاصة فقط، ولا يمكن لأي ساكن رؤية دفعات أو خصوصيات جيرانه.',
    },
    {
      q: 'هل يمكنني إرسال إيصال السداد للساكن عبر تطبيق WhatsApp؟',
      a: 'نعم، فور حفظ أي دفعة، ينشئ النظام إيصالاً رسمياً مع زر إرسال مباشر يفتح تطبيق واتساب برسالة منسقة تشمل رقم الإيصال، المبلغ، والتاريخ.',
    },
    {
      q: 'لدي ملف إكسيل قديم للحسابات، هل يمكنني رفعه؟',
      a: 'بالتأكيد! يتضمن النظام أداة استيراد ذكية تدعم ملفات (.xlsx, .csv)، تفحص البيانات تلقائياً وتمنع تكرار أي سجلات قبل الحفظ النهائي.',
    },
    {
      q: 'هل يعمل النظام بسلاسة على الهواتف الذكية؟',
      a: 'نعم، صُمم "صندوقي" بفلسفة Mobile-First ليعمل كأنه تطبيق هاتف مخصص على آيفون وأندرويد دون الحاجة لأي تنزيل أو إعداد معقد.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-amber-200 selection:text-amber-950 overflow-x-hidden">

      {/* 1. Header (زجاجي داكن) */}
      <header className="sticky top-0 z-50 bg-[#070b14]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <BrandMark size={38} />
            <div>
              <span className="text-lg font-black text-white tracking-tight leading-tight block">صندوقي</span>
              <span className="text-[10px] text-slate-400 font-medium hidden sm:block">إدارة أموال المباني</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-300">
            <button onClick={() => scrollToSection('features')} className="hover:text-amber-300 transition-colors cursor-pointer">المميزات</button>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-amber-300 transition-colors cursor-pointer">كيف يعمل</button>
            <button onClick={() => scrollToSection('preview')} className="hover:text-amber-300 transition-colors cursor-pointer">معاينة النظام</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-amber-300 transition-colors cursor-pointer">الأسعار</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-amber-300 transition-colors cursor-pointer">الأسئلة الشائعة</button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenLogin}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              تسجيل الدخول
            </button>
            <button
              onClick={onStartDemo}
              className="btn-3d min-h-[44px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-black rounded-xl cursor-pointer inline-flex items-center justify-center"
            >
              ابدأ الآن
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-slate-200 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0b1224] border-t border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
            <div className="flex flex-col space-y-1">
              {[
                ['features', 'المميزات'],
                ['how-it-works', 'كيف يعمل'],
                ['preview', 'معاينة لوحة التحكم'],
                ['pricing', 'الأسعار'],
                ['faq', 'الأسئلة الشائعة'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-200 hover:bg-white/5 rounded-xl"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                className="w-full min-h-[44px] py-2.5 text-center text-sm font-bold text-white btn-ghost-3d rounded-xl"
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onStartDemo(); }}
                className="btn-3d w-full min-h-[44px] py-2.5 text-center text-sm font-black rounded-xl"
              >
                ابدأ تجربتك المجانية الآن
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero ثلاثي الأبعاد */}
      <section className="relative mesh-dark text-white pt-10 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[60%] grid-floor pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-amber-500/25 blur-3xl glow-pulse pointer-events-none" aria-hidden="true" />
        <div className="absolute top-40 -right-20 w-80 h-80 rounded-full bg-indigo-500/25 blur-3xl glow-pulse pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark text-amber-100 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-pulse" />
            <span>منصة إدارة أموال وصناديق المباني</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.25] sm:leading-[1.15]">
            إدارة صندوق المبنى أصبحت
            <span className="block mt-1 text-gold-grad">أسهل وأوضح من أي وقت مضى</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed px-2">
            وداعاً للفوضى وسجلات الورق وملفات الإكسيل المعقدة. نظام متكامل لمتابعة الاشتراكات، الدفعات، والمصاريف بشفافية تامة.
          </p>

          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto sm:max-w-none">
            <button
              onClick={onStartDemo}
              className="btn-3d w-full sm:w-auto min-h-[52px] px-7 py-3 text-sm sm:text-base font-black rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ابدأ الآن مجاناً</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('preview')}
              className="btn-ghost-3d w-full sm:w-auto min-h-[52px] px-6 py-3 text-sm sm:text-base font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span>شاهد كيف يعمل</span>
            </button>
          </div>

          <p className="text-xs text-slate-400 pt-1 font-medium">
            بدون بطاقة ائتمان • إعداد خلال دقيقة واحدة • متوافق مع كافة الأجهزة
          </p>
        </div>

        {/* مشهد 3D: لوحة التحكم مائلة مع عناصر طافية */}
        <div id="preview" className="relative max-w-5xl mx-auto mt-12 sm:mt-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="glass-dark p-1 rounded-xl flex items-center text-xs font-bold">
              <button
                onClick={() => setPreviewTab('admin')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg transition-all ${
                  previewTab === 'admin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
                }`}
              >
                لوحة تحكم المدير
              </button>
              <button
                onClick={() => setPreviewTab('resident')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg transition-all ${
                  previewTab === 'resident' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-300 hover:text-white'
                }`}
              >
                بوابة الساكن الخاصة
              </button>
            </div>
          </div>

          <div
            className="scene-3d relative"
            ref={sceneRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ ['--rx' as string]: '10deg', ['--ry' as string]: '0deg' }}
          >
            {/* عملات طافية حول المشهد */}
            <Coin3D size={64} className="absolute -top-8 right-2 sm:right-6 float-3d z-20 hidden sm:block" />
            <Coin3D size={38} className="absolute top-1/3 -left-4 sm:-left-8 float-3d-slow z-20" />
            <Coin3D size={26} className="absolute bottom-10 right-6 sm:right-16 float-3d z-20" />

            {/* بطاقات إحصاء زجاجية طافية */}
            <div className="hidden md:block absolute -left-6 top-10 z-30 float-3d" style={{ transform: 'translateZ(90px)' }}>
              <div className="glass-3d rounded-2xl px-4 py-3 w-48">
                <div className="text-[11px] text-slate-500 font-semibold">نسبة التحصيل</div>
                <div className="text-2xl font-black text-emerald-600">77%</div>
                <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full w-[77%] rounded-full bg-gradient-to-l from-emerald-400 to-emerald-600" />
                </div>
              </div>
            </div>
            <div className="hidden md:block absolute -right-8 bottom-16 z-30 float-3d-slow" style={{ transform: 'translateZ(110px)' }}>
              <div className="glass-3d rounded-2xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl icon-3d flex items-center justify-center">
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-700" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-semibold">إيصال جديد</div>
                  <div className="text-sm font-black text-slate-900">150 ₪ · إرسال واتساب</div>
                </div>
              </div>
            </div>

            {/* الشاشة المائلة */}
            <div className="tilt-stage glass-3d rounded-2xl sm:rounded-3xl overflow-hidden text-slate-900">
              <div className="bg-slate-100/90 px-4 py-3 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[11px] text-slate-400 mr-2">sandoqi.app/demo</span>
                </div>
                <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px]">
                  معاينة حية وتفاعلية
                </span>
              </div>

              <div className="p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-slate-50 to-white">
                {previewTab === 'admin' ? (
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-[inset_0_-3px_0_rgba(251,191,36,0.25)]">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-black text-slate-900 text-sm sm:text-base">برج الياسمين السكني</div>
                          <div className="text-xs text-slate-500">12 شقة · 4 محلات تجارية · اشتراك: 150 ₪</div>
                        </div>
                      </div>
                      <button
                        onClick={onStartDemo}
                        className="btn-3d text-xs font-black px-3 py-2 rounded-lg"
                      >
                        + تسجيل دفعة جديدة
                      </button>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">إجمالي المطلوب</span>
                        <div className="text-lg sm:text-xl font-black text-slate-900">18,600 ₪</div>
                        <span className="text-[10px] text-slate-400 mt-1 block">اشتراكات مستحقة</span>
                      </div>
                      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">إجمالي المدفوع</span>
                        <div className="text-lg sm:text-xl font-black text-emerald-600">14,250 ₪</div>
                        <span className="text-[10px] text-emerald-600 font-bold mt-1 block">نسبة التحصيل: 77%</span>
                      </div>
                      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">المتبقي (المتأخرات)</span>
                        <div className="text-lg sm:text-xl font-black text-rose-600">4,350 ₪</div>
                        <span className="text-[10px] text-rose-500 mt-1 block">3 وحدات متأخرة</span>
                      </div>
                      <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-semibold text-slate-500 block mb-1">صافي رصيد الصندوق</span>
                        <div className="text-lg sm:text-xl font-black text-slate-900">8,950 ₪</div>
                        <span className="text-[10px] text-amber-600 font-bold mt-1 block">السيولة النقدية المتاحة</span>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                        <span className="text-xs font-bold text-slate-800">آخر الدفعات المسجلة حديثاً</span>
                        <span className="text-[11px] text-amber-600 font-bold">تحديث فوري</span>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          { ini: 'ش 4', name: 'خالد عبد الرحمن', meta: 'اشتراك شهر 03-2026 · نقداً', amt: '150 ₪', rc: '#2026-042' },
                          { ini: 'م 1', name: 'صيدلية النور (محل تجاري)', meta: 'اشتراك شهر 03-2026 · تحويل بنكي', amt: '300 ₪', rc: '#2026-041' },
                          { ini: 'ش 8', name: 'طارق العبد', meta: 'اشتراك شهر 02-2026 · محفظة إلكترونية', amt: '150 ₪', rc: '#2026-040' },
                        ].map((p, i, arr) => (
                          <div
                            key={p.rc}
                            className={`flex items-center justify-between text-xs py-1.5 ${i < arr.length - 1 ? 'border-b border-slate-50' : ''}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px] shadow-[inset_0_-2px_0_rgba(16,185,129,0.25)]">
                                {p.ini}
                              </div>
                              <div>
                                <span className="font-bold text-slate-900 block">{p.name}</span>
                                <span className="text-[10px] text-slate-500">{p.meta}</span>
                              </div>
                            </div>
                            <div className="text-left">
                              <span className="font-bold text-emerald-600 block">{p.amt}</span>
                              <span className="text-[10px] text-slate-400">إيصال {p.rc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl icon-3d flex items-center justify-center font-black text-amber-800">
                            ش 4
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm">مرحباً خالد عبد الرحمن</div>
                            <div className="text-xs text-slate-500">شقة رقم 4 · الطابق الثاني</div>
                          </div>
                        </div>
                        <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
                          الحساب مسدد بالكامل ✓
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] text-slate-500 block">الاشتراك الشهري</span>
                        <span className="text-base font-black text-slate-900 block mt-1">150 ₪</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                        <span className="text-[11px] text-slate-500 block">إجمالي ما دفعته</span>
                        <span className="text-base font-black text-emerald-600 block mt-1">1,800 ₪</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm col-span-2 sm:col-span-1">
                        <span className="text-[11px] text-slate-500 block">الرصيد المتبقي</span>
                        <span className="text-base font-black text-slate-700 block mt-1">0.00 ₪</span>
                      </div>
                    </div>

                    <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>خصوصية تامة: بياناتك وإيصالاتك سرية ومتاحة لك فقط.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. المشكلة مقابل الحل */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              لماذا يحتاج مبناك إلى <span className="text-gold-grad">"صندوقي"</span>؟
            </h2>
            <p className="text-sm text-slate-500 mt-3">
              الفرق الجذري بين الطريقة التقليدية المرهقة وبين المنصة السحابية الحديثة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <div className="lift-3d bg-slate-50 p-6 rounded-3xl border border-rose-200/80 space-y-4">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>قبل صندوقي (الطريقة التقليدية)</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                {[
                  'دفاتر ورقية وفواتير مبعثرة وسهلة الضياع والتلف.',
                  'خلافات مستمرة مع الجيران: "أنا سددت الشهر الماضي ولم تسجلني!".',
                  'ملفات إكسيل معقدة تتضارب وتتلف ولا يمكن فتحها بسهولة من الموبايل.',
                  'صعوبة معرفة الرصيد الفعلي المتوفر للصيانة ومصاريف الطوارئ.',
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-500 font-black shrink-0">✕</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lift-3d relative bg-slate-950 text-white p-6 rounded-3xl border border-amber-400/40 space-y-4 shadow-[0_30px_60px_-30px_rgba(245,158,11,0.6)] overflow-hidden">
              <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-amber-500/25 blur-3xl pointer-events-none" aria-hidden="true" />
              <div className="relative flex items-center gap-2 text-amber-300 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>مع صندوقي (المنصة الذكية)</span>
              </div>
              <ul className="relative space-y-3 text-xs sm:text-sm text-slate-200">
                {[
                  'إيصال سداد رقمي فوري يرسل مباشرة لهاتف الساكن عبر WhatsApp.',
                  'كشف حساب لحظي لكل شقة ومحل تجاري بضغطة زر واحدة.',
                  'بوابة خاصة للساكن تعرض اشتراكاته ورصيده بكل شفافية وثقة.',
                  'تقارير مالية واضحة وموثقة جاهزة للطباعة ومشاركة مجلس الإدارة.',
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-400 font-black shrink-0">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. المميزات */}
      <section id="features" className="py-14 sm:py-24 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="inline-block text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
              المميزات الأساسية
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              كل ما تحتاجه لإدارة صندوق المبنى في مكان واحد
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-3">
              صُممت كل ميزة بعناية لتوفير وقت أمين الصندوق ورفع مستوى الشفافية بين الجيران
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="lift-3d group bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_12px_24px_-18px_rgba(15,23,42,0.35)] flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl icon-3d flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-amber-800" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. كيف يعمل */}
      <section id="how-it-works" className="py-14 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <span className="inline-block text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
              خطوات سريعة
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">كيف يعمل النظام؟</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-3">
              ابدأ في 4 خطوات بسيطة وسريعة بدون أي تعقيد تقني
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={i} className="lift-3d relative bg-slate-900 text-white p-6 rounded-3xl shadow-[0_20px_40px_-24px_rgba(15,23,42,0.8)] border border-white/5 flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-gold-grad font-mono">{s.step}</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.9)]" />
                </div>
                <h3 className="text-base font-black text-white mb-1.5">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. الأسعار */}
      <section id="pricing" className="py-14 sm:py-24 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
            <span className="inline-block text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
              باقات مرنة
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">خطط أسعار تناسب حجم كل مبنى</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-3">
              اشتراك موحد للمبنى دون أي تكاليف خفية، مع فترة تجربة مجانية
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm text-xs font-bold">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`min-h-[36px] px-4 py-1.5 rounded-lg transition-all ${
                  billingCycle === 'monthly' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                دفع شهري
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`min-h-[36px] px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  billingCycle === 'yearly' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>دفع سنوي</span>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded">وفّر شهرين</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Basic */}
            <div className="lift-3d bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-500 block mb-1">الباقة الأساسية</span>
                <h3 className="text-xl font-black text-slate-900">المباني الفردية</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">مثالية للعمارات الصغيرة حتى 10 وحدات</p>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-black text-slate-900">{billingCycle === 'yearly' ? '$7' : '$9'}</span>
                  <span className="text-xs text-slate-400">/ شهرياً للمبنى</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  {['حتى 10 وحدات (شقق ومحلات)', 'تسجيل الدفعات والمصاريف', 'إرسال الإيصالات عبر WhatsApp', 'بوابة الساكن الفردية'].map(t => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={onStartDemo}
                className="mt-6 w-full min-h-[44px] py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-[inset_0_-3px_0_rgba(15,23,42,0.08)]"
              >
                ابدأ التجربة مجاناً
              </button>
            </div>

            {/* Pro (مميزة) */}
            <div className="lift-3d relative bg-slate-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-[0_40px_70px_-30px_rgba(245,158,11,0.55)] ring-1 ring-amber-400/60 md:-translate-y-4">
              <div className="absolute -top-3 right-6 btn-3d text-[10px] font-black px-3 py-1 rounded-full">
                الأكثر طلباً
              </div>
              <div>
                <span className="text-xs font-bold text-amber-300 block mb-1">الباقة المتقدمة</span>
                <h3 className="text-xl font-black text-white">المجمعات والأبراج</h3>
                <p className="text-xs text-slate-400 mt-1 mb-4">للأبراج والمجمعات السكنية والتجارية</p>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-black text-gold-grad">{billingCycle === 'yearly' ? '$15' : '$19'}</span>
                  <span className="text-xs text-slate-400">/ شهرياً للمبنى</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-200 pt-3 border-t border-white/10">
                  {[
                    'وحدات غير محدودة للمبنى',
                    'استيراد ذكي وفوري من Excel',
                    'تقارير مالية وتفقيط المبالغ بالعربية',
                    'مساعد الصندوق الذكي للإحصاءات',
                    'سجل التدقيق والحركات (Audit Log)',
                  ].map(t => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={onStartDemo}
                className="btn-3d mt-6 w-full min-h-[44px] py-2.5 font-black rounded-xl text-xs cursor-pointer"
              >
                ابدأ الآن مع الباقة المتقدمة
              </button>
            </div>

            {/* Business */}
            <div className="lift-3d bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-500 block mb-1">باقة الشركات</span>
                <h3 className="text-xl font-black text-slate-900">إدارة الأملاك</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">للشركات والمستثمرين أصحاب المباني المتعددة</p>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-black text-slate-900">{billingCycle === 'yearly' ? '$39' : '$49'}</span>
                  <span className="text-xs text-slate-400">/ شهرياً (عدة مبانٍ)</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  {[
                    'إدارة مبانٍ ومجمعات متعددة',
                    'حسابات وفصول مالية منفصلة',
                    'دعم فني مخصص وأولوية في التحديثات',
                    'تخصيص شعار المبنى على الإيصالات',
                  ].map(t => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={onStartDemo}
                className="mt-6 w-full min-h-[44px] py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-[inset_0_-3px_0_rgba(15,23,42,0.08)]"
              >
                تواصل معنا للشركات
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. الأسئلة الشائعة */}
      <section id="faq" className="py-14 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
              إجابات سريعة
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">الأسئلة الشائعة</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border overflow-hidden transition-all ${
                    isOpen ? 'bg-slate-950 text-white border-amber-400/40 shadow-[0_20px_40px_-24px_rgba(245,158,11,0.5)]' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    className="w-full min-h-[52px] px-5 py-3.5 text-right flex items-center justify-between text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className={`p-1 rounded-md ${isOpen ? 'text-amber-300' : 'text-slate-400'}`}>
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA ثلاثي الأبعاد */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 mesh-dark text-white text-center overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-[70%] grid-floor pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Coin3D size={44} />
            <Coin3D size={68} style={{ animationDelay: '-2s' }} />
            <Coin3D size={36} style={{ animationDelay: '-4s' }} />
          </div>
          <h2 className="text-2xl sm:text-4xl font-black leading-tight">
            جاهز لتنظيم صندوق <span className="text-gold-grad">مبناك</span> بشفافية وسهولة؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
            انضم الآن لمئات لجان المباني والملاك واستمتع براحة البال والتوثيق المالي الدقيق.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onStartDemo}
              className="btn-3d w-full sm:w-auto min-h-[52px] px-8 py-3 text-sm font-black rounded-2xl inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ابدأ تجربتك المجانية الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenLogin}
              className="btn-ghost-3d w-full sm:w-auto min-h-[52px] px-6 py-3 text-sm font-bold rounded-2xl cursor-pointer"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </section>

      {/* 9. التذييل */}
      <footer className="bg-[#070b14] text-slate-400 border-t border-white/10 py-8 px-4 sm:px-6 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark size={32} />
            <span className="font-black text-white text-sm">صندوقي</span>
            <span className="text-slate-500 mr-2 hidden sm:inline">· المنصة السحابية الموحدة لإدارة أموال المباني</span>
          </div>
          <div className="flex items-center gap-6 font-medium">
            <button onClick={() => scrollToSection('features')} className="hover:text-amber-300 cursor-pointer">المميزات</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-amber-300 cursor-pointer">الأسعار</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-amber-300 cursor-pointer">الأسئلة الشائعة</button>
            <button onClick={onOpenLogin} className="hover:text-amber-300 cursor-pointer">تسجيل الدخول</button>
          </div>
          <div className="text-slate-500 text-[11px]">
            جميع الحقوق محفوظة © {new Date().getFullYear()} صندوقي (Sandoqi)
          </div>
        </div>
      </footer>
    </div>
  );
};
