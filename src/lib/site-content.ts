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
  impactMetric?: {
    value: {
      en: string;
      ar: string;
    };
    label: {
      en: string;
      ar: string;
    };
  };
  benefits?: {
    en: string[];
    ar: string[];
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
  impactMetric?: {
    value: {
      en: string;
      ar: string;
    };
    label: {
      en: string;
      ar: string;
    };
  };
  benefits?: {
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
  tiktokUrl: string;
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
  whatsappMessage: "مرحباً ديڤ أورا، أرغب في استشارة برمجية بخصوص مشروعي",
  email: "mohamedkhaled74222310@gmail.com",
  instagramUrl: "https://www.instagram.com/devaura_tech/",
  facebookUrl: "https://www.facebook.com/devauratech",
  tiktokUrl: "https://www.tiktok.com/@devaura8",
  locations: {
    ar: "القاهرة، مصر · دعم الخليج والسعودية عن بُعد",
    en: "Cairo, Egypt · Gulf & KSA Remote Support",
  },
  stats: {
    projectsShipped: "+100",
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
      ar: "نظام ACCEDA",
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
    impactMetric: {
      value: {
        ar: "تشخيص مبكر",
        en: "Early Detection",
      },
      label: {
        ar: "دقة استخراج المؤشرات العاطفية للطفل",
        en: "Early Psychological Indicators Extraction",
      },
    },
    benefits: {
      ar: [
        "تحليل علمي فوري لرسومات الأطفال لمساعدة الأخصائيين النفسيين في التشخيص المبكر",
        "استخراج خرائط حرارية ودلالات الألوان والخطوط بدقة خوارزميات Computer Vision",
        "توفير تقارير استرشادية تفصيلية تساند أطباء ومرشدي سلوك الأطفال",
      ],
      en: [
        "Instant scientific analysis of children's art assisting psychologists in early diagnosis",
        "Extracting heatmaps, color psychology, and stroke indicators via Computer Vision",
        "Generating structured psychological guidance reports for clinicians and counselors",
      ],
    },
  },
  {
    id: "gradehub",
    title: {
      en: "Saudi GradeHub Platform",
      ar: "Saudi GradeHub",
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
    impactMetric: {
      value: {
        ar: "25+ جامعة",
        en: "25+ Universities",
      },
      label: {
        ar: "ربط وطني لأبحاث وابتكارات التخرج",
        en: "National University Ecosystem Coverage",
      },
    },
    benefits: {
      ar: [
        "حفظ وتوثيق الابتكارات الطلابية في منصة رقمية موحدة لكافة الجامعات السعودية",
        "تجسير الفجوة بين الأبحاث الأكاديمية والشركات الاستثمارية لتمويل المشروعات",
        "بوابة سحابية عالية الاستقرار تتحمل آلاف الزيارات المتزامنة خلال مواسم التحكيم",
      ],
      en: [
        "Cataloging and archiving student innovations across 25+ Saudi universities",
        "Bridging the academic-enterprise divide to fund and commercialize graduation projects",
        "High-concurrency cloud architecture maintaining zero downtime during evaluation summits",
      ],
    },
  },
  {
    id: "legal-erp",
    title: {
      en: "Smart Law Firm ERP & Case Management",
      ar: "مكتب المحاماة الذكي",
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
    impactMetric: {
      value: {
        ar: "+60%",
        en: "+60%",
      },
      label: {
        ar: "تسريع البحث في أرشيف القضايا والمستندات",
        en: "Faster Legal Precedent & File Retrieval",
      },
    },
    benefits: {
      ar: [
        "بحث ذكي عميق بالذكاء الاصطناعي داخل نصوص آلاف ملفات Word ومستندات القضايا",
        "منع فوات مواعيد الجلسات القضائية بجدولة ذكية وتنبيهات مسبقة",
        "إدارة مالية دقيقة لأتعاب ومصروفات الموكلين مع فواتير فورية",
      ],
      en: [
        "Deep AI-powered search across thousands of legal Word files in milliseconds",
        "Eliminating missed court dates with automated milestone and hearing reminders",
        "Granular billing ledger tracking client retainers and court fees with zero leakage",
      ],
    },
  },
  {
    id: "deepeye",
    title: {
      en: "DeepEye - AI Deepfake Detection",
      ar: "منصة DeepEye",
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
    impactMetric: {
      value: {
        ar: "99.4%",
        en: "99.4%",
      },
      label: {
        ar: "دقة كشف التزييف العميق والتلاعب بالوجه",
        en: "Deepfake Detection Accuracy Rate",
      },
    },
    benefits: {
      ar: [
        "كشف فوري وموثوق للصور والفيديوهات المولدة بالذكاء الاصطناعي لحماية المؤسسات من التضليل",
        "خرائط حرارية توضح بدقة مناطق التلاعب بالوجه وتزييف الهوية",
        "تأمين عمليات التحقق الرقمي لمنصات الدفع والخدمات الحكومية والبنوك",
      ],
      en: [
        "Instant detection of AI-synthesized media safeguarding organizations from fraud",
        "Forensic heatmaps highlighting exact facial manipulation and artifact anomalies",
        "Securing identity verification funnels for fintech, banking, and sensitive portals",
      ],
    },
  },
  {
    id: "athar",
    title: {
      en: "Athar Digital Solutions Platform",
      ar: "منصة أثر",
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
    impactMetric: {
      value: {
        ar: "+120%",
        en: "+120%",
      },
      label: {
        ar: "زيادة طلبات استشارات الهوية والنمو",
        en: "Growth in Digital Brand Consultations",
      },
    },
    benefits: {
      ar: [
        "واجهة تفاعلية حديثة زادت من معدل تحويل زوار المنصة إلى عملاء متعاقدين",
        "بناء حضور رقمي رائد في سوق الخليج يعكس احترافية وسرعة إنجاز الوكالة",
        "أتمتة استقبال وتصنيف متطلبات العملاء الجدد عبر مسارات تفاعلية",
      ],
      en: [
        "Modern fluid UI significantly multiplying visitor-to-client conversion rates",
        "Establishing commanding digital agency presence across regional GCC markets",
        "Automated intake funnels qualifying client branding needs before the first call",
      ],
    },
  },
  {
    id: "redsea",
    title: {
      en: "Red Sea Contracting & Road Paving Platform",
      ar: "شركة البحر الأحمر للطرق ",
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
    impactMetric: {
      value: {
        ar: "+20 عام",
        en: "+20 Years",
      },
      label: {
        ar: "توثيق مشروعات قومية وأسطول معدات ثقيلة",
        en: "National Projects Leadership Showcase",
      },
    },
    benefits: {
      ar: [
        "تعزيز الموقف التنافسي للشركة أمام اللجان الحكومية والمناقصات الكبرى في مصر",
        "استعراض تفاعلي لأسطول المعدات الثقيلة وجاهزيتها لمشروعات البنية التحتية",
        "بوابة ثنائية اللغة تدعم تصفح الشركاء والمستثمرين محلياً ودولياً",
      ],
      en: [
        "Empowering tender submissions for mega national infrastructure road contracts",
        "Interactive heavy fleet machinery catalog demonstrating operational capability",
        "High-performance bilingual architecture facilitating institutional partner audits",
      ],
    },
  },
  {
    id: "hz-construction",
    title: {
      en: "HZ Construction - General Contracting Portal",
      ar: "HZ CONSTRUCTION",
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
    image: "/projects-files/hz.webp",
    tags: ["React", "Corporate Portal", "KSA Contracting", "Tailwind CSS", "Architecture"],
    description: {
      en: "Integrated engineering solutions across general contracting, full architectural & structural designs, infrastructure works, and operation & maintenance; from initial concept to turnkey handover.",
      ar: "حلول هندسية متكاملة في المقاولات العامة، التصاميم الكاملة، أعمال البنية التحتية، اعمال التشغيل والصيانة؛ من الفكرة الأولى وحتى التسليم النهائي.",
    },
    impactMetric: {
      value: {
        ar: "100%",
        en: "100%",
      },
      label: {
        ar: "مطابقة لاشتراطات المناقصات ورؤية 2030",
        en: "Compliance with KSA Enterprise Tenders",
      },
    },
    benefits: {
      ar: [
        "بناء حضور رقمي رصين يتوافق مع معايير المشروعات الكبرى ورؤية السعودية 2030",
        "استعراض متكامل للمشاريع من المخطط المعماري وحتى التسليم المفتاحي",
        "زيادة معدل استقطاب عقود المقاولات العامة والإنشائية والتشغيل والصيانة",
      ],
      en: [
        "Commanding digital presence conforming to Saudi Vision 2030 project standards",
        "Full-spectrum architectural showcase from blueprints to turnkey commissioning",
        "Accelerating high-value contracting, infrastructure, and maintenance agreements",
      ],
    },
  },
  {
    id: "titantrade-pos",
    title: {
      en: "Titan Trade - Commercial Supply, Inventory & POS ERP",
      ar: "تيتان تريد ERP",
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
    image: "/projects-files/titan.webp",
    tags: ["React", "Node.js", "PostgreSQL", "Inventory Automation", "POS System", "Custom ERP"],
    description: {
      en: "A tailored commercial enterprise & trade management ERP system featuring multi-warehouse inventory control, automated quotation pipelines, barcode POS checkout, and real-time sales & ledger reporting.",
      ar: "نظام إداري سحابي متكامل ومخصص لشركات التجارة والتوريدات ونقاط البيع، يتيح جرد المخازن المتعددة، إصدار عروض الأسعار والفواتير، ومتابعة المبيعات والتحصيلات لحظياً بدون أخطاء.",
    },
    impactMetric: {
      value: {
        ar: "100%",
        en: "100%",
      },
      label: {
        ar: "انعدام أخطاء جرد المخازن المتعددة",
        en: "Elimination of Multi-Warehouse Stock Errors",
      },
    },
    benefits: {
      ar: [
        "القضاء على عجز وتناقضات المخزون المتعدد بتتبع لحظي بالباركود وبطاقات الصنف",
        "تسريع إصدار عروض الأسعار وفواتير الكاشير بنسبة 70% وتفادي الطوابير",
        "وضوح مالي تام لمديونيات الموردين والعملاء وأرباح كل صنف لحظياً",
      ],
      en: [
        "100% elimination of inventory leakage across multi-warehouse logistics chains",
        "70% faster point-of-sale checkout and automated wholesale quotation generation",
        "Transparent real-time financial ledger tracking supplier balances and margins",
      ],
    },
  },
  {
    id: "attendance",
    title: {
      en: "Attendance - Noura Move Club Staff Attendance",
      ar: "نظام Attendance",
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
    image: "/projects-files/attendance.webp",
    tags: ["React", "TypeScript", "Shift Scheduling", "HR ERP", "PostgreSQL"],
    description: {
      en: "A dedicated cloud management system built for Noura Move Club to track staff daily attendance, shift rotations, break times, overtime hours, and export automated payroll telemetry.",
      ar: "نظام إداري سحابي متكامل مخصص لنادي نورة موڤ لرصد وتسجيل حضور وانصراف الموظفات، إدارة الورديات والشفتات، حساب ساعات العمل الإضافي.",
    },
    impactMetric: {
      value: {
        ar: "3 أيام",
        en: "3 Days Saved",
      },
      label: {
        ar: "توفير شهري في احتساب مسيرات الرواتب",
        en: "Monthly Payroll Calculation Time Saved",
      },
    },
    benefits: {
      ar: [
        "تحويل حساب الرواتب والبدلات والجزاءات من 3 أيام عمل يدوي إلى ضغطة زر فورية",
        "القضاء التام على أخطاء حساب ساعات التأخير والعمل الإضافي",
        "انضباط كامل ومتابعة لحظية لتغطية ورديات وشفتات المدربات في الفروع",
      ],
      en: [
        "Slashing monthly payroll processing from 3 days to instantaneous automated export",
        "Zero manual errors in overtime, late arrival deductions, and shift bonuses",
        "Real-time shift visibility preventing coverage gaps across club facilities",
      ],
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
    impactMetric: {
      value: {
        ar: "لحظي",
        en: "Real-time",
      },
      label: {
        ar: "تحليل فيزيائي ثلاثي الأبعاد وتتبع الكرة",
        en: "Instant 3D Physics & Rule Telemetry",
      },
    },
    benefits: {
      ar: [
        "محاكاة فيزيائية ثلاثية الأبعاد بدقة لحظية لمساندة اتخاذ القرارات الرياضية الحاسمة",
        "حساب دقيق للمسافات وخطوط الملاعب والمستشعرات الذكية دون تقديرات عشوائية",
        "أداء رسومي فائق السرعة على المتصفح مباشرة بالـ WebGL و Three.js",
      ],
      en: [
        "Real-time 3D physics rendering supporting critical sports referee decisions",
        "Sub-millimeter ball telemetry and boundary line violation measurements",
        "High-frame-rate browser visualization engineered with Three.js and WebGL",
      ],
    },
  },
  {
    id: "field-monitoring",
    title: {
      en: "Field Safety & Intelligent Inspection Dashboard",
      ar: " نظام المراقبة الميدانية",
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
    impactMetric: {
      value: {
        ar: "رصد فوري",
        en: "Instant Alerts",
      },
      label: {
        ar: "تنبيه لحظي بالمخالفات لتفادي الحوادث",
        en: "Instant Safety Risk Detection & Prevention",
      },
    },
    benefits: {
      ar: [
        "رصد فوري لمخالفات السلامة في المواقع والمحطات الميدانية لتفادي الحوادث وحماية الأرواح",
        "تصنيف مستويات الخطورة وإصدار تنبيهات إدارية قبل تفاقم المشكلات التشغيلية",
        "تخفيض تكاليف الغرامات التشغيلية وضمان التزام المنشآت بالمعايير القياسية",
      ],
      en: [
        "Real-time detection of field safety violations preventing hazardous workplace incidents",
        "Multi-tier risk severity scoring triggering automated corrective action tickets",
        "Mitigating compliance penalties and guaranteeing strict adherence to safety standards",
      ],
    },
  },
  {
    id: "istilham",
    title: {
      en: "Istilham Career Guidance Platform",
      ar: "منصة استلهام ",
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
    impactMetric: {
      value: {
        ar: "+85%",
        en: "+85%",
      },
      label: {
        ar: "دقة التوجيه المهني المبني على المحاكاة",
        en: "Career Orientation Accuracy via Simulation",
      },
    },
    benefits: {
      ar: [
        "استبدال الاستبيانات النظرية بمحاكاة تفاعلية لبيئات عمل واقعية تكشف الميول الحقيقية",
        "مساعدة آلاف الطلاب في اختيار التخصصات الجامعية والمسارات المهنية المناسبة",
        "لوحة تقييم مهارات ذكية تزود الطالب بخطة تطوير مهني مبنية على أدائه الفعلي",
      ],
      en: [
        "Replacing dry static surveys with immersive workplace simulation challenges",
        "Guiding thousands of students toward high-fit university and career trajectories",
        "Actionable skill radar reports providing candidates with personalized growth roadmaps",
      ],
    },
  },
];

export const initialLiveProductionProjects: LiveDeploymentItem[] = [
  {
    id: "yseer-cpa",
    title: {
      en: "Yseer Professional Consulting — Accounting, Audit & Zakat Advisory",
      ar: "يسير للاستشارات المهنية - محاسبة ومراجعة واستشارات زكوية وضريبية",
    },
    clientType: {
      en: "Chartered Accounting & Audit Firm (Buraydah, Al-Qassim)",
      ar: "مكتب محاسب قانوني ومراجعة حسابات (بريدة - القصيم)",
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
    url: "https://www.yseercpa.sa/",
    displayUrl: "yseercpa.sa",
    image: "/projects-files/yseer-cpa.webp",
    description: {
      en: "A premium bilingual corporate platform for a Saudi accounting, audit, Zakat and tax advisory firm. It presents nine professional services, SOCPA & ZATCA credentials, a client partners wall, a careers portal and a fast quote-request flow, all built to turn visitors into qualified business leads.",
      ar: "منصة مؤسسية احترافية ثنائية اللغة لمكتب سعودي متخصص في المحاسبة والمراجعة والاستشارات الزكوية والضريبية. تعرض الخدمات المهنية التسع، واعتمادات الهيئة السعودية للمراجعين والمحاسبين وهيئة الزكاة والضريبة والجمارك، وجدار شركاء النجاح، وبوابة التوظيف، ونموذج طلب عرض سعر سريع، وكل ذلك مصمم لتحويل الزوار إلى عملاء فعليين.",
    },
    impactMetric: {
      value: {
        ar: "+100",
        en: "100+",
      },
      label: {
        ar: "عميل وشريك نجاح يعرضهم الموقع بثقة واحترافية",
        en: "Clients & Partners Showcased With Credibility",
      },
    },
    benefits: {
      ar: [
        "هوية رقمية فاخرة تعكس ثقة واحترافية مكاتب المحاسبة القانونية المعتمدة في المملكة",
        "تجربة ثنائية اللغة (عربي / إنجليزي) مع وضع ليلي وتصميم متجاوب على كل الأجهزة",
        "تهيئة متقدمة لمحركات البحث لتصدّر نتائج البحث المحلية في بريدة والقصيم",
        "قنوات تواصل مباشرة عبر الواتساب ونموذج طلب عرض سعر يُرد عليه خلال يوم عمل",
      ],
      en: [
        "A premium digital identity reflecting the trust of a certified Saudi CPA firm",
        "Bilingual Arabic / English experience with dark mode and full mobile responsiveness",
        "Advanced local SEO targeting accounting and audit searches in Buraydah & Al-Qassim",
        "Direct WhatsApp channels and a quote-request flow answered within one business day",
      ],
    },
    features: {
      en: [
        "Bilingual AR / EN Experience",
        "Services & Credentials Showcase",
        "Partners Wall & Careers Portal",
        "Quote Request & WhatsApp Leads",
      ],
      ar: [
        "تجربة ثنائية اللغة عربي / إنجليزي",
        "عرض الخدمات والاعتمادات المهنية",
        "جدار شركاء النجاح وبوابة التوظيف",
        "طلب عرض سعر وتواصل عبر الواتساب",
      ],
    },
    tags: ["Saudi Arabia", "Accounting", "Audit", "Zakat & Tax", "Corporate Website", "Next.js", "SEO"],
    gradient: "from-teal-500/20 via-emerald-500/10 to-transparent",
    accentColor: "text-teal-400",
  },
  {
    id: "madrasatuna-kuwait",
    title: {
      en: "Madrasatuna Kuwait — Comprehensive Digital Educational Platform",
      ar: "منصة مدرستنا الكويتية - المنظومة التعليمية الرقمية الشاملة",
    },
    clientType: {
      en: "Educational Platform & School Digital Library (Kuwait)",
      ar: "منصة تعليمية ومكتبة مدرسية شاملة (الكويت)",
    },
    category: "portal",
    categoryLabel: {
      en: "EdTech & Educational Portals",
      ar: "منصات تعليمية وبوابات ويب",
    },
    market: {
      en: "State of Kuwait",
      ar: "دولة الكويت",
      flag: "🇰🇼",
    },
    url: "https://schoolq8.com/",
    displayUrl: "schoolq8.com",
    image: "/projects-files/schoolq8.webp",
    description: {
      en: "A premier Kuwaiti digital education platform providing all student and teacher needs: comprehensive revision notes, official exam banks, lesson plans, and interactive curriculum resources.",
      ar: "منصة تعليمية كويتية رائدة توفر كل ما يحتاجه الطالب والمعلم في الكويت: مذكرات، بنوك أسئلة، مراجعات، نماذج اختبارات سابقة، دفاتر تحضير واستراتيجيات تعليمية متطورة.",
    },
    impactMetric: {
      value: {
        ar: "+100 ألف",
        en: "+100K",
      },
      label: {
        ar: "تغطية المناهج الكويتية وبنوك الأسئلة المعتمدة",
        en: "Kuwait National Curriculum & Exam Archives Coverage",
      },
    },
    benefits: {
      ar: [
        "منصة سحابية متكاملة وسريعة تلبي احتياجات آلاف الطلاب والمعلمين في الكويت يومياً",
        "تصنيف وتبويب رقمي سلس للكتب المدرسية والمذكرات ونماذج الاختبارات وبنوك الأسئلة",
        "استقرار عالي وسرعة تصفح فائقة للملفات والمذكرات دون انقطاع خلال فترات الامتحانات",
      ],
      en: [
        "Scalable, high-speed educational platform serving thousands of Kuwaiti students and educators",
        "Streamlined digital directory for school books, revision notes, and official exam archives",
        "Robust cloud infrastructure withstanding peak examination download traffic seamlessly",
      ],
    },
    features: {
      en: [
        "Comprehensive Student Library",
        "Teacher Preparation Modules",
        "High-Speed Exam Archive",
        "High-Concurrency Cloud Architecture",
      ],
      ar: [
        "مكتبة الطالب التعليمية الشاملة",
        "قسم المعلم ونماذج تحضير الدروس",
        "أرشيف وبنوك الاختبارات السريعة",
        "بنية سحابية تتحمل آلاف الزيارات",
      ],
    },
    tags: ["Kuwait", "EdTech", "Education", "Digital Library", "School Portal", "Laravel", "MySQL"],
    gradient: "from-sky-600/20 via-blue-500/10 to-transparent",
    accentColor: "text-sky-400",
  },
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
    impactMetric: {
      value: {
        ar: "+20 عام",
        en: "+20 Years",
      },
      label: {
        ar: "توثيق مشروعات قومية وأسطول معدات ثقيلة",
        en: "Years of Proven Delivery & Heavy Fleet",
      },
    },
    benefits: {
      ar: [
        "تعزيز الموقف التنافسي للشركة أمام اللجان الحكومية والمناقصات الكبرى في مصر",
        "استعراض تفاعلي لأسطول المعدات الثقيلة وجاهزيتها لمشروعات البنية التحتية",
        "بوابة ثنائية اللغة تدعم تصفح الشركاء والمستثمرين محلياً ودولياً",
      ],
      en: [
        "Empowering tender submissions for mega national infrastructure road contracts",
        "Interactive heavy fleet machinery catalog demonstrating operational capability",
        "High-performance bilingual architecture facilitating institutional partner audits",
      ],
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
    image: "/projects-files/hz.webp",
    description: {
      en: "Integrated engineering solutions across general contracting, full architectural & structural designs, infrastructure works, and operation & maintenance; from initial concept to turnkey handover.",
      ar: "حلول هندسية متكاملة في المقاولات العامة، التصاميم الكاملة، أعمال البنية التحتية، اعمال التشغيل والصيانة؛ من الفكرة الأولى وحتى التسليم النهائي.",
    },
    impactMetric: {
      value: {
        ar: "100%",
        en: "100%",
      },
      label: {
        ar: "مطابقة لاشتراطات المناقصات ورؤية 2030",
        en: "Enterprise Tender Readiness",
      },
    },
    benefits: {
      ar: [
        "بناء حضور رقمي رصين يتوافق مع معايير المشروعات الكبرى ورؤية السعودية 2030",
        "استعراض متكامل للمشاريع من المخطط المعماري وحتى التسليم المفتاحي",
        "زيادة معدل استقطاب عقود المقاولات العامة والإنشائية والتشغيل والصيانة",
      ],
      en: [
        "Commanding digital presence conforming to Saudi Vision 2030 project standards",
        "Full-spectrum architectural showcase from blueprints to turnkey commissioning",
        "Accelerating high-value contracting, infrastructure, and maintenance agreements",
      ],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://system.titantrade-eg.com/",
    displayUrl: "system.titantrade-eg.com",
    image: "/projects-files/titan.webp",
    description: {
      en: "Full-scale custom ERP system orchestrating supplier logistics, multi-warehouse inventory, commercial invoicing, quotation pipelines, and granular operational permissions.",
      ar: "نظام إداري سحابي متكامل وشامل لإدارة سلاسل التوريد، حركة المخازن المتعددة، إصدار عروض الأسعار والفواتير، ومتابعة التحصيلات وحسابات الموردين والعملاء لحظياً.",
    },
    impactMetric: {
      value: {
        ar: "100%",
        en: "100%",
      },
      label: {
        ar: "دقة جرد المخازن وانعدام العجز",
        en: "Inventory Accuracy & Leakage Elimination",
      },
    },
    benefits: {
      ar: [
        "القضاء التام على عجز وتناقضات المخزون بين المستودعات المتعددة بنسبة 100%",
        "تسريع إصدار عروض الأسعار وفواتير الكاشير بنسبة تفوق 70% وتفادي التأخير",
        "تتبع لحظي للسيولة النقدية ومديونيات الموردين والعملاء بدون أخطاء حسابية",
      ],
      en: [
        "100% elimination of multi-warehouse inventory discrepancies and stock leakage",
        "70%+ faster quotation generation and real-time counter sales checkout",
        "Instant ledger audit of cash flows, supplier balances, and receivables",
      ],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://esw-co.com/",
    displayUrl: "esw-co.com",
    image: "/projects-files/esw.webp",
    description: {
      en: "High-performance digital presence representing advanced electromechanical engineering, industrial plants automation, and technical consultancy services with interactive inquiry funnels.",
      ar: "منصة رقمية حديثة تستعرض مجالات الهندسة الكهروميكانيكية، أتمتة المصانع وخطوط الإنتاج، والمشاريع الصناعية الكبرى مع واجهة سريعة ومرتبة لتوليد الاستشارات.",
    },
    impactMetric: {
      value: {
        ar: "+85%",
        en: "+85%",
      },
      label: {
        ar: "تحويل استفسارات المصانع لطلبات RFP",
        en: "Factory Lead Qualification Rate",
      },
    },
    benefits: {
      ar: [
        "استقطاب طلبات عروض أسعار هندسية متخصصة (High-Ticket RFPs) لأتمتة المصانع",
        "شرح مصفوفة الخدمات الكهروميكانيكية لمدراء المصانع ومهندسي المشتريات بدقة",
        "تعزيز الثقة بالمعايير الصناعية والمشاريع الكبرى المنفذة محلياً وإقليمياً",
      ],
      en: [
        "Attracting qualified high-ticket RFPs for industrial factory automation",
        "Clear presentation of electromechanical matrix to plant managers and buyers",
        "Reinforcing enterprise credibility through delivered engineering case studies",
      ],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://athar-cfy.pages.dev/",
    displayUrl: "athar-cfy.pages.dev",
    image: "/projects-files/athar-digital.webp",
    description: {
      en: "An ultra-sleek, interactive digital agency experience showcasing high-impact marketing campaigns, brand identity frameworks, visual design portfolios, and client growth results.",
      ar: "منصة رقمية فائقة الجمال والأناقة لوكالة أثر، مخصصة لعرض الحملات الإعلانية، تصميم الهويات البصرية، استراتيجيات النمو الرقمي، واستعراض نتائج شركاء النجاح.",
    },
    impactMetric: {
      value: {
        ar: "+120%",
        en: "+120%",
      },
      label: {
        ar: "مضاعفة معدلات تحويل الزوار لعملاء",
        en: "Visitor-to-Client Conversion Lift",
      },
    },
    benefits: {
      ar: [
        "مضاعفة معدلات تحويل الزوار إلى عملاء لخدمات الهوية الرقمية في الخليج",
        "إبراز قوة وسرعة الوكالة بتجربة بصرية فريدة تعزز الثقة الفورية",
        "تسريع استقبال وتصنيف متطلبات العملاء الجدد عبر نماذج تفاعلية",
      ],
      en: [
        "Doubling visitor-to-client conversion rates across the GCC market",
        "Establishing strong agency authority through fluid, award-grade aesthetics",
        "Accelerating client onboarding through interactive digital inquiry funnels",
      ],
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
    image: "/projects-files/alnowkhza.webp",
    description: {
      en: "A secured B2B distribution ecosystem built for UAE agent authentication, wholesale quota tracking, territory management, and direct order fulfillment pipelines.",
      ar: "منظومة سحابية مغلقة ومحمية لإدارة شبكة وكلاء وموزعي النوخذة بدولة الإمارات، تتيح تسجيل الدخول الآمن، متابعة الحصص التجارية، وإدارة الطلبيات لحظياً.",
    },
    impactMetric: {
      value: {
        ar: "80%",
        en: "80%",
      },
      label: {
        ar: "تسريع دورة معالجة طلبيات الجملة",
        en: "Faster B2B Wholesale Fulfillment",
      },
    },
    benefits: {
      ar: [
        "تنظيم التوزيع الجغرافي وحماية حصص وأسعار الوكلاء في الإمارات بسرية تامة",
        "تقليص دورة معالجة وتأكيد طلبيات الجملة بنسبة 80% بدون اتصالات متكررة",
        "منع تجاوز الكوتا وتوفير تقارير فورية للإدارة عن مبيعات كل وكيل",
      ],
      en: [
        "Protecting territory quotas and wholesale price confidentiality across the UAE",
        "80% reduction in wholesale order fulfillment cycle without manual calls",
        "Eliminating quota overruns with real-time distribution analytics",
      ],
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
      en: "Saudi Arabia (KSA)",
      ar: "المملكة العربية السعودية",
      flag: "🇸🇦",
    },
    url: "https://safe-arabic-secrets.vercel.app/",
    displayUrl: "safe-arabic-secrets.vercel.app",
    image: "/projects-files/safe-arabic-secrete.webp",
    description: {
      en: "A robust client-side cryptographic platform engineered to encrypt, decrypt, and securely transmit sensitive Arabic text and confidential payloads with high entropy keys.",
      ar: "منصة أمنية متطورة لتشفير وفك تشفير الرسائل والبيانات الحساسة باللغة العربية مع خوارزميات أمان مشددة لحماية الخصوصية ومشاركة المعلومات بسرية تامة.",
    },
    impactMetric: {
      value: {
        ar: "Zero-Knowledge",
        en: "Zero-Knowledge",
      },
      label: {
        ar: "تشفير كامل في المتصفح دون حفظ سيرفرات",
        en: "Pure Client-Side In-Browser Cryptography",
      },
    },
    benefits: {
      ar: [
        "سرية مطلقة للبيانات الحساسة بتشفير Client-Side كامل في المتصفح",
        "مبدأ Zero-Knowledge: عدم تخزين أي كلمات سر أو نصوص على خوادم وسيطة",
        "دعم فوري ودقيق لتشفير وفك تشفير الرسائل والنصوص العربية المعقدة",
      ],
      en: [
        "Absolute data privacy via client-side in-browser cryptography",
        "Zero-Knowledge architecture ensuring zero plaintext storage on servers",
        "High-entropy cipher tailored specifically for sensitive Arabic texts",
      ],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://report-builder-three.vercel.app/",
    displayUrl: "report-builder-three.vercel.app",
    image: "/projects-files/report.webp",
    description: {
      en: "An intuitive SaaS dashboard empowering enterprises to aggregate telemetry, build dynamic multi-chart analytics reports, apply granular filters, and export PDF/Excel dossiers.",
      ar: "منصة تفاعلية متقدمة تتيح للمؤسسات تصميم واستخراج تقارير الأعمال الذكية، الرسوم البيانية الإحصائية، وتحويل البيانات المعقدة إلى داشبوردات تنفيذية بضغطة زر.",
    },
    impactMetric: {
      value: {
        ar: "فوري",
        en: "Real-time",
      },
      label: {
        ar: "تحويل البيانات الخام إلى قرارات استراتيجية",
        en: "Instant Multi-Source BI Visualization",
      },
    },
    benefits: {
      ar: [
        "توفير عشرات الساعات أسبوعياً للإدارات التنفيذية في إعداد التقارير الدورية",
        "تحويل البيانات الخام المعقدة إلى لوحات بيانية ورسوم تفاعلية فورية",
        "تصدير تقارير PDF وExcel معتمدة بضغطة زر وبدون الحاجة لمبرمجين",
      ],
      en: [
        "Saving executive teams dozens of hours every week in manual reporting",
        "Instantly transforming raw data into decision-grade interactive charts",
        "One-click export to certified PDF/Excel dossiers without developer help",
      ],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://smart-communication-git-c2709f-mohamedkhaleds-projects-1b0eba16.vercel.app/",
    displayUrl: "smart-communication.vercel.app",
    image: "/projects-files/tawaswol.webp",
    description: {
      en: "A high-concurrency communications suite built on WebSockets, featuring bidirectional message delivery, presence telemetry, channel management, and instant notifications.",
      ar: "نظام ذكي للمراسلات الفورية وإدارة المحادثات المؤسسية، مدعوم بتقنيات الـ WebSockets والتحليل اللحظي لحالات الاتصال والتفاعل بين فرق العمل والعملاء.",
    },
    impactMetric: {
      value: {
        ar: "< 50ms",
        en: "< 50ms",
      },
      label: {
        ar: "زمن استجابة وتزامن لحظي فائق السرعة",
        en: "Ultra-low Latency WebSocket Delivery",
      },
    },
    benefits: {
      ar: [
        "تسريع التنسيق بين فرق العمل بحلول لحظية وتزامن عالي بـ WebSockets",
        "تتبع حالات التواجد وتأكيد استلام وتفاعل الموظفين لحظة بلحظة",
        "حماية خصوصية الاتصالات المؤسسية بسجلات تدقيق أمنية نظيفة",
      ],
      en: [
        "Accelerating cross-team collaboration via high-concurrency WebSockets",
        "Real-time presence tracking and message delivery confirmations",
        "Securing enterprise communications with transparent audit logging",
      ],
    },
    features: {
      en: ["WebSocket Concurrency", "Live Presence Telemetry", "Instant Notifications", "Clean Audit Logs"],
      ar: ["اتصال لحظي بـ WebSockets", "تتبع حالة التواجد والنشاط", "إشعارات فورية مباشرة", "سجلات تواصل منظمة"],
    },
    tags: ["WebSockets", "Real-Time Telemetry", "Instant Messaging", "Cloud Infrastructure", "MongoDB", "n8n", "React"],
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
      en: "Saudi Arabia (KSA)",
      ar: "المملكة العربية السعودية",
      flag: "🇸🇦",
    },
    url: "https://attendance-umber-beta.vercel.app/",
    displayUrl: "attendance-umber-beta.vercel.app",
    image: "/projects-files/attendance.webp",
    description: {
      en: "A customized staff attendance & shift orchestration system for Noura Move Club, featuring real-time punch logs, automated late & absence calculations, branch shifts, and payroll reporting.",
      ar: "نظام مخصص لإدارة حضور وانصراف الموظفات وجداول الورديات لنادي نورة موڤ، يتيح تسجيل الحضور اللحظي، حساب التأخيرات والغياب آلياً، وإصدار تقارير مسيرات الرواتب بدقة فائقة.",
    },
    impactMetric: {
      value: {
        ar: "3 أيام",
        en: "3 Days Saved",
      },
      label: {
        ar: "توفير شهري في احتساب مسيرات الرواتب",
        en: "Monthly Payroll Calculation Time Saved",
      },
    },
    benefits: {
      ar: [
        "توفير 3 أيام عمل شهرياً في حساب مسيرات الرواتب والبدلات والخصومات",
        "القضاء على أخطاء حساب ساعات التأخير والعمل الإضافي بنسبة 100%",
        "انضباط كامل ومتابعة لحظية لتغطية ورديات وشفتات المدربات في الفروع",
      ],
      en: [
        "Saving 3 full working days every month in manual payroll calculations",
        "100% elimination of manual shift overtime and tardiness errors",
        "Complete shift discipline and live coverage monitoring across club branches",
      ],
    },
    features: {
      en: ["Real-time Shift Scheduling", "Automated Absence & Late Tracking", "Staff Profile & Punch Cards", "Automated Payroll Export"],
      ar: ["جدولة الورديات والشفتات", "حساب التأخير والغياب آلياً", "سجلات وكروت حضور الموظفات", "تصدير تقارير الرواتب المعتمدة"],
    },
    tags: ["HR ERP", "Staff Attendance", "Shift Management", "Flutter", "React Native", "PostgreSQL"],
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
      en: "Egypt",
      ar: "جمهورية مصر العربية",
      flag: "🇪🇬",
    },
    url: "https://ram-stone.vercel.app/",
    displayUrl: "ram-stone.vercel.app",
    image: "/projects-files/ram.webp",
    description: {
      en: "An interactive high-resolution digital stone catalog allowing contractors and architects to explore natural marble textures, compare physical specs, and request bulk price quotes.",
      ar: "معرض ومنصة رقمية تفاعلية لاستعراض أنواع الرخام والجرانيت الطبيعي ومواصفاته الهندسية، مع إمكانية طلب عروض الأسعار والكميات للمشاريع الإنشائية والديكور.",
    },
    impactMetric: {
      value: {
        ar: "+45%",
        en: "+45%",
      },
      label: {
        ar: "زيادة طلبات عروض أسعار التوريد والكميات",
        en: "Surge in Bulk Architectural RFQs",
      },
    },
    benefits: {
      ar: [
        "تمكين المقاولين ومهندسي الديكور من فحص خامات ومواصفات الرخام عن بُعد",
        "تسريع اتخاذ قرارات الشراء ورفع معدل طلب عروض أسعار الكميات",
        "تقليل وقت الزيارات الميدانية للمعارض وتسهيل التوريد للمشروعات",
      ],
      en: [
        "Enabling architects and contractors to inspect stone specifications remotely",
        "Accelerating procurement decisions and increasing bulk quotation requests",
        "Slashing physical showroom visit cycles for ongoing architectural projects",
      ],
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
      en: "Saudi Arabia (KSA)",
      ar: "المملكة العربية السعودية",
      flag: "🇸🇦",
    },
    url: "https://elbaraka.kesug.com/?i=1",
    displayUrl: "elbaraka.kesug.com",
    image: "/projects-files/elbaraka.webp",
    description: {
      en: "A commercial sales distribution storefront tailored for trade customers to browse wholesale product lines, track batch pricing, and streamline direct order placements.",
      ar: "منصة تجارية متخصصة في إدارة مبيعات الجملة والتوزيع، تتيح للعملاء والتجار استعراض البضائع والأسعار وتسهيل حركة الفواتير والطلبيات بسرعة وسلاسة.",
    },
    impactMetric: {
      value: {
        ar: "مباشر",
        en: "Direct Orders",
      },
      label: {
        ar: "فوترة سريعة وطلب عبر الواتساب المباشر",
        en: "Direct WhatsApp Ordering & Invoicing",
      },
    },
    benefits: {
      ar: [
        "تنظيم تدفق طلبيات تجار الجملة وتحديث الأسعار التنافسية فورياً",
        "تسريع إتمام الطلب والفوترة بضغطة زر عبر الواتساب المباشر",
        "تقليل المكالمات اليدوية وفوضى الاستفسار عن توافر البضائع",
      ],
      en: [
        "Streamlining wholesale buyer orders with dynamic batch pricing matrices",
        "Instant WhatsApp checkout accelerating order confirmation and invoicing",
        "Eliminating manual phone bottlenecks regarding inventory availability",
      ],
    },
    features: {
      en: ["Wholesale Order Flow", "Category Filtering", "Batch Pricing Matrix", "Instant WhatsApp Checkout"],
      ar: ["نظام طلبات الجملة السريع", "تصنيف المنتجات والبضائع", "قوائم أسعار متجددة", "طلب مباشر عبر الواتساب"],
    },
    tags: ["Wholesale Commerce", "Sales Distribution", "Order Management", "Fast Checkout", "Flutter", "MySQL", "MongoDB"],
    gradient: "from-emerald-500/20 via-lime-500/10 to-transparent",
    accentColor: "text-emerald-400",
  },
];
