// Site Content & Data Store for DevAura Tech
// This file serves as the single source of truth for dynamic projects, live URLs, and editable company data.

export interface VisualProjectItem {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  category: "all" | "ai" | "web" | "systems";
  categoryLabel: {
    en: string;
    ar: string;
  };
  image: string;
  tags: string[];
  description: {
    en: string;
    ar: string;
  };
}

export interface LiveDeploymentItem {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  clientType: {
    en: string;
    ar: string;
  };
  category: "erp" | "portal" | "ai" | "commerce";
  categoryLabel: {
    en: string;
    ar: string;
  };
  market: {
    en: string;
    ar: string;
    flag: string;
  };
  url: string;
  displayUrl: string;
  image: string;
  description: {
    en: string;
    ar: string;
  };
  features: {
    en: string[];
    ar: string[];
  };
  tags: string[];
  gradient: string;
  accentColor: string;
}

export interface CompanySettings {
  phone: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  locations: {
    ar: string;
    en: string;
  };
  stats: {
    projectsShipped: string;
    clientSatisfaction: string;
    supportResponseTime: string;
  };
  tickerText: {
    ar: string;
    en: string;
  };
}

export const initialCompanySettings: CompanySettings = {
  phone: "+201062437507",
  whatsappNumber: "201062437507",
  whatsappMessage: "مرحباً ديف أورا، أرغب في استشارة برمجية بخصوص مشروعي",
  email: "mohamedkhaled74222310@gmail.com",
  instagramUrl: "https://www.instagram.com/devaura_tech/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61594002371543",
  locations: {
    ar: "القاهرة، مصر · دعم الخليج والسعودية عن بُعد",
    en: "Cairo, Egypt · Gulf & KSA Remote Support",
  },
  stats: {
    projectsShipped: "+50",
    clientSatisfaction: "+95%",
    supportResponseTime: "< ساعتين",
  },
  tickerText: {
    ar: "برمجيات مخصصة لمشاكل عمل حقيقية · ويب · موبايل · ذكاء اصطناعي · ERP",
    en: "Custom Software Built for Real Business Problems · Web · Mobile · AI · ERP",
  },
};

