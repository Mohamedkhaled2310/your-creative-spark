export type Language = "ar" | "en";
export type Theme = "dark" | "light";

export const SEO_KEYWORDS = {
  en: "software house, software company, custom software development, web development company, mobile app development, full-stack developers, frontend developer, backend developer, React development, Next.js, Flutter apps, iOS and Android apps, Python development, Node.js, TypeScript, SaaS development, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud architecture, AWS, DevOps, coding agency, programming services, hire developers, AI solutions, AI agents, LLM integration, tech consultancy, digital transformation, DevAura, DevAura Tech, software engineering, modern web apps",
  ar: "شركة برمجة, بيت برمجيات, شركات برمجة, أفضل شركة برمجة, تطوير برمجيات مخصصة, تطوير ويب, تصميم مواقع, برمجة مواقع, تطوير تطبيقات, تطبيقات جوال, تطبيقات موبايل, برمجة تطبيقات اندرويد وايفون, برمجة فلاتر, مهندس برمجيات, مبرمج, مطور ويب, حلول ذكاء اصطناعي, روبوتات محادثة, أنظمة ERP, أنظمة CRM, برامج محاسبة وإدارة شركات, أتمتة الأعمال, أنظمة إدارية سحابية, واجهات برمجية APIs, حلول سحابية, استضافة سحابية, DevOps, برمجة بايثون, رياكت, نيكست جي اس, ديف أورا, DevAura, DevAura Tech, حلول تقنية, استشارات برمجية, تحول رقمي",
};

export function getLogoPath(
  lang: Language,
  _theme?: Theme,
  variant: "cropped" | "full" = "cropped",
): string {
  if (variant === "full") {
    return "/logo-full.png";
  }
  return lang === "ar" ? "/logo-cropped-ar.png" : "/logo-cropped-en.png";
}


