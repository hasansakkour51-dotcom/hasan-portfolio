
export type ProjectCategory =
  | "product"
  | "landing"
  | "dashboard";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  technologies: string[];
  image: string;
  href?: string;
  featured?: boolean;
  size?: "large" | "medium" | "small";
}

export const projects: Project[] = [
  {
    id: "carehub",
    number: "01",
    title: "CAREHUB",
    subtitle: "Healthcare Platform",
    description:
      "منصة رعاية صحية عصرية مبنية باستخدام Next.js، تتضمن ميزات البحث عن الأطباء، وحجز المواعيد، ولوحات تحكم للمرضى والأطباء، ونظاماً للمصادقة، وإدارة الملفات الشخصية، وصلاحيات الوصول القائمة على الأدوار.",
    category: "product",
    categoryLabel: "INTEGRATED PRODUCT",
    technologies: [
      "Next.js",
      "React",
      "React Query",
      "API",
    ],
    image: "/images/ca.png",
    href: "https://startling-liger-d8c17b.netlify.app/",
    featured: true,
    size: "large",
  },

  {
    id: "Articula",
    number: "02",
    title: "Articula",
    subtitle: "Modern Articles Management & Admin Dashboard System",
    description:
      "نظام إداري متكامل بمستوى مؤسسي، يضم وحدات وظيفية شاملة لإدارة البيانات (CRUD)، ولوحة تحكم عصرية للتحليلات، وبنية برمجية نظيفة وقابلة للتوسع، بالإضافة إلى واجهة مستخدم متجاوبة بالكامل تعتمد على المكونات البرمجية. صُمم النظام ليعكس هيكلية العمل في بيئات الإنتاج الفعلية، وسير العمل الاحترافي، وإدارة شاملة للمحتوى والمستخدمين.",
    category: "product",
    categoryLabel: "IMMERSIVE EXPERIENCE",
    technologies: [
      "Next.js",
      "Three.js",
      "Framer Motion",
      "React",
    ],
    image: "/images/A.png",
    href: "https://stupendous-strudel-b660c1.netlify.app/",
    featured: true,
    size: "large",
  },
  {
    id: "DAR",
    number: "07",
    title: "DAR",
    subtitle: "Landing Experience",
    description:
      "منصة عقارية رقمية متطورة صُممت لتقديم تجربة سلسة لاكتشاف العقارات واستكشاف تفاصيلها بطريقة عصرية وواضحة. تجمع المنصة بين واجهة بصرية فاخرة، تنظيم ذكي للمعلومات، وتجربة تفاعلية تساعد المستخدم على الوصول إلى العقار المناسب بسهولة، مع إبراز الصور والتفاصيل والموقع والمزايا بطريقة تعكس قيمة كل عقار.",
    category: "landing",
    categoryLabel: "LANDING EXPERIENCE",
    technologies: [
      "React",
      "CSS",
    ],
    image: "/images/dar.png",
    href: "https://curious-concha-5484fd.netlify.app/",
    size: "medium",
  },
  {
    id: "NOVA",
    number: "10",
    title: "NOVA",
    subtitle: "FINTECH · WEALTH MANAGEMENT · DASHBOARD",
    description:
      "منصة ذكية لإدارة الثروات والاستثمارات، تمنح المستثمرين رؤية موحدة لمحافظهم المالية والأسواق وأهدافهم، من خلال لوحات بيانات تفاعلية وتحليلات مالية وتجربة استخدام واضحة.",
    category: "dashboard",
    categoryLabel: "DASHBOARD",
    technologies: [
      "React",
      "Framer Motion",
    ],
    image: "/images/nova.png",
    href: "https://dancing-pudding-3b292a.netlify.app/",
    size: "medium",
  },
  {
    id: "careerhub",
    number: "03",
    title: "CAREERHUB",
    subtitle: "Job Discovery Platform",
    description:
      "منصة للبحث عن الوظائف، تتميز بتصميم متجاوب ومبنية باستخدام Next.js وReact. تتضمن المنصة قوائم للوظائف، وأدوات للبحث والتصفية، وملفات تعريف للشركات، وخاصية حفظ الوظائف، بالإضافة إلى نظام للمصادقة مع مسارات محمية. تم نشر المنصة على منصة Netlify.",
    category: "product",
    categoryLabel: "PRODUCT PLATFORM",
    technologies: [
      "Next.js",
      "React",
      "REST API",
      "Authentication",
    ],
    image: "/images/car.png",
    href: "https://careerhub-portfolio.netlify.app/",
    size: "medium",
  },
  {
    id: "NexaAI ",
    number: "08",
    title: "NexaAI",
    subtitle: "— AI Content & Analytics SaaS",
    description:
      "منصة SaaS حديثة مدعومة بالذكاء الاصطناعي، مصممة لمساعدة المستخدمين على إنشاء المحتوى، تحليل البيانات، وتحويل الأفكار إلى نتائج قابلة للتنفيذ. يتميز المشروع بتجربة استخدام عربية RTL، واجهة Dark Glassmorphism متقدمة، Dashboard تفاعلي، تجربة AI محاكاة، وبنية تسعير ديناميكية.",
    category: "landing",
    categoryLabel: "Landing Experience",
    technologies: [
      "HTML",
      "CSS",
      "Js",
    ],
    image: "/images/nexa.png",
    href: "https://darling-lamington-324dca.netlify.app/",
    size: "medium",
  },
  {
    id: "TamStore",
    number: "04",
    title: "TamStore",
    subtitle: "e-commerce web application",
    description:
      "TamStore هو تطبيق ويب حديث للتجارة الإلكترونية مبني باستخدام React. يدمج خدمات API، وهندسة نظيفة، وإمكانية إعادة استخدام المكونات، وإدارة الحالة العامة باستخدام Zustand، ويوفر تجربة مستخدم سلسة مع رسوم متحركة Framer Motion. يتضمن التطبيق المصادقة، والمسارات المحمية، وإدارة قوائم الأمنيات، ووظائف CRUD كاملة في صفحة الملف الشخصي.",
    category: "product",
    categoryLabel: "PRODUCT PLATFORM",
    technologies: [
      "React",
      "Next.js",
    ],
    image: "/images/tam.png",
    href: "https://prismatic-puffpuff-2293fe.netlify.app/",
    size: "small",
  },

  {
    id: "Medical Dashboard",
    number: "05",
    title: "Medical Dashboard",
    subtitle: "Dashboard",
    description:
      "لوحة تحكم عصرية ومتجاوبة بالكامل، تم بناؤها باستخدام **React** و**Vite** و**React Router**. تتميز بواجهة مستخدم أنيقة، وتصميمات ملائمة للهواتف المحمولة، وآلية لعرض البيانات بشكل ديناميكي. يجسد هذا المشروع هيكلية احترافية للوحة تحكم إدارية، تتضمن صفحات مخصصة لـ **المستخدمين**، و**المقالات**، و**الإعدادات**، وغيرها.",
    category: "dashboard",
    categoryLabel: "DASHBOARD",
    technologies: [
      "React",
      "API",
    ],
    image: "/images/me.png",
    href: "https://storied-cheesecake-f31b1f.netlify.app/",
    size: "medium",
  },

  {
    id: "Personal Portfolio — Previous Version",
    number: "11",
    title: "Personal Portfolio — Previous Version",
    subtitle: "Personal Portfolio — Previous Version",
    description:
      "نسخة سابقة من معرض أعمالي الشخصي، صُممت لعرض مشاريعي في مجال التطوير من خلال تجربة منظمة، متجاوبة، وتفاعلية. يركز المشروع على المحتوى المنظم، وواجهة المستخدم العصرية، والتخطيطات المتجاوبة، والتفاعلات السلسة؛ ويعكس مرحلة مبكرة من نهجي في التصميم والتطوير، كما يمثل الركيزة التي مهدت الطريق لتطوير معرض أعمالي الحالي بمستوى أكثر نضجًا وتطورًا.",
    category: "landing",
    categoryLabel: "LANDING EXPERIENCE",
    technologies: [
      "React",
      "API",
    ],
    image: "/images/pooooooo.png",
    href: "https://myportfolio.hasansaqour.workers.dev/",
    size: "medium",
  },
  
  
  {
    id: "FutureTech",
    number: "09",
    title: "FutureTech",
    subtitle: "FutureTech – Modern Two-Page Responsive Website",
    description:
      "موقع إلكتروني عصري مكوّن من صفحتين، يتميز بتصميم متجاوب وموجه نحو المستقبل لعلامة تجارية في قطاع التكنولوجيا؛ حيث يجمع بين العناصر البصرية الجريئة، والتفاعلات السلسة، وتجربة مستخدم متقنة عبر مختلف الشاشات.",
    category: "landing",
    categoryLabel: "Landing Experience",
    technologies: [
      "Next.js",
      "React",
    ],
    image: "/images/FutueTech.png",
    href: "https://precious-dieffenbachia-74b7c9.netlify.app/",
    size: "medium",
  },
  {
    id: "HasanLandingPage",
    number: "06",
    title: "HasanLandingPage",
    subtitle: "Digital Product",
    description:
      "يُعدّ قالب Hasan’s Landing Page نموذجاً عصرياً لمواقع الويب، يتميز بتصميمٍ نظيفٍ ومتجاوبٍ مع مختلف الشاشات، ويضم عناصر بصرية جذابة ورسوماً متحركة ديناميكية في واجهته الرئيسية، مما يرتقي بتجربة المستخدم ككل.",
    category: "landing",
    categoryLabel: "LANDING EXPERIENCE",
    technologies: [
      "HTML",
      "CSS",
    ],
    image: "/images/HasanLandingPage.png",
    href: "https://fragrant-glade-7697.hasansaqour.workers.dev/",
    size: "small",
  },

  
  {
    id: "Viatours",
    number: "06",
    title: "Viatours",
    subtitle: "Viatours is a complete travel website interface developed as part of my practical frontend training.",
    description:
      "مشروع Viatours هو واجهة موقع سفر وسياحة متكاملة تم تطويرها ضمن التدريب العملي على تطوير الواجهات الأمامية. يهدف المشروع إلى تقديم تصميم عصري، نظيف وسهل الاستخدام، مع تطبيق تقنيات وممارسات Frontend واقعية ومعايير تطوير احترافية.",
    category: "landing",
    categoryLabel: "LANDING EXPERIENCE",
    technologies: [
      "HTML",
      "CSS",
    ],
    image: "/images/Viatours.png",
    href: "https://bejewelled-puppy-3249f6.netlify.app/",
    size: "small",
  },


 

 
  {
    id: "IPDC",
    number: "12",
    title: "IPDC",
    subtitle: "IPDC is a responsive corporate landing page developed during my training period.",
    description:
      "**IPDC** هي صفحة هبوط مؤسسية متجاوبة تم تطويرها خلال فترة التدريب، مع التركيز على تصميم احترافي، وتنظيم واضح للمحتوى، وتجربة مستخدم سلسة ومتناسقة على مختلف أحجام الشاشات.",
    category: "landing",
    categoryLabel: "WEB EXPERIENCE",
    technologies: [
      "HTML",
      "CSS",
    ],
    image: "/images/IPDC.png",
    href: "https://delightful-marshmallow-600c6a.netlify.app/",
    size: "small",
  },
  {
    id: "Dwello",
    number: "13",
    title: "Dwello",
    subtitle: "Dwello is a responsive real estate landing page developed during my training period.",
    description:
      "**Dwello** هي صفحة هبوط عقارية متجاوبة تم تطويرها خلال فترة التدريب، مع التركيز على تصميم عصري، وعرض العقارات بطريقة واضحة وجذابة، وتوفير تجربة مستخدم سلسة على مختلف أحجام الشاشات.",
    category: "landing",
    categoryLabel: "WEB EXPERIENCE",
    technologies: [
      "HTML",
      "CSS",
    ],
    image: "/images/Dwello.png",
    href: "https://lucky-semifreddo-294bc1.netlify.app/",
    size: "small",
  },
];