export const initialPortfolioProjects: VisualProjectItem[] = [
  {
    id: "acceda",
    title: {
      en: "ACCEDA - AI Emotion Analysis",
      ar: "نظام ACCEDA - تحليل مشاعر الأطفال بالذكاء الاصطناعي",
    },
    subtitle: {
      en: "AI Computer Vision & Drawing Emotion Classifier",
      ar: "نظام ويب ذكي يصنّف مشاعر الأطفال عبر تحليل الرسومات",
    },
    category: "ai",
    categoryLabel: {
      en: "AI & Machine Learning",
      ar: "ذكاء اصطناعي",
    },
    image: "/projects-files/acceda-ai.webp",
    tags: ["Python", "FastAPI", "React", "PyTorch", "Computer Vision"],
    description: {
      en: "An innovative AI-powered web platform that analyzes children's drawings to classify emotional indicators for early psychological and emotional support.",
      ar: "منصة ويب متطورة مدعومة بالذكاء الاصطناعي لتحليل رسومات الأطفال بدقة وتصنيف المؤشرات العاطفية لتقديم الدعم النفسي المبكر.",
    },
  },
  {
    id: "gradehub",
    title: {
      en: "Saudi GradeHub Platform",
      ar: "منصة مشاريع التخرج السعودية - Saudi GradeHub",
    },
    subtitle: {
      en: "University Innovation & Projects Hub",
      ar: "المنصة الوطنية لربط مشاريع التخرج بالشركات والمبتكرين",
    },
    category: "web",
    categoryLabel: {
      en: "Web & Portals",
      ar: "تطبيقات الويب",
    },
    image: "/projects-files/gradehub-saudi.webp",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    description: {
      en: "A comprehensive digital ecosystem connecting Saudi university students, innovative graduation projects, and enterprise sponsors across 25+ universities.",
      ar: "منظومة رقمية متكاملة لتوثيق واستعراض مشاريع التخرج في الجامعات السعودية وربط الطلاب المبتكرين مع الشركات والمستثمرين.",
    },
  },
  {
    id: "legal-erp",
    title: {
      en: "Smart Law Firm ERP & Case Management",
      ar: "مكتب المحاماة الذكي - نظام إدارة القضايا والمستندات",
    },
    subtitle: {
      en: "Enterprise Legal ERP & Document Search",
      ar: "نظام إداري سحابي متكامل للمحاماة والبحث الذكي في العقود",
    },
    category: "systems",
    categoryLabel: {
      en: "Custom Business ERP",
      ar: "أنظمة أعمال و ERP",
    },
    image: "/projects-files/legal-erp.webp",
    tags: ["React", "Express.js", "MySQL", "Full-Text Search", "Docx OCR"],
    description: {
      en: "A robust law firm management system featuring category classification, deep full-text search inside legal Word documents, client billing, and court case tracking.",
      ar: "نظام إدارة قانوني متطور يشمل تصنيف القضايا، البحث الذكي العميق داخل نصوص ومستندات Word، إدارة الموكلين ومتابعة الجلسات.",
    },
  },
  {
    id: "deepeye",
    title: {
      en: "DeepEye - AI Deepfake Detection",
      ar: "منصة DeepEye - كشف التزييف العميق والمحتوى الاصطناعي",
    },
    subtitle: {
      en: "Synthetic Media & Video Verification Platform",
      ar: "منصة أمنية ذكية للتحقق من مصداقية الصور والفيديوهات",
    },
    category: "ai",
    categoryLabel: {
      en: "AI & Security",
      ar: "ذكاء اصطناعي وأمان",
    },
    image: "/projects-files/deepeye-security.webp",
    tags: ["Deep Learning", "TensorFlow", "FastAPI", "React", "Cybersecurity"],
    description: {
      en: "State-of-the-art security platform detecting AI-generated synthetic media, deepfakes, and facial manipulation with visual risk assessments and heatmaps.",
      ar: "نظام أمني متقدم لكشف الصور ومقاطع الفيديو المولدة بالذكاء الاصطناعي والتزييف العميق مع تقارير دقيقة ومستويات الخطورة.",
    },
  },
  {
    id: "athar",
    title: {
      en: "Athar Digital Solutions Platform",
      ar: "منصة أثر - حلول رقمية متكاملة للعلامات التجارية",
    },
    subtitle: {
      en: "Brand Growth & Digital Transformation Portal",
      ar: "منصة تسويق رقمي وحلول تفاعلية للشركات والمؤسسات",
    },
    category: "web",
    categoryLabel: {
      en: "Web & Digital Platforms",
      ar: "تطبيقات الويب",
    },
    image: "/projects-files/athar-digital.webp",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "UI/UX Design"],
    description: {
      en: "A sleek, conversion-focused corporate platform built for Athar to showcase digital branding, growth strategies, and enterprise client portfolio.",
      ar: "منصة رقمية فائقة الأناقة والسرعة تم تطويرها لشركة أثر لتقديم الخدمات الرقمية واستعراض المشاريع وحلول النمو التجاري.",
    },
  },
  {
    id: "redsea",
    title: {
      en: "Red Sea Contracting & Road Paving Platform",
      ar: "شركة البحر الأحمر للمقاولات العامة ورصف الطرق",
    },
    subtitle: {
      en: "Infrastructure & Heavy Contracting Portal",
      ar: "بوابة رقمية شاملة لإدارة العمليات ومشاريع الطرق والبنية التحتية",
    },
    category: "systems",
    categoryLabel: {
      en: "Enterprise Portal",
      ar: "بوابات مؤسسية",
    },
    image: "/projects-files/redsea-contracting.webp",
    tags: ["React", "Tailwind CSS", "CMS Integration", "Multilingual"],
    description: {
      en: "A high-performance corporate portal representing 20+ years of infrastructure leadership, showcasing asphalt paving, waterproofing, and mega road operations.",
      ar: "بوابة مؤسسية متكاملة لشركة المقاولات العامة ورصف الطرق والبنية التحتية، تدعم اللغتين وتستعرض المشاريع الكبرى وسابقة الأعمال.",
    },
  },
  {
    id: "hz-construction",
    title: {
      en: "HZ Construction - General Contracting Portal",
      ar: "شركة حسين غازى الزاير للمقاولات العامة - HZ CONSTRUCTION",
    },
    subtitle: {
      en: "Building with Precision, Designing for the Future",
      ar: "نبني بإتقان، ونصمم للمستقبل - حلول المقاولات والبنية التحتية",
    },
    category: "systems",
    categoryLabel: {
      en: "Infrastructure & Portals",
      ar: "مقاولات وبوابات مؤسسية",
    },
    image: "/projects-files/hz.png",
    tags: ["React", "Corporate Portal", "KSA Contracting", "Tailwind CSS", "Architecture"],
    description: {
      en: "Integrated engineering solutions across general contracting, full architectural & structural designs, infrastructure works, and operation & maintenance; from initial concept to turnkey handover.",
      ar: "حلول هندسية متكاملة في المقاولات العامة، التصاميم الكاملة، أعمال البنية التحتية، اعمال التشغيل والصيانة؛ من الفكرة الأولى وحتى التسليم النهائي.",
    },
  },
  {
    id: "titantrade-pos",
    title: {
      en: "Titan Trade - Commercial Supply, Inventory & POS ERP",
      ar: "تيتان تريد - نظام إدارة العمليات والتوريدات ونقاط البيع و ERP",
    },
    subtitle: {
      en: "Commercial Trading, Multi-Warehouse Inventory & Real-time POS",
      ar: "منظومة إدارة المخازن المتعددة، التوريدات، وحركة المبيعات اللحظية",
    },
    category: "systems",
    categoryLabel: {
      en: "Commercial & Trading ERP",
      ar: "أنظمة تجارة وتوريدات و ERP",
    },
    image: "/projects-files/titan.png",
    tags: ["React", "Node.js", "PostgreSQL", "Inventory Automation", "POS System", "Custom ERP"],
    description: {
      en: "A tailored commercial enterprise & trade management ERP system featuring multi-warehouse inventory control, automated quotation pipelines, barcode POS checkout, and real-time sales & ledger reporting.",
      ar: "نظام إداري سحابي متكامل ومخصص لشركات التجارة والتوريدات ونقاط البيع، يتيح جرد المخازن المتعددة، إصدار عروض الأسعار والفواتير، ومتابعة المبيعات والتحصيلات لحظياً بدون أخطاء.",
    },
  },
  {
    id: "attendance",
    title: {
      en: "Attendance - Noura Move Club Staff Attendance",
      ar: "نظام Attendance - إدارة حضور وانصراف موظفات نادي نورة موڤ",
    },
    subtitle: {
      en: "Staff Shifts, Biometric Logging & Payroll Attendance",
      ar: "منظومة تسجيل الحضور والانصراف، الورديات، وتتبع ساعات العمل",
    },
    category: "systems",
    categoryLabel: {
      en: "HR & Attendance ERP",
      ar: "أنظمة الموارد البشرية والحضور",
    },
    image: "/projects-files/attendance.png",
    tags: ["React", "TypeScript", "Shift Scheduling", "HR ERP", "PostgreSQL"],
    description: {
      en: "A dedicated cloud management system built for Noura Move Club to track staff daily attendance, shift rotations, break times, overtime hours, and export automated payroll telemetry.",
      ar: "نظام إداري سحابي متكامل مخصص لنادي نورة موڤ لرصد وتسجيل حضور وانصراف الموظفات، إدارة الورديات والشفتات، حساب ساعات العمل الإضافي، وتصدير مسيرات الرواتب بدقة.",
    },
  },
  {
    id: "var-simulation",
    title: {
      en: "3D Sports Simulation & Sensor Telemetry",
      ar: "نظام المحاكاة الرياضية ثلاثية الأبعاد والمستشعرات - VAR 3D",
    },
    subtitle: {
      en: "Real-Time 3D Ball & Player Telemetry System",
      ar: "نظام محاكاة ثلاثي الأبعاد ورصد قواعد الملاعب والمستشعرات الذكية",
    },
    category: "ai",
    categoryLabel: {
      en: "3D & Telemetry",
      ar: "محاكاة ثلاثية الأبعاد",
    },
    image: "/projects-files/var-simulation.webp",
    tags: ["Three.js", "WebGL", "Real-Time Telemetry", "Simulation", "AI"],
    description: {
      en: "An interactive 3D physics and telemetry visualization system for sports decisions, measuring ball positioning, sensor distance, and rule violations.",
      ar: "نظام محاكاة فيزيائي ثلاثي الأبعاد بالـ WebGL لتتبع حركة الكرة واللاعبين وتحليل قرارات التحكيم ومستشعرات المسافة بدقة لحظية.",
    },
  },
  {
    id: "field-monitoring",
    title: {
      en: "Field Safety & Intelligent Inspection Dashboard",
      ar: "المراقبة الميدانية - نظام الرصد والتحليل الذكي للسلامة",
    },
    subtitle: {
      en: "Safety Monitoring & Real-time Inspection Analytics",
      ar: "لوحة تحكم ورصد ذكية لمخالفات السلامة وتصنيفات المحطات",
    },
    category: "systems",
    categoryLabel: {
      en: "Analytics Dashboard",
      ar: "لوحات تحكم وتحليل بيانات",
    },
    image: "/projects-files/field-safety.webp",
    tags: ["Chart.js", "React", "Data Analytics", "IoT Telemetry"],
    description: {
      en: "A comprehensive analytics and field inspection dashboard displaying real-time safety risk levels, violation charts, and station audits.",
      ar: "لوحة تحكم تفاعلية لرصد المخالفات الميدانية، تحليل مستويات الخطورة، وتصنيف سلامة المنشآت والمحطات بتقارير ورسوم بيانية فورية.",
    },
  },
  {
    id: "istilham",
    title: {
      en: "Istilham Career Guidance Platform",
      ar: "منصة استلهام - الإرشاد المهني والمحاكاة التفاعلية",
    },
    subtitle: {
      en: "Interactive Skill Evaluation & Career Orientation",
      ar: "منصة متطورة لتوجيه الطلاب والتقييم المهني بالمحاكاة",
    },
    category: "web",
    categoryLabel: {
      en: "Interactive Web Portal",
      ar: "منصات ويب تفاعلية",
    },
    image: "/projects-files/istilham-guidance.webp",
    tags: ["React", "Tailwind CSS", "Interactive Quizzes", "Node.js"],
    description: {
      en: "A dedicated career orientation platform that evaluates student preferences through real-world simulation scenarios rather than traditional questionnaires.",
      ar: "منصة توجيه مهني تفاعلية تعتمد على محاكاة بيئات العمل الحقيقية لمساعدة الطلاب في اختيار التخصصات الجامعية والمسارات المهنية.",
    },
  },
];