export const translations = {
  en: {
    meta: {
      siteName: "Devaura",
      companySuffix: "Software House & Digital Solutions",
      homeTitle: "Devaura — Modern, Scalable & Reliable Digital Solutions",
      homeDescription:
        "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions, and system integrations.",
      aboutTitle: "About Devaura — Software House & Digital Innovation",
      aboutDescription:
        "Learn about Devaura: We transform business needs into practical, high-quality software solutions that improve efficiency and drive growth.",
      servicesTitle: "Services — Web, Mobile, AI & Custom Systems | Devaura",
      servicesDescription:
        "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations.",
      contactTitle: "Contact Devaura — Start Your Project",
      contactDescription:
        "Get in touch with Devaura. Book a free project consultation or discuss your software requirements with our expert team.",
    },
    ticker: "Building Next-Gen Software · Web & Mobile · AI · Custom Business Systems",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      contact: "Contact Us",
      cta: "Book Consultation",
      langSwitch: "العربية",
      themeToggle: "Toggle theme",
    },
    hero: {
      badge: "Software House & Modern Digital Solutions",
      titleLine1: "Modern, Scalable &",
      titleLine2: "Reliable Digital Solutions",
      description:
        "We are a software house specialized in building modern, scalable, and reliable digital solutions for businesses of all sizes. From idea to deployment, we deliver secure, high-quality products that accelerate your growth.",
      ctaPrimary: "Start Your Project",
      ctaSecondary: "Explore Services ↓",
      stats: [
        { value: "50+", label: "Projects Delivered" },
        { value: "99.9%", label: "System Reliability" },
        { value: "100%", label: "Client Satisfaction" },
      ],
    },
    techMarquee: {
      label: "Technologies & Frameworks We Master",
    },
    intro: {
      title: "Transforming your business vision into high-impact software.",
      description:
        "Our team focuses on understanding each client's unique business needs and transforming them into practical, high-quality software solutions. We build software that improves efficiency, automates complex workflows, and supports sustainable business growth.",
    },
    audiences: {
      eyebrow: "Who We Work With",
      title: "Built for Businesses at Any Scale",
      subtitle:
        "Whether you're starting fresh or scaling an enterprise, we engineer solutions tailored to your stage.",
      cards: [
        {
          tag: "Startups & MVPs",
          tagClass: "bg-primary/15 text-accent",
          title: "From Idea to Launch",
          body: "Fast-track your product launch with scalable MVPs, modern architecture, and rapid prototyping ready for user adoption.",
        },
        {
          tag: "Growing Businesses",
          tagClass: "bg-success/15 text-success",
          title: "Scale Without Bottlenecks",
          body: "Upgrade your legacy systems, automate internal workflows, and handle exponential growth without operational friction.",
        },
        {
          tag: "Enterprises & Organizations",
          tagClass: "bg-warning/15 text-warning",
          title: "Custom Systems & Integration",
          body: "End-to-end custom business software, ERP/CRM solutions, secure API integrations, and robust cloud infrastructure.",
        },
      ],
    },
    servicesSection: {
      eyebrow: "Our Core Capabilities",
      title: "End-to-End Software Services",
      subtitle: "Full-cycle digital engineering designed to elevate your business operations.",
      cards: [
        {
          title: "Web & Mobile Applications",
          body: "High-performance web apps, responsive platforms, and native/cross-platform iOS & Android mobile applications crafted with modern UI/UX.",
          features: [
            "Next.js & React Web Apps",
            "iOS & Android (Flutter/React Native)",
            "High performance & SEO ready",
          ],
        },
        {
          title: "Custom Business Systems & ERP",
          body: "Tailor-made software to manage your operations, including ERP, CRM, inventory management, and automated business workflows.",
          features: [
            "Custom workflow automation",
            "Role-based dashboards & analytics",
            "Scalable database architecture",
          ],
        },
        {
          title: "AI-Powered Solutions",
          body: "Intelligent automation, custom AI agent integrations, LLM models, and predictive data solutions that give your business a competitive edge.",
          features: [
            "AI workflow automation",
            "Smart chatbots & virtual assistants",
            "Data analytics & insights",
          ],
        },
        {
          title: "APIs & System Integrations",
          body: "Seamless connectivity between your existing tools, payment gateways, ERPs, and third-party software with robust, secure APIs.",
          features: [
            "REST & GraphQL API design",
            "Payment & SMS gateways",
            "Legacy system modernization",
          ],
        },
        {
          title: "Cloud Architecture & DevOps",
          body: "Secure, reliable, and auto-scaling cloud infrastructure on AWS, GCP, or Azure with CI/CD automation and 24/7 monitoring.",
          features: [
            "Cloud migration & security",
            "Docker & Kubernetes setup",
            "Continuous delivery pipelines",
          ],
        },
        {
          title: "UI/UX & Product Design",
          body: "Intuitive, aesthetic, and user-centered interface designs that drive engagement, boost user retention, and ensure effortless usability.",
          features: [
            "User research & wireframing",
            "Interactive design systems",
            "Conversion-focused interfaces",
          ],
        },
      ],
    },
    whyUs: {
      eyebrow: "Why Choose Us",
      title: "From Idea to Deployment, Done Right",
      subtitle: "We combine engineering rigor with deep business understanding.",
      cards: [
        {
          number: "01.",
          title: "Business-Centric Approach",
          body: "We don't just write code; we deeply analyze your business model to build solutions that generate measurable ROI and streamline operations.",
          points: [
            "In-depth discovery & scoping",
            "Process automation & efficiency",
            "Transparent project roadmaps",
          ],
        },
        {
          number: "02.",
          title: "Modern Tech & Uncompromising Quality",
          body: "We use state-of-the-art tech stacks, rigorous automated testing, and security best practices so your software is fast, safe, and future-proof.",
          points: [
            "Modern, maintainable codebases",
            "Enterprise-grade security",
            "High scalability & low latency",
          ],
        },
      ],
    },
    process: {
      eyebrow: "How We Deliver",
      title: "Our Development Lifecycle",
      subtitle: "A proven, transparent process from initial concept to live release.",
      steps: [
        {
          step: "01",
          title: "Discovery & Strategy",
          body: "We explore your goals, user requirements, and system scope to define the optimal roadmap.",
        },
        {
          step: "02",
          title: "Design & Prototyping",
          body: "We craft clickable prototypes and architectural blueprints for validation before coding.",
        },
        {
          step: "03",
          title: "Agile Development",
          body: "Iterative sprints with regular demos, clean code practices, and continuous integration.",
        },
        {
          step: "04",
          title: "Deployment & Support",
          body: "Smooth production launch, comprehensive handover, and proactive ongoing maintenance.",
        },
      ],
    },
    testimonial: {
      eyebrow: "Client Success",
      title: "What Our Partners Say",
      quote:
        "Devaura transformed our business operations with a custom enterprise system that cut manual processing time by over 60%. Their ability to understand business requirements and translate them into intuitive, reliable software is unmatched.",
      author: "Aymen Ellouze",
      role: "Tech Entrepreneur & Product Director",
    },
    cta: {
      title: "Ready to Build Something Extraordinary?",
      subtitle:
        "Let's discuss your project requirements and explore how our custom software solutions can drive your business forward.",
      primary: "Book a Free Consultation →",
      secondary: "Send a Message",
    },
    aboutPage: {
      badge: "About Devaura",
      heroTitle: "We Engineer High-Impact Software Solutions",
      heroSubtitle:
        "We are a software house passionate about solving real-world business challenges with modern technology, sleek design, and scalable architecture.",
      missionTitle: "Our Mission",
      missionBody:
        "To empower businesses with custom, intelligent, and scalable digital solutions that automate operations, enhance customer experience, and accelerate long-term growth.",
      visionTitle: "Our Vision",
      visionBody:
        "To be the premier digital engineering partner for visionary companies, delivering world-class software that sets industry standards for quality and performance.",
      principlesTitle: "Our Core Principles",
      principlesSubtitle: "The foundational standards guiding everything we build.",
      principles: [
        {
          title: "Client-First Problem Solving",
          body: "We listen, investigate, and align technology precisely with your business goals rather than applying cookie-cutter templates.",
        },
        {
          title: "Clean Architecture & Scalability",
          body: "Every product is built with robust architectural foundations ready to scale to millions of users without rewrites.",
        },
        {
          title: "Security & Reliability by Design",
          body: "Data encryption, zero-trust security, and high-availability engineering are embedded into every layer from day one.",
        },
        {
          title: "Transparency & Total Ownership",
          body: "Clear communication, timely milestones, comprehensive documentation, and complete ownership of code and assets.",
        },
      ],
    },
    servicesPage: {
      heroTitle: "End-to-End Software Services",
      heroSubtitle:
        "Comprehensive engineering capabilities to take your business from vision to market leadership.",
      ctaTitle: "Need a Custom Solution for Your Business?",
      ctaSubtitle:
        "Schedule a free 30-minute discovery session with our technical leads to discuss your scope and budget.",
      ctaButton: "Get Free Consultation →",
    },
    contactPage: {
      heroTitle: "Let's Build Your Vision Together",
      heroSubtitle:
        "Have a project in mind, need technical consultation, or want to modernize your current systems? Our engineering team is ready to assist.",
      consultCardTitle: "Schedule a Free Consultation",
      consultCardBody:
        "Book a direct 30-minute consultation with our software architects to review your technical requirements and timeline.",
      consultCardButton: "Schedule Call Now",
      directCardTitle: "Direct Inquiries",
      directCardBody: "Reach out directly via email or connect with our team.",
      formTitle: "Send Us a Project Inquiry",
      formNameLabel: "Full Name",
      formNamePlaceholder: "Your full name",
      formCompanyLabel: "Company / Organization",
      formCompanyPlaceholder: "Your company name",
      formEmailLabel: "Work Email",
      formEmailPlaceholder: "name@company.com",
      formServiceLabel: "Project Type",
      serviceOptions: [
        "Web & Mobile Application",
        "Custom Business System / ERP",
        "AI-Powered Solution",
        "API & System Integration",
        "Cloud & DevOps Architecture",
        "Other / General Inquiry",
      ],
      formMessageLabel: "Project Details & Goals",
      formMessagePlaceholder: "Tell us about your project, timeline, and key requirements...",
      formSubmit: "Send Project Inquiry",
      formSuccess:
        "Thank you! Your message has been received. Our engineering team will review your inquiry and get back to you within 24 hours.",
    },
    footer: {
      tagline:
        "Specialized software house building modern, scalable, and reliable digital solutions for businesses of all sizes.",
      companyHeading: "Company",
      servicesHeading: "Services",
      contactHeading: "Contact",
      rights: "All rights reserved.",
      locations: "Cairo, Egypt",
    },
  },
  ar: {
    meta: {
      siteName: "ديف أورا",
      companySuffix: "بيت برمجيات وحلول رقمية متكاملة",
      homeTitle: "ديف أورا — حلول برمجية ورقمية حديثة وموثوقة",
      homeDescription:
        "بيت برمجيات متخصص في بناء حلول رقمية حديثة، قابلة للتوسع وموثوقة: تطبيقات الويب والموبايل، الأنظمة الإدارية، حلول الذكاء الاصطناعي والربط بين الأنظمة.",
      aboutTitle: "عن ديف أورا — بيت برمجيات وابتكار رقمي",
      aboutDescription:
        "تعرف على ديف أورا: نحول احتياجات الشركات إلى حلول برمجية عملية وعالية الجودة تزيد من الكفاءة وتدعم نمو الأعمال.",
      servicesTitle: "خدماتنا — تطبيقات، ذكاء اصطناعي وأنظمة أعمال متخصصة | ديف أورا",
      servicesDescription:
        "تطوير برمجيات متكامل وشامل: تطبيقات الويب والموبايل، أنظمة ERP و CRM، حلول الذكاء الاصطناعي، وواجهات الربط البرمجي APIs.",
      contactTitle: "تواصل مع ديف أورا — ابدأ مشروعك البرمجي",
      contactDescription:
        "تواصل مع فريق ديف أورا. احصل على استشارة مجانية لمشروعك وناقش متطلباتك التقنية مع خبرائنا الهندسيين.",
    },
    ticker: "نبتكر حلول المستقبل البرمجية · ويب وموبايل · ذكاء اصطناعي · أنظمة أعمال متكاملة",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      contact: "تواصل معنا",
      cta: "احجز استشارة",
      langSwitch: "English",
      themeToggle: "تبديل المظهر",
    },
    hero: {
      badge: "بيت برمجيات وحلول رقمية متكاملة",
      titleLine1: "حلول رقمية حديثة،",
      titleLine2: "قابلة للتوسع وموثوقة لكافة الأعمال",
      description:
        "نحن بيت برمجيات متخصص في بناء حلول رقمية حديثة وموثوقة للشركات من مختلف الأحجام. من الفكرة وحتى الإطلاق، نقدم منتجات برمجية آمنة وعالية الجودة تدعم نمو أعمالك وأتمتة عملياتك.",
      ctaPrimary: "ابدأ مشروعك الآن",
      ctaSecondary: "استكشف خدماتنا ↓",
      stats: [
        { value: "+50", label: "مشروعاً تم تسليمه بنجاح" },
        { value: "99.9%", label: "معدل استقرار وموثوقية الأنظمة" },
        { value: "100%", label: "رضا العملاء والشركاء" },
      ],
    },
    techMarquee: {
      label: "التقنيات والأطر البرمجية التي نتقنها",
    },
    intro: {
      title: "نحوّل رؤية أعمالك إلى حلول برمجية عملية ومؤثرة.",
      description:
        "يركز فريقنا على الفهم العميق للاحتياجات الدقيقة لكل عميل وتحويلها إلى حلول برمجية عملية وعالية الجودة ترفع الكفاءة التشغيلية، تؤتمت العمليات وتدعم استدامة النمو التجاري.",
    },
    audiences: {
      eyebrow: "الفئات التي نخدمها",
      title: "حلول مصممة لمختلف أحجام الأعمال",
      subtitle:
        "سواء كنت تطلق فكرة جديدة أو تطور نظاماً قائماً لشركة كبرى، فلدينا مسار مخصص لنجاحك.",
      cards: [
        {
          tag: "الشركات الناشئة و MVPs",
          tagClass: "bg-primary/15 text-accent",
          title: "من الفكرة إلى الإطلاق السريع",
          body: "تسريع إطلاق منتجك بنماذج أولية قوية (MVP)، وهندسة برمجية حديثة قابلة للتوسع لاستقبال أولى شرائح المستخدمين.",
        },
        {
          tag: "الشركات سريعة النمو",
          tagClass: "bg-success/15 text-success",
          title: "التوسع دون اختناقات تشغيلية",
          body: "تحديث الأنظمة القديمة، أتمتة الإجراءات الداخلية، والتعامل مع النمو المتسارع في حركة البيانات دون انقطاع.",
        },
        {
          tag: "المؤسسات والشركات الكبرى",
          tagClass: "bg-warning/15 text-warning",
          title: "أنظمة مخصصة وربط شامل",
          body: "برمجيات مخصصة بالكامل لإدارة الأعمال (ERP/CRM)، ربط آمن بين الأنظمة عبر APIs وبنية تحتية سحابية متقدمة.",
        },
      ],
    },
    servicesSection: {
      eyebrow: "قدراتنا البرمجية",
      title: "خدمات برمجية شاملة ومتكاملة",
      subtitle: "دورة تطوير متكاملة من التخطيط والتصميم وحتى الإطلاق والصيانة.",
      cards: [
        {
          title: "تطبيقات الويب والموبايل",
          body: "تطبيقات ويب متطورة وفائقة السرعة، وتطبيقات هواتف ذكية (iOS و Android) بتجربة مستخدم متميزة وأداء استثنائي.",
          features: [
            "تطبيقات ويب Next.js و React",
            "تطبيقات هواتف (Flutter / React Native)",
            "سرعة فائقة وتهيئة كاملة لمحركات البحث",
          ],
        },
        {
          title: "الأنظمة الإدارية المخصصة و ERP",
          body: "برمجيات مخصصة لإدارة العمليات التشغيلية، تشمل أنظمة ERP، إدارة علاقات العملاء (CRM)، المخازن وأتمتة المهام اليومية.",
          features: [
            "أتمتة مخصصة لمسارات العمل",
            "لوحات تحكم وتقارير متقدمة",
            "قواعد بيانات قابلة للتوسع والأمان",
          ],
        },
        {
          title: "حلول الذكاء الاصطناعي والأتمتة",
          body: "دمج الذكاء الاصطناعي التوليدي، الوكلاء الأذكياء (AI Agents)، وأدوات معالجة البيانات التي تمنح أعمالك ميزة تنافسية حقيقية.",
          features: [
            "أتمتة ذكية للمهام المتكررة",
            "مساعدين ومحادثات ذكية متطورة",
            "تحليلات تنبؤية للبيانات والقرارات",
          ],
        },
        {
          title: "واجهات APIs والربط بين الأنظمة",
          body: "ربط سلس وموثوق بين مختلف منصاتك وأدواتك، بوابات الدفع الإلكتروني، وأنظمة الجهات الخارجية عبر واجهات برمجية آمنة.",
          features: [
            "تصميم واجهات REST و GraphQL",
            "بوابات الدفع والرسائل النصية",
            "تحديث وربط الأنظمة القديمة",
          ],
        },
        {
          title: "الحوسبة السحابية والبنية التحتية",
          body: "هندسة سحابية عالية الاستقرار على AWS و GCP و Azure مع أتمتة عمليات النشر (CI/CD) ومراقبة مستمرة للأداء.",
          features: [
            "ترحيل وتأمين الأنظمة السحابية",
            "تهيئة Docker و Kubernetes",
            "خطوط نشر مستمر بدون توقف",
          ],
        },
        {
          title: "تصميم تجربة وواجهة المستخدم UI/UX",
          body: "تصميم واجهات رقمية جذابة وبديهية تركز على راحة المستخدم وتضمن تحويل الزوار إلى عملاء دائمين.",
          features: [
            "دراسة سلوك المستخدم وبناء النماذج",
            "أنظمة تصميم رقمية موحدة",
            "واجهات تركز على معدلات التحويل",
          ],
        },
      ],
    },
    whyUs: {
      eyebrow: "لماذا تختارنا؟",
      title: "من الفكرة إلى الإطلاق، بأعلى معايير الإتقان",
      subtitle: "نجمع بين القوة الهندسية والفهم التجاري العميق لأهدافك.",
      cards: [
        {
          number: "01.",
          title: "منهجية تركز على نتائج الأعمال",
          body: "لا نكتفي بكتابة الأكواد، بل نحلل نموذج عملك بدقة لبناء برمجيات تحقق عائداً حقيقياً على الاستثمار وتختصر الوقت والجهد.",
          points: [
            "تحليل تفصيلي للمتطلبات",
            "أتمتة العمليات ورفع الإنتاجية",
            "خطط تنفيذ واضحة وشفافة",
          ],
        },
        {
          number: "02.",
          title: "تقنيات حديثة وجودة لا تقبل المساومة",
          body: "نعتمد أحدث الأطر البرمجية، واختبارات الجودة المؤتمتة، وأفضل ممارسات الأمان السيبراني لضمان برمجيات آمنة وسريعة ومستدامة.",
          points: [
            "أكواد نظيفة وقابلة للتطوير المستقبلي",
            "أمان وحماية بمستويات مؤسسية",
            "أداء فائق واستجابة لحظية",
          ],
        },
      ],
    },
    process: {
      eyebrow: "منهجية العمل",
      title: "مسار تطوير واضح ومنظم",
      subtitle: "خطوات مدروسة من الفكرة الأولى وحتى تشغيل النظام في بيئة الإنتاج.",
      steps: [
        {
          step: "01",
          title: "الاستكشاف والتحليل",
          body: "ندرس أهدافك ونحدد نطاق العمل والمتطلبات التقنية بدقة لوضع خارطة طريق مثالية.",
        },
        {
          step: "02",
          title: "التصميم وهندسة النظام",
          body: "نصمم واجهات تفاعلية وهيكلية برمجية متينة قبل البدء في مرحلة البرمجة الفعلية.",
        },
        {
          step: "03",
          title: "التطوير البرمجي الرشيق",
          body: "تطوير سريع على مراحل مع عروض تجريبية دورية والتزام بأعلى معايير جودة الكود.",
        },
        {
          step: "04",
          title: "الإطلاق السحابي والدعم",
          body: "إطلاق سلس، تسليم كامل للوثائق، وتوفير دعم فني وصيانة استباقية مستمرة.",
        },
      ],
    },
    testimonial: {
      eyebrow: "قصص النجاح",
      title: "ماذا يقول شركاؤنا",
      quote:
        "نجحت ديف أورا في تطوير نظام إداري مخصص لشركتنا ساهم في تقليص وقت معالجة المعاملات بنسبة تجاوزت 60%. قدرتهم على فهم متطلبات العمل وتحويلها إلى برمجيات سهلة وموثوقة هي سر تميزهم الحقيقي.",
      author: "أيمن اللوز",
      role: "رائد أعمال ومدير منتجات رقمية",
    },
    cta: {
      title: "جاهز لبناء حل رقمي متميز لأعمالك؟",
      subtitle:
        "دعنا نناقش متطلبات مشروعك وكيف يمكن لحلولنا البرمجية المخصصة أن تدفع أعمالك إلى آفاق أوسع.",
      primary: "احجز استشارة مجانية لمشروعك ←",
      secondary: "أرسل لنا رسالة",
    },
    aboutPage: {
      badge: "عن ديف أورا",
      heroTitle: "نهندس حلولاً برمجية تصنع الفارق الحقيقي",
      heroSubtitle:
        "نحن بيت برمجيات شغوف بحل تحديات الأعمال المعاصرة باستخدام أحدث التقنيات والتصاميم العصرية والبنى البرمجية القابلة للتوسع.",
      missionTitle: "رسالتنا",
      missionBody:
        "تمكين الشركات والمؤسسات من خلال حلول رقمية مخصصة وذكية تؤتمت العمليات، ترتقي بتجربة العملاء وتسرع وتيرة النمو المستدام.",
      visionTitle: "رؤيتنا",
      visionBody:
        "أن نكون الشريك التقني الرائد للشركات الطموحة في المنطقة، عبر تقديم برمجيات عالمية المستوى تضع معايير جديدة للجودة والأداء.",
      principlesTitle: "مبادئنا الهندسية",
      principlesSubtitle: "المعايير الراسخة التي تحكم كل قرار تقني نتخذه.",
      principles: [
        {
          title: "التركيز على القيمة الفعلية للعميل",
          body: "نستمع بعناية ونبتكر حلولاً مفصلة خصيصاً لتحقيق أهدافك بدلاً من تقديم حلول جاهزة غير ملائمة.",
        },
        {
          title: "بنية برمجية نظيفة وقابلة للنمو",
          body: "نبني كل منتج على أسس برمجية متينة ومستقرة تتيح التوسع لملايين المستخدمين بسلاسة تامة.",
        },
        {
          title: "الأمان والموثوقية كأولوية قصوى",
          body: "تشفير البيانات، سياسات الأمان المتقدمة، والاستقرار العالي مدمجة في صميم كل طبقة برمجية.",
        },
        {
          title: "الشفافية والمسؤولية الكاملة",
          body: "تواصل مستمر، مواعيد تسليم دقيقة، توثيق شامل وملكية كاملة لجميع الأكواد والبرمجيات.",
        },
      ],
    },
    servicesPage: {
      heroTitle: "خدمات برمجية شاملة ومتكاملة",
      heroSubtitle: "إمكانيات تقنية متقدمة تقود فكرة مشروعك إلى الريادة في السوق.",
      ctaTitle: "هل تبحث عن نظام برمجي مخصص لشركتك؟",
      ctaSubtitle:
        "احجز جلسة استشارية مجانية لمدة 30 دقيقة مع مستشارينا التقنيين لمناقشة المتطلبات والميزانية.",
      ctaButton: "احصل على استشارتك المجانية ←",
    },
    contactPage: {
      heroTitle: "لنبدأ في بناء مشروعك الرقمي",
      heroSubtitle:
        "سواء كان لديك فكرة لمشروع جديد، أو ترغب في استشارة تقنية، أو تطوير أنظمتك القائمة، فريقنا الهندسي جاهز للمساعدة.",
      consultCardTitle: "حجز جلسة استشارة مجانية",
      consultCardBody:
        "احجز مكالمة مباشرة لمدة 30 دقيقة مع مهندسينا لمناقشة متطلبات مشروعك التقنية والجدول الزمني.",
      consultCardButton: "احجز الموعد الآن",
      directCardTitle: "تواصل مباشر",
      directCardBody: "يمكنك مراسلتنا مباشرة عبر البريد الإلكتروني أو متابعتنا على وسائل التواصل.",
      formTitle: "أرسل تفاصيل مشروعك",
      formNameLabel: "الاسم الكامل",
      formNamePlaceholder: "اكتب اسمك الكامل",
      formCompanyLabel: "اسم الشركة / المؤسسة",
      formCompanyPlaceholder: "اكتب اسم شركتك",
      formEmailLabel: "البريد الإلكتروني للعمل",
      formEmailPlaceholder: "name@company.com",
      formServiceLabel: "نوع الخدمة المطلوبة",
      serviceOptions: [
        "تطبيق ويب أو تطبيق موبايل",
        "نظام إداري مخصص / ERP",
        "حلول الذكاء الاصطناعي والأتمتة",
        "واجهات APIs والربط بين الأنظمة",
        "البنية التحتية والحوسبة السحابية",
        "أخرى / استفسار عام",
      ],
      formMessageLabel: "تفاصيل المشروع وأهدافه",
      formMessagePlaceholder: "حدثنا عن فكرة المشروع، المتطلبات الرئيسية والجدول الزمني المتوقع...",
      formSubmit: "إرسال تفاصيل المشروع",
      formSuccess:
        "شكراً لك! تم استلام رسالتك بنجاح. سيقوم فريقنا الهندسي بدراسة المتطلبات والتواصل معك خلال 24 ساعة.",
    },
    footer: {
      tagline:
        "بيت برمجيات متخصص في بناء وتطوير الحلول الرقمية الحديثة، القابلة للتوسع والموثوقة لكافة أحجام الأعمال.",
      companyHeading: "الشركة",
      servicesHeading: "الخدمات",
      contactHeading: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
      locations: "القاهرة، مصر",
    },
  },
};

export const techStackList = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "Flutter",
  "React Native",
  "OpenAI & LLMs",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Kubernetes",
  "AWS",
  "Google Cloud",
  "GraphQL",
  "Redis",
  "Tailwind CSS",
];
