import React, { useState } from 'react';
import { 
  Building2, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  CreditCard, 
  TrendingDown, 
  FileSpreadsheet, 
  Bot, 
  History, 
  Lock, 
  Users, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  HelpCircle, 
  ExternalLink,
  Phone,
  MessageCircle,
  Home,
  Store,
  Layers,
  BarChart3,
  FileText,
  AlertTriangle,
  Receipt,
  Menu,
  X,
  Play,
  Check,
  Smartphone,
  Laptop,
  DollarSign,
  ArrowRight
} from 'lucide-react';

interface LandingPageProps {
  onStartDemo: () => void;
  onOpenLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartDemo, onOpenLogin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [previewTab, setPreviewTab] = useState<'admin' | 'resident'>('admin');

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Mobile & Desktop Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-xs">
              ص
            </div>
            <div>
              <span className="text-lg font-black text-slate-900 tracking-tight leading-tight block">صندوقي</span>
              <span className="text-[10px] text-slate-500 font-medium hidden sm:block">إدارة أموال المباني</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <button onClick={() => scrollToSection('features')} className="hover:text-slate-900 transition-colors cursor-pointer">
              المميزات
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-slate-900 transition-colors cursor-pointer">
              كيف يعمل
            </button>
            <button onClick={() => scrollToSection('preview')} className="hover:text-slate-900 transition-colors cursor-pointer">
              معاينة النظام
            </button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-slate-900 transition-colors cursor-pointer">
              الأسعار
            </button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-slate-900 transition-colors cursor-pointer">
              الأسئلة الشائعة
            </button>
          </nav>

