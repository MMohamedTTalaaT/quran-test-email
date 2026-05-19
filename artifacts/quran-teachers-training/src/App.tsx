import React, { useState, useEffect } from "react";
import {
  BookOpen, Clock, Users, GraduationCap, ChevronDown,
  CheckCircle2, ChevronUp, Star, Send, CheckCircle,
  Globe, Mail, Phone, User, MessageSquare, Sparkles
} from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

// --- Navbar ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Star className={`w-7 h-7 text-secondary`} fill="currentColor" />
          <span className={`font-serif text-xl font-bold tracking-wide ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}>
            أكاديمية دريم
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#overview" className={`font-medium transition-colors hover:text-secondary ${isScrolled ? "text-muted-foreground" : "text-primary-foreground/90"}`}>نظرة عامة</a>
          <a href="#topics" className={`font-medium transition-colors hover:text-secondary ${isScrolled ? "text-muted-foreground" : "text-primary-foreground/90"}`}>المحاور التدريبية</a>
          <a href="#register" className="bg-secondary text-secondary-foreground px-6 py-2 rounded-full font-bold hover:bg-secondary/90 transition-all transform hover:scale-105 shadow-md">
            سجل الآن
          </a>
        </div>
      </div>
    </nav>
  );
};

// --- Hero ---

const Hero = () => (
  <header className="relative min-h-[90vh] flex items-center justify-center pt-20">
    <div className="absolute inset-0 z-0">
      <img src={heroBg} alt="مكتبة إسلامية عريقة" className="w-full h-full object-cover" crossOrigin="anonymous" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/70 to-primary/40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-black/40" />
    </div>
    <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center max-w-4xl mt-12">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground backdrop-blur-sm border border-secondary/30 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 text-sm font-bold tracking-wider">
        <GraduationCap className="w-4 h-4 text-secondary" />
        <span className="text-primary-foreground">برنامج تدريبي متكامل</span>
      </div>
      <div className="mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <span className="text-secondary font-serif text-2xl md:text-3xl font-bold tracking-widest">أكاديمية دريم</span>
      </div>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
        برنامج تطوير معلمي القرآن للأجانب
      </h1>
      <p className="text-lg md:text-xl text-primary-foreground/80 mb-12 font-medium max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
        رحلة علمية وتربوية مصممة خصيصاً لتزويد معلمي القرآن الكريم بالمهارات التواصلية، النفسية، والتقنية اللازمة لتعليم الناطقين بغير العربية باحترافية وإتقان.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
        <a href="#register" className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary/90 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-secondary/20 w-full sm:w-auto">
          سجل الآن
        </a>
        <a href="#overview" className="bg-white/10 text-primary-foreground border border-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto">
          تعرف على الأكاديمية
        </a>
      </div>
    </div>
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-primary-foreground/50 hidden md:block">
      <ChevronDown className="w-8 h-8" />
    </div>
  </header>
);

// --- Overview ---

const Overview = () => (
  <section id="overview" className="py-24 bg-background">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">مرحباً بك في أكاديمية دريم</h2>
          <div className="w-20 h-1.5 bg-secondary mb-8 rounded-full" />
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            تعليم القرآن الكريم للناطقين بغير العربية ليس مجرد تلقين لغوي، بل هو جسر ثقافي وروحي يحتاج إلى مهارات استثنائية في التواصل، الفهم النفسي، وتطويع التقنية.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            تقدّم أكاديمية دريم 10 محاور تدريبية مكثفة، مصممة بعناية لمعالجة التحديات الحقيقية التي يواجهها المعلم في الغرفة الصفية الواقعية والافتراضية.
          </p>
          <div className="grid grid-cols-2 gap-6 mt-10">
            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">مدة مرنة</h3>
              <p className="text-muted-foreground text-sm">كل محور يمثل ورشة عمل من 3-6 ساعات تدريبية</p>
            </div>
            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">تطبيق عملي</h3>
              <p className="text-muted-foreground text-sm">مجتمعات تعلم تعاونية وتطبيقات مباشرة</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="aspect-square max-w-md mx-auto relative">
            <div className="absolute inset-0 bg-primary/5 rounded-full transform rotate-6 scale-105" />
            <div className="absolute inset-0 bg-secondary/10 rounded-full transform -rotate-6 scale-105" />
            <div className="relative h-full w-full bg-card rounded-full border-8 border-background shadow-2xl flex items-center justify-center overflow-hidden flex-col p-12 text-center">
              <Star className="w-16 h-16 text-secondary mb-4" fill="currentColor" />
              <h3 className="text-4xl font-serif font-bold text-foreground mb-2">10</h3>
              <p className="text-lg font-medium text-muted-foreground">محاور أساسية لبناء المعلم المتميز</p>
              <p className="text-sm text-secondary font-bold mt-2 tracking-wide">أكاديمية دريم</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Topics ---

const topics = [
  {
    title: "فن التواصل الفعّال مع المتعلم الأجنبي",
    subtopics: [
      "الفروق بين أنماط التواصل الثقافي المختلفة",
      "لغة الجسد وتأثيرها في بيئة التعليم المتعدد الثقافات",
      "استخدام اللغة المبسطة والمصطلح الواضح",
      "بناء الثقة والألفة مع المتعلم منذ الجلسة الأولى",
      "التعامل مع الحاجز اللغوي وتجاوزه",
    ],
  },
  {
    title: "أساليب تعليم القرآن الكريم للمبتدئين من غير الناطقين بالعربية",
    subtopics: [
      "الفرق بين تعليم القراءة والحفظ والتجويد لغير العرب",
      "تدرّج الأهداف التعليمية حسب مستوى المتعلم",
      "استخدام الصوت والمقاطع المسجلة في التعليم",
      "تكييف مناهج التجويد لتناسب الأصوات الأجنبية",
      "التعامل مع الأحرف الصعبة النطق على غير العرب",
    ],
  },
  {
    title: "الذكاء العاطفي في غرفة الدراسة",
    subtopics: [
      "مفهوم الذكاء العاطفي وأهميته للمعلم",
      "كيف تقرأ مشاعر طلابك وتستجيب لها",
      "إدارة الإحباط والتراجع في التعلم",
      "تحفيز الطلاب وتعزيز ثقتهم بأنفسهم",
      "التعامل مع الطالب الحساس والطالب الخجول",
    ],
  },
  {
    title: "إدارة الوقت والإنتاجية للمعلم المشغول",
    subtopics: [
      "تخطيط الجلسات التعليمية بكفاءة",
      "الموازنة بين التدريس وإعداد الدروس والتطوير الذاتي",
      "أدوات إدارة الوقت المناسبة للمعلم عن بُعد",
      "تقليص إجهاد المعلم وتجنب الاحتراق الوظيفي",
      "وضع حدود صحية مع الطلاب",
    ],
  },
  {
    title: "التعليم عن بُعد: كيف تُقدّم درسًا قرآنيًا احترافيًا أونلاين",
    subtopics: [
      "إعداد البيئة التقنية والمرئية والصوتية المناسبة",
      "أدوات التفاعل الرقمي في تعليم القرآن",
      "تصميم درس أونلاين شيّق ومتفاعل",
      "التعامل مع المشكلات التقنية المفاجئة",
      "بناء مجتمع طلابي افتراضي متماسك",
    ],
  },
  {
    title: "فهم التنوع الثقافي وأثره على التعلم",
    subtopics: [
      "كيف تؤثر ثقافة المتعلم على طريقة تلقّيه للمعرفة الدينية",
      "التحسس الثقافي وتجنب المواقف المحرجة",
      "استثمار خلفيات الطلاب في إثراء الدرس",
      "الفرق بين المتعلم الغربي والآسيوي والأفريقي",
      "احترام الخصوصية الثقافية في التعليم الديني",
    ],
  },
  {
    title: "تصميم الدرس وفق نظريات التعلم الحديثة",
    subtopics: [
      "نظرية التعلم الحسي والذاكرة طويلة المدى",
      "أنماط المتعلمين (البصري، السمعي، الحركي)",
      "التعلم القائم على التكرار الفعّال",
      "تصميم خطة درس واضحة الأهداف وقابلة للقياس",
      "استخدام التقييم لتحسين التعليم لا لإصدار الأحكام",
    ],
  },
  {
    title: "المعلم كقدوة: البناء الروحي والأخلاقي للمعلم",
    subtopics: [
      "العلاقة بين حال المعلم وأثره في طلابه",
      "الإخلاص في التعليم وتجديد النية",
      "الصبر كمهارة قابلة للتطوير",
      "التوازن بين الشخصية المهنية والأخلاق الدينية",
      "كيف يحافظ المعلم على علاقته الشخصية بالقرآن",
    ],
  },
  {
    title: "التعامل مع التحديات السلوكية والأكاديمية للطلاب",
    subtopics: [
      "أسباب التقصير والتغيب لدى الطلاب الأجانب",
      "استراتيجيات التعامل مع الطالب غير المنتظم",
      "مواجهة فقدان الدافعية في مراحل التعلم المتقدمة",
      "وضع عقود تعليمية واضحة مع الطلاب",
      "متى تحوّل الطالب إلى مختص آخر",
    ],
  },
  {
    title: "التطوير المهني المستمر للمعلم",
    subtopics: [
      "بناء خارطة تطوير ذاتية سنوية",
      "مجتمعات المعلمين والتعلم التعاوني",
      "كيف تتلقى الملاحظة النقدية وتستفيد منها",
      "الاطلاع على أحدث أساليب تعليم اللغة العربية والقرآن",
      "قياس النمو المهني بمؤشرات واضحة",
    ],
  },
];

const TopicCard = ({ topic, index }: { topic: typeof topics[0]; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`bg-card border transition-all duration-300 overflow-hidden rounded-2xl ${isOpen ? "border-primary shadow-md" : "border-border shadow-sm hover:border-primary/50 hover:shadow-md"}`}>
      <button onClick={() => setIsOpen(!isOpen)} className="w-full text-right p-6 flex items-start gap-4 focus:outline-none">
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-serif text-xl font-bold transition-colors ${isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
          {index + 1}
        </div>
        <div className="flex-grow pt-2">
          <h3 className={`text-xl font-bold font-serif transition-colors ${isOpen ? "text-primary" : "text-foreground"}`}>{topic.title}</h3>
        </div>
        <div className="flex-shrink-0 pt-3">
          {isOpen ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
        </div>
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="p-6 pt-0 pl-16">
          <ul className="space-y-3 border-r-2 border-r-primary/20 pr-6 mr-6">
            {topic.subtopics.map((subtopic, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-base leading-relaxed">{subtopic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Topics = () => (
  <section id="topics" className="py-24 bg-muted/30">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-secondary font-bold tracking-widest text-sm mb-3 uppercase">أكاديمية دريم</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-serif">المحاور التدريبية</h2>
        <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
        <p className="text-lg text-muted-foreground">
          رحلة علمية منهجية مقسمة إلى 10 محاور متكاملة تغطي كافة الجوانب المهنية لمعلم القرآن المتميز.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {topics.map((topic, idx) => (
          <TopicCard key={idx} topic={topic} index={idx} />
        ))}
      </div>
    </div>
  </section>
);

// --- Register ---

type FormData = {
  name: string;
  email: string;
  phone: string;
  country: string;
  experience: string;
  teachingMode: string;
  source: string;
  motivation: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  country: "",
  experience: "",
  teachingMode: "",
  source: "",
  motivation: "",
};

const InputField = ({
  label, icon: Icon, id, type = "text", placeholder, value, onChange, required = false,
}: {
  label: string; icon: React.ElementType; id: keyof FormData; type?: string;
  placeholder: string; value: string; onChange: (id: keyof FormData, val: string) => void; required?: boolean;
}) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-sm font-semibold text-foreground flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      {label}
      {required && <span className="text-secondary">*</span>}
    </label>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(id, e.target.value)}
      required={required}
      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-base"
    />
  </div>
);

const SelectField = ({
  label, icon: Icon, id, options, value, onChange, required = false,
}: {
  label: string; icon: React.ElementType; id: keyof FormData;
  options: { value: string; label: string }[]; value: string;
  onChange: (id: keyof FormData, val: string) => void; required?: boolean;
}) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-sm font-semibold text-foreground flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      {label}
      {required && <span className="text-secondary">*</span>}
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(id, e.target.value)}
      required={required}
      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-base appearance-none cursor-pointer"
    >
      <option value="" disabled>اختر...</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </div>
);

const Register = () => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (id: keyof FormData, val: string) => {
    setForm((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setError(data.message ?? "حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى");
      }
    } catch {
      setError("تعذّر الاتصال بالخادم، يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const experienceOptions = [
    { value: "new", label: "مبتدئ — أقل من سنة" },
    { value: "junior", label: "1 - 3 سنوات" },
    { value: "mid", label: "3 - 7 سنوات" },
    { value: "senior", label: "أكثر من 7 سنوات" },
  ];

  const modeOptions = [
    { value: "online", label: "أونلاين (عن بُعد) فقط" },
    { value: "offline", label: "حضوري فقط" },
    { value: "both", label: "كلاهما" },
  ];

  const sourceOptions = [
    { value: "social", label: "وسائل التواصل الاجتماعي" },
    { value: "friend", label: "توصية من زميل أو صديق" },
    { value: "search", label: "محركات البحث" },
    { value: "event", label: "فعالية أو مؤتمر" },
    { value: "other", label: "أخرى" },
  ];

  return (
    <section id="register" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-bold text-secondary">انضم إلى أكاديمية دريم</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">سجّل في البرنامج</h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            أكمل النموذج أدناه وسيتواصل معك فريق أكاديمية دريم خلال 48 ساعة لتأكيد تسجيلك وتحديد موعد الانطلاق.
          </p>
        </div>

        {submitted ? (
          /* Success State */
          <div className="bg-card border border-border rounded-3xl p-12 text-center shadow-lg">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold font-serif text-foreground mb-4">تم استلام طلبك بنجاح!</h3>
            <p className="text-muted-foreground text-lg mb-3 leading-relaxed max-w-md mx-auto">
              شكراً لك يا <span className="font-bold text-foreground">{form.name}</span>، سيتواصل معك فريق أكاديمية دريم قريباً على بريدك الإلكتروني.
            </p>
            <p className="text-muted-foreground mb-8">
              في انتظار ذلك، ندعوك للاطلاع على محاور البرنامج بالتفصيل.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#topics" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all">
                استعرض المحاور
              </a>
              <button
                onClick={() => { setSubmitted(false); setForm(initialForm); }}
                className="bg-muted text-muted-foreground px-8 py-3 rounded-full font-bold hover:bg-muted/80 transition-all"
              >
                تسجيل آخر
              </button>
            </div>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-lg">
            {/* Personal Info */}
            <div className="mb-10">
              <h3 className="text-xl font-bold font-serif text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">1</span>
                المعلومات الشخصية
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="الاسم الكامل"
                  icon={User}
                  id="name"
                  placeholder="أدخل اسمك الكامل"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="البريد الإلكتروني"
                  icon={Mail}
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="رقم الهاتف / واتساب"
                  icon={Phone}
                  id="phone"
                  type="tel"
                  placeholder="+966 5X XXX XXXX"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
                <InputField
                  label="الدولة"
                  icon={Globe}
                  id="country"
                  placeholder="مثل: المملكة العربية السعودية"
                  value={form.country}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="w-full h-px bg-border mb-10" />

            {/* Teaching Profile */}
            <div className="mb-10">
              <h3 className="text-xl font-bold font-serif text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">2</span>
                الملف التدريسي
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SelectField
                  label="سنوات الخبرة في تعليم القرآن"
                  icon={GraduationCap}
                  id="experience"
                  options={experienceOptions}
                  value={form.experience}
                  onChange={handleChange}
                  required
                />
                <SelectField
                  label="أسلوب التدريس الحالي"
                  icon={BookOpen}
                  id="teachingMode"
                  options={modeOptions}
                  value={form.teachingMode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="w-full h-px bg-border mb-10" />

            {/* Additional */}
            <div className="mb-10">
              <h3 className="text-xl font-bold font-serif text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">3</span>
                معلومات إضافية
              </h3>
              <div className="flex flex-col gap-6">
                <SelectField
                  label="كيف علمت بأكاديمية دريم؟"
                  icon={Sparkles}
                  id="source"
                  options={sourceOptions}
                  value={form.source}
                  onChange={handleChange}
                />
                <div className="flex flex-col gap-2">
                  <label htmlFor="motivation" className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    ما الذي تأمل تحقيقه من هذا البرنامج؟
                  </label>
                  <textarea
                    id="motivation"
                    placeholder="شاركنا هدفك وما تطمح إليه من الانضمام لأكاديمية دريم..."
                    value={form.motivation}
                    onChange={(e) => handleChange("motivation", e.target.value)}
                    rows={4}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-base resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center font-medium">
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto bg-primary text-primary-foreground px-12 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all transform hover:-translate-y-0.5 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    جارٍ الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    أرسل طلب التسجيل
                  </>
                )}
              </button>
              <p className="text-sm text-muted-foreground text-center">
                بإرسال هذا النموذج، توافق على تواصل فريق أكاديمية دريم معك عبر البريد الإلكتروني أو الهاتف.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

// --- Footer ---

const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-16 border-t-4 border-secondary">
    <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center justify-center text-center">
      <Star className="w-12 h-12 text-secondary mb-4" fill="currentColor" />
      <h2 className="text-3xl font-serif font-bold mb-2 tracking-wide">أكاديمية دريم</h2>
      <p className="text-primary-foreground/60 text-sm mb-6 tracking-widest">لتطوير معلمي القرآن للأجانب</p>
      <div className="w-full max-w-md h-px bg-primary-foreground/20 mb-8" />
      <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
        "خيركم من تعلم القرآن وعلّمه"
        <br />
        نسعى لبناء جيل من المعلمين القادرين على إيصال نور القرآن للعالمين بأفضل الوسائل وأرقى الأساليب.
      </p>
      <div className="w-full max-w-md h-px bg-primary-foreground/20 mb-8" />
      <p className="text-sm text-primary-foreground/60">
        © {new Date().getFullYear()} أكاديمية دريم لتطوير المعلمين. جميع الحقوق محفوظة.
      </p>
    </div>
  </footer>
);

// --- App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Overview />
        <Topics />
        <Register />
      </main>
      <Footer />
    </div>
  );
}