export const initialLiveProductionProjects: LiveDeploymentItem[] = [
  {
    id: "redsea-contracting",
    title: {
      en: "Red Sea General Contracting & Heavy Road Paving",
      ar: "شركة البحر الأحمر للمقاولات العامة ورصف الطرق",
    },
    clientType: {
      en: "Infrastructure & Heavy Contracting Enterprise",
      ar: "شركة مقاولات وبنية تحتية كبرى",
    },
    category: "portal",
    categoryLabel: {
      en: "Corporate Web Portal",
      ar: "بوابات مؤسسية",
    },
    market: {
      en: "Egypt & Mega Projects",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://www.redsearoadseg.com/",
    displayUrl: "redsearoadseg.com",
    image: "/projects-files/redsea-contracting.webp",
    description: {
      en: "A comprehensive digital infrastructure portal showcasing 20+ years of national road operations, asphalt paving, waterproofing technologies, fleet machinery, and mega project case studies.",
      ar: "بوابة رقمية متكاملة لشركة المقاولات العامة ورصف الطرق والبنية التحتية، تستعرض المشروعات القومية، أسطول المعدات، حلول العزل والأسفلت، وسابقة أعمال تفوق 20 عاماً.",
    },
    features: {
      en: ["Multilingual Architecture", "CMS Project Directory", "Heavy Machinery Showcase", "Ultra-fast Loading"],
      ar: ["دعم كامل للغتين العربية والإنجليزية", "دليل مشاريع تفاعلي", "استعراض المعدات والأسطول", "أداء فائق وسرعة تحميل"],
    },
    tags: ["React", "Corporate Portal", "Multilingual", "SEO Optimized", "CMS Architecture"],
    gradient: "from-blue-600/20 via-cyan-500/10 to-transparent",
    accentColor: "text-cyan-400",
  },
  {
    id: "hz-construction",
    title: {
      en: "HZ Construction — Hussein Ghazi Al-Zayer General Contracting",
      ar: "شركة حسين غازى الزاير للمقاولات العامة (HZ CONSTRUCTION)",
    },
    clientType: {
      en: "General Contracting & Infrastructure Enterprise (KSA)",
      ar: "شركة مقاولات عامة وتصاميم وبنية تحتية بالسعودية",
    },
    category: "portal",
    categoryLabel: {
      en: "Corporate Web Portal",
      ar: "بوابات مؤسسية",
    },
    market: {
      en: "Saudi Arabia (KSA)",
      ar: "المملكة العربية السعودية",
      flag: "🇸🇦",
    },
    url: "https://www.hz-ksa.com/",
    displayUrl: "hz-ksa.com",
    image: "/projects-files/hz.png",
    description: {
      en: "Integrated engineering solutions across general contracting, full architectural & structural designs, infrastructure works, and operation & maintenance; from initial concept to turnkey handover.",
      ar: "حلول هندسية متكاملة في المقاولات العامة، التصاميم الكاملة، أعمال البنية التحتية، اعمال التشغيل والصيانة؛ من الفكرة الأولى وحتى التسليم النهائي.",
    },
    features: {
      en: [
        "Integrated General Contracting",
        "Full Architectural & Structural Design",
        "Infrastructure, Operation & Maintenance",
        "Mega Projects Portfolio Showcase",
      ],
      ar: [
        "حلول المقاولات العامة المتكاملة",
        "تصاميم معمارية وإنشائية شاملة",
        "أعمال البنية التحتية والتشغيل والصيانة",
        "معرض المشاريع وسابقة الأعمال الكبرى",
      ],
    },
    tags: ["Saudi Arabia", "KSA Contracting", "General Contracting", "Infrastructure", "Modern Portal", "Live Production"],
    gradient: "from-amber-600/20 via-yellow-500/10 to-transparent",
    accentColor: "text-amber-400",
  },
  {
    id: "titantrade-erp",
    title: {
      en: "Titan Trade - Enterprise Supply & Operations ERP",
      ar: "تيتان تريد - نظام إدارة العمليات والتوريدات و ERP",
    },
    clientType: {
      en: "Commercial Trading & Supplies Firm",
      ar: "شركة توريدات وتجارة عامة",
    },
    category: "erp",
    categoryLabel: {
      en: "Custom Business ERP",
      ar: "أنظمة أعمال و ERP",
    },
    market: {
      en: "Commercial Sector",
      ar: "قطاع التجارة والتوريدات",
      flag: "💼",
    },
    url: "https://system.titantrade-eg.com/",
    displayUrl: "system.titantrade-eg.com",
    image: "/projects-files/titan.png",
    description: {
      en: "Full-scale custom ERP system orchestrating supplier logistics, multi-warehouse inventory, commercial invoicing, quotation pipelines, and granular operational permissions.",
      ar: "نظام إداري سحابي متكامل وشامل لإدارة سلاسل التوريد، حركة المخازن المتعددة، إصدار عروض الأسعار والفواتير، ومتابعة التحصيلات وحسابات الموردين والعملاء لحظياً.",
    },
    features: {
      en: ["Multi-Warehouse Control", "Automated Quotations", "Financial Flow Ledger", "Role-Based Access"],
      ar: ["إدارة المخازن المتعددة", "توليد عروض الأسعار آلياً", "شجرة حسابات وتدفق مالي", "صلاحيات مستخدمين دقيقة"],
    },
    tags: ["Custom ERP", "Inventory Management", "Financial System", "Role Permissions", "Cloud Database"],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentColor: "text-amber-400",
  },
  {
    id: "esw-engineering",
    title: {
      en: "ESW Integrated Industrial & Engineering Solutions",
      ar: "شركة الحلول الهندسية والصناعية المتكاملة - ESW",
    },
    clientType: {
      en: "Electromechanical & Industrial Solutions",
      ar: "حلول كهروميكانيكية وصناعية",
    },
    category: "portal",
    categoryLabel: {
      en: "Engineering Portal",
      ar: "منصات هندسية",
    },
    market: {
      en: "Industrial Sector",
      ar: "القطاع الصناعي والهندسي",
      flag: "⚙️",
    },
    url: "https://esw-co.com/",
    displayUrl: "esw-co.com",
    image: "/projects-files/esw.png",
    description: {
      en: "High-performance digital presence representing advanced electromechanical engineering, industrial plants automation, and technical consultancy services with interactive inquiry funnels.",
      ar: "منصة رقمية حديثة تستعرض مجالات الهندسة الكهروميكانيكية، أتمتة المصانع وخطوط الإنتاج، والمشاريع الصناعية الكبرى مع واجهة سريعة ومرتبة لتوليد الاستشارات.",
    },
    features: {
      en: ["Engineering Services Matrix", "Project Portfolio", "Client RFP Portal", "Modern Responsive UI"],
      ar: ["مصفوفة الخدمات الهندسية", "سابقة الأعمال الصناعية", "نظام طلب عروض الأسعار", "تصميم متجاوب وسريع"],
    },
    tags: ["Engineering Portal", "High Performance", "Tailwind CSS", "SEO Architecture", "Responsive"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    accentColor: "text-emerald-400",
  },
  {
    id: "athar-digital",
    title: {
      en: "Athar Digital Solutions & Brand Growth Agency",
      ar: "منصة أثر - حلول نمو العلامات التجارية والتسويق الرقمي",
    },
    clientType: {
      en: "Creative Agency & Growth Portal",
      ar: "وكالة تسويق رقمي وهوية بصرية",
    },
    category: "portal",
    categoryLabel: {
      en: "Creative Agency Portal",
      ar: "منصات إبداعية وتسويقية",
    },
    market: {
      en: "Regional GCC & MENA",
      ar: "الشرق الأوسط والخليج",
      flag: "✨",
    },
    url: "https://athar-cfy.pages.dev/",
    displayUrl: "athar-cfy.pages.dev",
    image: "/projects-files/athar-digital.webp",
    description: {
      en: "An ultra-sleek, interactive digital agency experience showcasing high-impact marketing campaigns, brand identity frameworks, visual design portfolios, and client growth results.",
      ar: "منصة رقمية فائقة الجمال والأناقة لوكالة أثر، مخصصة لعرض الحملات الإعلانية، تصميم الهويات البصرية، استراتيجيات النمو الرقمي، واستعراض نتائج شركاء النجاح.",
    },
    features: {
      en: ["Fluid Micro-Interactions", "Case Studies Layout", "Interactive Client Form", "Dark Theme Aesthetics"],
      ar: ["تفاعلات وأنيميشن سلسة", "عرض دراسات الحالة", "نموذج تواصل تفاعلي", "تصميم داكن عصري وجذاب"],
    },
    tags: ["Modern UI/UX", "Framer Motion", "Agency Showcase", "Tailwind CSS", "Fluid Animations"],
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent",
    accentColor: "text-purple-400",
  },
  {
    id: "alnowkhaza-uae",
    title: {
      en: "Al-Nowkhaza UAE Agents & Distribution Ecosystem",
      ar: "بوابة وكلاء وموزعي النوخذة - الإمارات العربية المتحدة",
    },
    clientType: {
      en: "UAE Commercial Agency Network",
      ar: "شبكة تجارية ووكلاء توزيع معتمدين",
    },
    category: "erp",
    categoryLabel: {
      en: "B2B Agent Portal & Auth",
      ar: "بوابات وكلاء و B2B",
    },
    market: {
      en: "United Arab Emirates",
      ar: "دولة الإمارات العربية المتحدة",
      flag: "🇦🇪",
    },
    url: "https://al-nowkhaza-uae-agents.vercel.app/auth",
    displayUrl: "al-nowkhaza-uae-agents.vercel.app",
    image: "/projects-files/alnowkhza.png",
    description: {
      en: "A secured B2B distribution ecosystem built for UAE agent authentication, wholesale quota tracking, territory management, and direct order fulfillment pipelines.",
      ar: "منظومة سحابية مغلقة ومحمية لإدارة شبكة وكلاء وموزعي النوخذة بدولة الإمارات، تتيح تسجيل الدخول الآمن، متابعة الحصص التجارية، وإدارة الطلبيات لحظياً.",
    },
    features: {
      en: ["Secure JWT Auth", "Agent Quota Dashboard", "Territory Tracking", "Real-time Order Status"],
      ar: ["تسجيل دخول ومصادقة مشددة", "لوحة حصص ومبيعات الوكيل", "توزيع النطاقات الجغرافية", "تتبع لحظي للطلبات"],
    },
    tags: ["B2B Portal", "Secure Authentication", "Agent Management", "UAE Distribution", "React"],
    gradient: "from-emerald-600/20 via-emerald-400/10 to-transparent",
    accentColor: "text-emerald-400",
  },
  {
    id: "safe-arabic-secrets",
    title: {
      en: "CryptoGuard - Secure Arabic Encryption & Cyber Vault",
      ar: "CryptoGuard - منصة التشفير وأمن الرسائل والبيانات",
    },
    clientType: {
      en: "Cybersecurity & Data Privacy Tool",
      ar: "أداة أمان سيبراني وتشفير بيانات",
    },
    category: "ai",
    categoryLabel: {
      en: "Cybersecurity & Encryption",
      ar: "أمان سيبراني وأدوات ذكية",
    },
    market: {
      en: "Privacy & Cyber Protection",
      ar: "أمن المعلومات والخصوصية",
      flag: "🔒",
    },
    url: "https://safe-arabic-secrets.vercel.app/",
    displayUrl: "safe-arabic-secrets.vercel.app",
    image: "/projects-files/safe-arabic-secrete.png",
    description: {
      en: "A robust client-side cryptographic platform engineered to encrypt, decrypt, and securely transmit sensitive Arabic text and confidential payloads with high entropy keys.",
      ar: "منصة أمنية متطورة لتشفير وفك تشفير الرسائل والبيانات الحساسة باللغة العربية مع خوارزميات أمان مشددة لحماية الخصوصية ومشاركة المعلومات بسرية تامة.",
    },
    features: {
      en: ["Client-Side Cipher", "Zero Knowledge Storage", "Localized Arabic Keys", "Instant Verification"],
      ar: ["تشفير كامل في المتصفح", "عدم حفظ البيانات على السيرفر", "دعم كامل للنصوص العربية", "تحقق أمني فوري"],
    },
    tags: ["Cybersecurity", "Client-Side Cryptography", "Privacy Tools", "Zero-Knowledge", "React"],
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    accentColor: "text-rose-400",
  },
  {
    id: "report-builder",
    title: {
      en: "Dynamic Analytics & Executive Report Builder",
      ar: "Dynamic Report Builder - صانع ومحلل التقارير المتقدم",
    },
    clientType: {
      en: "Data Analytics & Enterprise SaaS",
      ar: "نظام SaaS لتحليل البيانات واستخراج التقارير",
    },
    category: "ai",
    categoryLabel: {
      en: "Analytics SaaS",
      ar: "أنظمة SaaS وتحليل بيانات",
    },
    market: {
      en: "Business Intelligence",
      ar: "ذكاء الأعمال والإحصاء",
      flag: "📊",
    },
    url: "https://report-builder-three.vercel.app/",
    displayUrl: "report-builder-three.vercel.app",
    image: "/projects-files/report.png",
    description: {
      en: "An intuitive SaaS dashboard empowering enterprises to aggregate telemetry, build dynamic multi-chart analytics reports, apply granular filters, and export PDF/Excel dossiers.",
      ar: "منصة تفاعلية متقدمة تتيح للمؤسسات تصميم واستخراج تقارير الأعمال الذكية، الرسوم البيانية الإحصائية، وتحويل البيانات المعقدة إلى داشبوردات تنفيذية بضغطة زر.",
    },
    features: {
      en: ["Dynamic Chart Configurator", "Multi-source Aggregation", "PDF/Excel Export", "Real-time Metrics"],
      ar: ["محرر ومصمم رسوم بيانية", "تجميع البيانات من مصادر متعددة", "تصدير فوري PDF/Excel", "مؤشرات أداء لحظية"],
    },
    tags: ["Analytics SaaS", "Interactive Charts", "Data Visualizer", "Report Generator", "Tailwind CSS"],
    gradient: "from-sky-500/20 via-indigo-500/10 to-transparent",
    accentColor: "text-sky-400",
  },
  {
    id: "smart-communication",
    title: {
      en: "Smart Enterprise Communication & Real-time Hub",
      ar: "منظومة التواصل الذكي والرسائل المؤسسية اللحظية",
    },
    clientType: {
      en: "Enterprise Real-time Telemetry & Messaging",
      ar: "نظام اتصالات وتواصل مؤسسي فوري",
    },
    category: "ai",
    categoryLabel: {
      en: "Real-time Communication",
      ar: "أنظمة تواصل لحظي و WebSockets",
    },
    market: {
      en: "Enterprise Operations",
      ar: "العمليات والتواصل السريع",
      flag: "💬",
    },
    url: "https://smart-communication-git-c2709f-mohamedkhaleds-projects-1b0eba16.vercel.app/",
    displayUrl: "smart-communication.vercel.app",
    image: "/projects-files/tawaswol.png",
    description: {
      en: "A high-concurrency communications suite built on WebSockets, featuring bidirectional message delivery, presence telemetry, channel management, and instant notifications.",
      ar: "نظام ذكي للمراسلات الفورية وإدارة المحادثات المؤسسية، مدعوم بتقنيات الـ WebSockets والتحليل اللحظي لحالات الاتصال والتفاعل بين فرق العمل والعملاء.",
    },
    features: {
      en: ["WebSocket Concurrency", "Live Presence Telemetry", "Instant Notifications", "Clean Audit Logs"],
      ar: ["اتصال لحظي بـ WebSockets", "تتبع حالة التواجد والنشاط", "إشعارات فورية مباشرة", "سجلات تواصل منظمة"],
    },
    tags: ["WebSockets", "Real-Time Telemetry", "Instant Messaging", "Cloud Infrastructure", "React"],
    gradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
    accentColor: "text-teal-400",
  },
  {
    id: "attendance-academic",
    title: {
      en: "Attendance - Noura Move Club Staff Shifts & Attendance System",
      ar: "Attendance - نظام حضور وانصراف موظفات نادي نورة موڤ",
    },
    clientType: {
      en: "Sports & Wellness Club (Noura Move)",
      ar: "نادي رياضي ولياقة بدنية (نورة موڤ)",
    },
    category: "erp",
    categoryLabel: {
      en: "HR & Attendance ERP",
      ar: "أنظمة الموارد البشرية والحضور",
    },
    market: {
      en: "Enterprise & Fitness Sector",
      ar: "قطاع الأندية والشركات",
      flag: "🏋️‍♀️",
    },
    url: "https://attendance-umber-beta.vercel.app/",
    displayUrl: "attendance-umber-beta.vercel.app",
    image: "/projects-files/attendance.png",
    description: {
      en: "A customized staff attendance & shift orchestration system for Noura Move Club, featuring real-time punch logs, automated late & absence calculations, branch shifts, and payroll reporting.",
      ar: "نظام مخصص لإدارة حضور وانصراف الموظفات وجداول الورديات لنادي نورة موڤ، يتيح تسجيل الحضور اللحظي، حساب التأخيرات والغياب آلياً، وإصدار تقارير مسيرات الرواتب بدقة فائقة.",
    },
    features: {
      en: ["Real-time Shift Scheduling", "Automated Absence & Late Tracking", "Staff Profile & Punch Cards", "Automated Payroll Export"],
      ar: ["جدولة الورديات والشفتات", "حساب التأخير والغياب آلياً", "سجلات وكروت حضور الموظفات", "تصدير تقارير الرواتب المعتمدة"],
    },
    tags: ["HR ERP", "Staff Attendance", "Shift Management", "Noura Move Club", "React"],
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    accentColor: "text-blue-400",
  },
  {
    id: "ram-stone",
    title: {
      en: "RAM Stone - Natural Marble & Granite Luxury Catalog",
      ar: "رام ستون - منصة توريدات الرخام والجرانيت الطبيعي",
    },
    clientType: {
      en: "Architectural Stone & Granite Supplier",
      ar: "شركة توريدات رخام وجرانيت طبيعي",
    },
    category: "commerce",
    categoryLabel: {
      en: "Commercial Showcase",
      ar: "معارض رقمية وكتالوجات",
    },
    market: {
      en: "Construction & Decor",
      ar: "قطاع المقاولات والديكور",
      flag: "🏛️",
    },
    url: "https://ram-stone.vercel.app/",
    displayUrl: "ram-stone.vercel.app",
    image: "/projects-files/ram.png",
    description: {
      en: "An interactive high-resolution digital stone catalog allowing contractors and architects to explore natural marble textures, compare physical specs, and request bulk price quotes.",
      ar: "معرض ومنصة رقمية تفاعلية لاستعراض أنواع الرخام والجرانيت الطبيعي ومواصفاته الهندسية، مع إمكانية طلب عروض الأسعار والكميات للمشاريع الإنشائية والديكور.",
    },
    features: {
      en: ["HD Material Gallery", "Specification Sheets", "Direct Quote Estimator", "Mobile-Optimized"],
      ar: ["معرض خامات عالي الدقة", "جداول المواصفات الفنية", "طلب عروض الأسعار السريعة", "متوافق مع كل الهواتف"],
    },
    tags: ["Product Showcase", "Catalog Architecture", "Quote Funnel", "Tailwind CSS", "Fast Load"],
    gradient: "from-amber-600/20 via-yellow-500/10 to-transparent",
    accentColor: "text-amber-400",
  },
  {
    id: "elbaraka-trade",
    title: {
      en: "El Baraka - Commercial Wholesale & Sales Hub",
      ar: "منصة البركة - حلول التجارة والتوزيع والمبيعات",
    },
    clientType: {
      en: "Wholesale & Regional Distribution Merchant",
      ar: "تجارة جملة وتوزيع إقليمي",
    },
    category: "commerce",
    categoryLabel: {
      en: "Wholesale & Commerce",
      ar: "تجارة وتوزيع ومبيعات",
    },
    market: {
      en: "Retail & Wholesale",
      ar: "قطاع التوزيع والمبيعات",
      flag: "📦",
    },
    url: "https://elbaraka.kesug.com/?i=1",
    displayUrl: "elbaraka.kesug.com",
    image: "/projects-files/elbaraka.png",
    description: {
      en: "A commercial sales distribution storefront tailored for trade customers to browse wholesale product lines, track batch pricing, and streamline direct order placements.",
      ar: "منصة تجارية متخصصة في إدارة مبيعات الجملة والتوزيع، تتيح للعملاء والتجار استعراض البضائع والأسعار وتسهيل حركة الفواتير والطلبيات بسرعة وسلاسة.",
    },
    features: {
      en: ["Wholesale Order Flow", "Category Filtering", "Batch Pricing Matrix", "Instant WhatsApp Checkout"],
      ar: ["نظام طلبات الجملة السريع", "تصنيف المنتجات والبضائع", "قوائم أسعار متجددة", "طلب مباشر عبر الواتساب"],
    },
    tags: ["Wholesale Commerce", "Sales Distribution", "Order Management", "Fast Checkout", "Live Production"],
    gradient: "from-emerald-500/20 via-lime-500/10 to-transparent",
    accentColor: "text-emerald-400",
  },
];