          {/* Header Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenLogin}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
            >
              تسجيل الدخول
            </button>
            
            <button
              onClick={onStartDemo}
              className="min-h-[44px] px-4 sm:px-5 py-2 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer shadow-xs inline-flex items-center justify-center"
            >
              ابدأ الآن
            </button>

            {/* Mobile Menu Hamburger (Min 44x44px target) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150 shadow-lg">
            <div className="flex flex-col space-y-1">
              <button 
                onClick={() => scrollToSection('features')} 
                className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                المميزات
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')} 
                className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                كيف يعمل
              </button>
              <button 
                onClick={() => scrollToSection('preview')} 
                className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                معاينة لوحة التحكم
              </button>
              <button 
                onClick={() => scrollToSection('pricing')} 
                className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                الأسعار
              </button>
              <button 
                onClick={() => scrollToSection('faq')} 
                className="w-full text-right py-3 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                الأسئلة الشائعة
              </button>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                className="w-full min-h-[44px] py-2.5 text-center text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onStartDemo(); }}
                className="w-full min-h-[44px] py-2.5 text-center text-sm font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl shadow-xs"
              >
                ابدأ تجربتك المجانية الآن
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section (Mobile-First Focused) */}
      <section className="pt-8 sm:pt-14 pb-12 sm:pb-20 px-4 sm:px-6 bg-gradient-to-b from-white via-slate-50/50 to-white">
        <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>منصة إدارة أموال وصناديق المباني</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.25] sm:leading-[1.2]">
            إدارة صندوق المبنى أصبحت
            <span className="block text-slate-900 mt-1">
              أسهل وأوضح من أي وقت مضى
            </span>
          </h1>

          {/* Subtitle (Strict 2 lines on mobile) */}
          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed px-2">
            وداعاً للفوضى وسجلات الورق وملفات الإكسيل المعقدة. نظام متكامل لمتابعة الاشتراكات، الدفعات، والمصاريف بشفافية تامة.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto sm:max-w-none">
            <button
              onClick={onStartDemo}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-sm sm:text-base font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>ابدأ الآن مجاناً</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToSection('preview')}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 text-sm sm:text-base font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-700 text-slate-700" />
              <span>شاهد كيف يعمل</span>
            </button>
          </div>

          {/* Trust Signal */}
          <p className="text-xs text-slate-500 pt-1 font-medium">
            بدون بطاقة ائتمان • إعداد خلال دقيقة واحدة • متوافق مع كافة الأجهزة
          </p>
        </div>

        {/* 3. Interactive Clean Dashboard Preview Mockup */}
        <div id="preview" className="max-w-5xl mx-auto mt-8 sm:mt-12">
          
          {/* Switcher Tab */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200 text-xs font-bold">
              <button
                onClick={() => setPreviewTab('admin')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg transition-all ${
                  previewTab === 'admin'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                لوحة تحكم المدير
              </button>
              <button
                onClick={() => setPreviewTab('resident')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg transition-all ${
                  previewTab === 'resident'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                بوابة الساكن الخاصة
              </button>
            </div>
          </div>

          {/* Browser / Device Shell */}
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
            {/* Top Minimal Bar */}
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="font-mono text-[11px] text-slate-400 mr-2">sandoqi.app/demo</span>
              </div>
              <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px]">
                معاينة حية وتفاعلية
              </span>
            </div>

            {/* Inner Dashboard Mockup Content */}
            <div className="p-4 sm:p-6 lg:p-8 bg-slate-50/50">
              {previewTab === 'admin' ? (
                <div className="space-y-4 sm:space-y-6">
                  {/* Mockup Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-black text-slate-900 text-sm sm:text-base">برج الياسمين السكني</div>
                        <div className="text-xs text-slate-500">12 شقة · 4 محلات تجارية · اشتراك: 150 ₪</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={onStartDemo}
                        className="text-xs bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-lg hover:bg-amber-400 transition-colors"
                      >
                        + تسجيل دفعة جديدة
                      </button>
                    </div>
                  </div>

                  {/* 4 Stat Cards in 2x2 or 4-col */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">إجمالي المطلوب</span>
                      <div className="text-lg sm:text-xl font-black text-slate-900">18,600 ₪</div>
                      <span className="text-[10px] text-slate-400 mt-1 block">اشتراكات مستحقة</span>
                    </div>

                    <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">إجمالي المدفوع</span>
                      <div className="text-lg sm:text-xl font-black text-emerald-600">14,250 ₪</div>
                      <span className="text-[10px] text-emerald-600 font-bold mt-1 block">نسبة التحصيل: 77%</span>
                    </div>

                    <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">المتبقي (المتأخرات)</span>
                      <div className="text-lg sm:text-xl font-black text-rose-600">4,350 ₪</div>
                      <span className="text-[10px] text-rose-500 mt-1 block">3 وحدات متأخرة</span>
                    </div>

                    <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
                      <span className="text-[11px] font-semibold text-slate-500 block mb-1">صافي رصيد الصندوق</span>
                      <div className="text-lg sm:text-xl font-black text-slate-900">8,950 ₪</div>
                      <span className="text-[10px] text-amber-600 font-bold mt-1 block">السيولة النقدية المتاحة</span>
                    </div>
                  </div>

                  {/* Recent Payments Simple List */}
                  <div className="bg-white rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-800">آخر الدفعات المسجلة حديثاً</span>
                      <span className="text-[11px] text-amber-600 font-bold">تحديث فوري</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px]">
                            ش 4
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">خالد عبد الرحمن</span>
                            <span className="text-[10px] text-slate-500">اشتراك شهر 03-2026 · نقداً</span>
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-emerald-600 block">150 ₪</span>
                          <span className="text-[10px] text-slate-400">إيصال #2026-042</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px]">
                            م 1
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">صيدلية النور (محل تجاري)</span>
                            <span className="text-[10px] text-slate-500">اشتراك شهر 03-2026 · تحويل بنكي</span>
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-emerald-600 block">300 ₪</span>
                          <span className="text-[10px] text-slate-400">إيصال #2026-041</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs py-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-[11px]">
                            ش 8
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">طارق العبد</span>
                            <span className="text-[10px] text-slate-500">اشتراك شهر 02-2026 · محفظة إلكترونية</span>
                          </div>
                        </div>
                        <div className="text-left">
                          <span className="font-bold text-emerald-600 block">150 ₪</span>
                          <span className="text-[10px] text-slate-400">إيصال #2026-040</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Resident Portal Mockup */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center font-black">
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
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">الاشتراك الشهري</span>
                      <span className="text-base font-black text-slate-900 block mt-1">150 ₪</span>
                    </div>
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">إجمالي ما دفعته</span>
                      <span className="text-base font-black text-emerald-600 block mt-1">1,800 ₪</span>
                    </div>
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                      <span className="text-[11px] text-slate-500 block">الرصيد المتبقي</span>
                      <span className="text-base font-black text-slate-700 block mt-1">0.00 ₪</span>
                    </div>
                  </div>

                  <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3 text-xs text-blue-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>خصوصية تامة: بياناتك وإيصالاتك سرية ومتاحة لك فقط.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Problem & Solution Comparison */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              لماذا يحتاج مبناك إلى "صندوقي"؟
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              الفرق الجذري بين الطريقة التقليدية المرهقة وبين المنصة السحابية الحديثة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* The Old Way */}
            <div className="bg-white p-6 rounded-2xl border border-rose-200/80 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>قبل صندوقي (الطريقة التقليدية)</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-black shrink-0">✕</span>
                  <span>دفاتر ورقية وفواتير مبعثرة وسهلة الضياع والتلف.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-black shrink-0">✕</span>
                  <span>خلافات مستمرة مع الجيران: "أنا سددت الشهر الماضي ولم تسجلني!".</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-black shrink-0">✕</span>
                  <span>ملفات إكسيل معقدة تتضارب وتتلف ولا يمكن فتحها بسهولة من الموبايل.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-black shrink-0">✕</span>
                  <span>صعوبة معرفة الرصيد الفعلي المتوفر للصيانة ومصاريف الطوارئ.</span>
                </li>
              </ul>
            </div>

            {/* The Sandoqi Way */}
            <div className="bg-white p-6 rounded-2xl border border-emerald-300 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>مع صندوقي (المنصة الذكية)</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black shrink-0">✓</span>
                  <span>إيصال سداد رقمي فوري يرسل مباشرة لهاتف الساكن عبر WhatsApp.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black shrink-0">✓</span>
                  <span>كشف حساب لحظي لكل شقة ومحل تجاري بضغطة زر واحدة.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black shrink-0">✓</span>
                  <span>بوابة خاصة للساكن تعرض اشتراكاته ورصيده بكل شفافية وثقة.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-black shrink-0">✓</span>
                  <span>تقارير مالية واضحة وموثقة جاهزة للطباعة ومشاركة مجلس الإدارة.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Features Section (Clean 1 -> 2 -> 3 Column Grid) */}
      <section id="features" className="py-12 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              المميزات الأساسية
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              كل ما تحتاجه لإدارة صندوق المبنى في مكان واحد
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              صُممت كل ميزة بعناية لتوفير وقت أمين الصندوق ورفع مستوى الشفافية بين الجيران
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. How It Works (Clean vertical flow on mobile) */}
      <section id="how-it-works" className="py-12 sm:py-20 px-4 sm:px-6 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              خطوات سريعة
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              كيف يعمل النظام؟
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              ابدأ في 4 خطوات بسيطة وسريعة بدون أي تعقيد تقني
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs relative flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black text-amber-500/80 font-mono block mb-2">
                    {s.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Pricing Section (Clean, subtle highlight, Monthly/Yearly toggle) */}
      <section id="pricing" className="py-12 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              باقات مرنة
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              خطط أسعار تناسب حجم كل مبنى
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              اشتراك موحد للمبنى دون أي تكاليف خفية، مع فترة تجربة مجانية
            </p>

            {/* Toggle */}
            <div className="mt-5 inline-flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`min-h-[36px] px-4 py-1.5 rounded-lg transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                دفع شهري
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`min-h-[36px] px-4 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>دفع سنوي</span>
                <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  وفّر شهرين
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            
            {/* Plan 1: Basic */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xs font-bold text-slate-500 block mb-1">الباقة الأساسية</span>
                <h3 className="text-xl font-black text-slate-900">المباني الفردية</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">مثالية للعمارات الصغيرة حتى 10 وحدات</p>

                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-black text-slate-900">
                    {billingCycle === 'yearly' ? '$7' : '$9'}
                  </span>
                  <span className="text-xs text-slate-400">/ شهرياً للمبنى</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>حتى 10 وحدات (شقق ومحلات)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تسجيل الدفعات والمصاريف</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>إرسال الإيصالات عبر WhatsApp</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>بوابة الساكن الفردية</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={onStartDemo}
                className="mt-6 w-full min-h-[44px] py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                ابدأ التجربة مجاناً
              </button>
            </div>

            {/* Plan 2: Pro (Highlighted) */}
            <div className="bg-white rounded-2xl border-2 border-amber-500 p-6 flex flex-col justify-between shadow-sm relative">
              <div className="absolute -top-3 right-6 bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs">
                الأكثر طلباً
              </div>

              <div>
                <span className="text-xs font-bold text-amber-700 block mb-1">الباقة المتقدمة</span>
                <h3 className="text-xl font-black text-slate-900">المجمعات والأبراج</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">للأبراج والمجمعات السكنية والتجارية</p>

                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-black text-slate-900">
                    {billingCycle === 'yearly' ? '$15' : '$19'}
                  </span>
                  <span className="text-xs text-slate-400">/ شهرياً للمبنى</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-700 pt-3 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>وحدات غير محدودة للمبنى</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>استيراد ذكي وفوري من Excel</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تقارير مالية وتفقيط المبالغ بالعربية</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>مساعد الصندوق الذكي للإحصاءات</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>سجل التدقيق والحركات (Audit Log)</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={onStartDemo}
                className="mt-6 w-full min-h-[44px] py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs transition-all shadow-xs cursor-pointer"
              >
                ابدأ الآن مع الباقة المتقدمة
              </button>
            </div>

            {/* Plan 3: Business */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs">
              <div>
                <span className="text-xs font-bold text-slate-500 block mb-1">باقة الشركات</span>
                <h3 className="text-xl font-black text-slate-900">إدارة الأملاك</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">للشركات والمستثمرين أصحاب المباني المتعددة</p>

                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-black text-slate-900">
                    {billingCycle === 'yearly' ? '$39' : '$49'}
                  </span>
                  <span className="text-xs text-slate-400">/ شهرياً (عدة مبانٍ)</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>إدارة مبانٍ ومجمعات متعددة</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>حسابات وفصول مالية منفصلة</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>دعم فني مخصص وأولوية في التحديثات</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>تخصيص شعار المبنى على الإيصالات</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={onStartDemo}
                className="mt-6 w-full min-h-[44px] py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                تواصل معنا للشركات
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FAQ Section (Simple, clean accordion) */}
      <section id="faq" className="py-12 sm:py-20 px-4 sm:px-6 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              إجابات سريعة
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              الأسئلة الشائعة
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    className="w-full min-h-[50px] px-5 py-3.5 text-right flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="p-1 rounded-md text-slate-400">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Final High-Conversion Minimal CTA */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-slate-900 text-white text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            جاهز لتنظيم صندوق مبناك بشفافية وسهولة؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
            انضم الآن لمئات لجان المباني والملاك واستمتع براحة البال والتوثيق المالي الدقيق.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onStartDemo}
              className="w-full sm:w-auto min-h-[48px] px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold rounded-xl transition-all cursor-pointer shadow-xs inline-flex items-center justify-center gap-2"
            >
              <span>ابدأ تجربتك المجانية الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenLogin}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      </section>

      {/* 10. Clean, Uncluttered Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black text-sm">
              ص
            </div>
            <span className="font-bold text-slate-900 text-sm">صندوقي</span>
            <span className="text-slate-400 mr-2">· المنصة السحابية الموحدة لإدارة أموال المباني</span>
          </div>

          <div className="flex items-center gap-6 text-slate-600 font-medium">
            <button onClick={() => scrollToSection('features')} className="hover:text-slate-900 cursor-pointer">
              المميزات
            </button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-slate-900 cursor-pointer">
              الأسعار
            </button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-slate-900 cursor-pointer">
              الأسئلة الشائعة
            </button>
            <button onClick={onOpenLogin} className="hover:text-slate-900 cursor-pointer">
              تسجيل الدخول
            </button>
          </div>

          <div className="text-slate-400 text-[11px]">
            جميع الحقوق محفوظة © {new Date().getFullYear()} صندوقي (Sandoqi)
          </div>
        </div>
      </footer>

    </div>
  );
};
