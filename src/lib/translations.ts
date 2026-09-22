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
      badge: "Custom Software · AI · ERP · Digital Products",
      titleLine1: "Software that turns complex operations",
      titleLine2: "into real business growth.",
      description:
        "We build custom web, mobile, ERP, and AI systems that automate workflows, connect your tools, and give your team the visibility to grow with confidence.",
      ctaPrimary: "Book a Discovery Call",
      ctaSecondary: "Explore Our Services",
      stats: [
        { value: "50+", label: "Projects Delivered" },
        { value: "95%+", label: "Client Retention Rate" },
        { value: "< 2 Hours", label: "Avg. Support Response Time" },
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
    testimonialsSection: {
      eyebrow: "Client Social Proof",
      title: "Trusted by Innovators & Enterprise Leaders",
      subtitle: "See how our engineering solutions empower organizations across key industries.",
      items: [
        {
          quote:
            "DevAura transformed our business operations with a custom enterprise system that cut manual processing time by over 60%. Their ability to understand business requirements and translate them into intuitive, reliable software is unmatched.",
          author: "Aymen Ellouze",
          role: "Product Director & SaaS Entrepreneur",
          company: "TechProduct Solutions",
          sector: "SaaS & Tech",
          avatar: "/avatars/aymen-ellouze.webp",
        },
        {
          quote:
            "The legal ERP and AI-powered document search system built by DevAura revolutionized how our legal team accesses case archives and client contracts. It saved us hundreds of manual research hours.",
          author: "Dr. Abdulaziz Al-Fahid",
          role: "Managing Partner",
          company: "Smart Law ERP & Legal Group",
          sector: "Legal & Corporate",
          avatar: "/avatars/abdulaziz-al-fahid.webp",
        },
        {
          quote:
            "Connecting 25+ Saudi universities and managing thousands of graduation projects required scalable architecture. DevAura delivered Saudi GradeHub with 100% uptime and exceptional performance during peak cycles.",
          author: "Dr. Khaled Al-Shammari",
          role: "Academic Innovation Director",
          company: "Saudi GradeHub Portal",
          sector: "Education & EdTech",
          avatar: "/avatars/khaled-al-shammari.webp",
        },
        {
          quote:
            "DevAura built a high-performance corporate portal and field inspection tracking system for our infrastructure projects. Their punctuality, code quality, and engineering standards are top tier.",
          author: "Eng. Mamdouh El-Sayed",
          role: "Chairman of the Board",
          company: "Red Sea Contracting & Road Paving Co.",
          sector: "Infrastructure & Contracting",
          avatar: "/avatars/mamdouh-el-sayed.webp",
        },
        {
          quote:
            "The custom pharmacy management & POS system developed by DevAura transformed our daily operations in Qena. Tracking medication stock, expiry dates, and sales has become seamless, ultra-fast, and zero-error.",
          author: "Dr. Mohamed Mahmoud Abdel Fattah",
          role: "Founder & Lead Pharmacist",
          company: "Dr. Mohamed Abdel Fattah Pharmacy (Qena)",
          sector: "Healthcare & Pharmacy",
          avatar: "/avatars/mohamed-abdel-fattah.webp",
        },
      ],
    },
    freeConsultation: {
      eyebrow: "Risk-Free Discovery",
      title: "Free 24-Hour System Analysis & Consultation",
      subtitle:
        "Worried about costs or technical ambiguity? We sign a Non-Disclosure Agreement (NDA) before diving into your project details.",
      ndaBadge: "🔒 Official Non-Disclosure Agreement (NDA) Guarantee",
      steps: [
        {
          num: "01",
          title: "Request Consultation",
          desc: "Share your high-level project vision with zero financial commitment.",
        },
        {
          num: "02",
          title: "Sign NDA Agreement",
          desc: "We sign an official NDA protecting your IP, idea, and proprietary data.",
        },
        {
          num: "03",
          title: "Technical Discovery",
          desc: "Our software architects analyze your requirements, tech stack, and workflow.",
        },
        {
          num: "04",
          title: "Detailed Proposal in 24h",
          desc: "Receive a comprehensive technical roadmap, timeline, and exact scope within 24 hours.",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Everything You Need to Know Before Starting",
      subtitle: "Clear answers to your engineering, IP ownership, support, and timeline questions.",
      items: [
        {
          q: "How long does it typically take to build a custom web app or ERP system?",
          a: "Timelines depend on project complexity. An MVP or focused web application usually takes 3 to 6 weeks, while a comprehensive custom ERP/CRM system takes 8 to 14 weeks. We provide clear milestone timelines before coding begins.",
        },
        {
          q: "Will our company own 100% of the source code and intellectual property (IP)?",
          a: "Yes, absolutely. Upon final milestone delivery, 100% of the source code, repository rights, database schemas, and intellectual property belong entirely to your company under our formal contract.",
        },
        {
          q: "What technical support and maintenance mechanisms do you offer after launch?",
          a: "We provide 30 to 90 days of complementary post-launch support with every project. Afterwards, we offer flexible SLA maintenance agreements covering server uptime, security patches, feature updates, and technical assistance.",
        },
        {
          q: "How do you ensure data security and privacy during development?",
          a: "We implement industry-grade security protocols including data encryption in transit & at rest, role-based access control (RBAC), OWASP compliance, and strict NDA confidentiality protocols from day one.",
        },
        {
          q: "Can the system be upgraded or expanded in the future without rebuilding?",
          a: "Yes. All our solutions are architected modularly with clean code practices, microservices/modular structures, and scalable APIs, allowing future developers or teams to add new features effortlessly without rewrites.",
        },
      ],
    },
    cta: {
      title: "Ready to Build Something Extraordinary?",
      subtitle:
        "Let's discuss your project requirements and explore how our custom software solutions can drive your business forward.",
      primary: "Book a Free Consultation →",
      secondary: "Send a Message",
    },
    aboutPage: {
      badge: "How We Think",
      heroTitle: "We build technology around real business challenges.",
      heroSubtitle:
        "DevAura helps startups and organizations turn complex requirements into secure, scalable digital systems. We combine product thinking, clean engineering, and practical delivery to create software that people can actually use.",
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
      heroBadge: "Our Capabilities",
      heroTitle: "From business idea to reliable digital system.",
      heroSubtitle:
        "We bring product strategy, engineering, AI, and cloud expertise together to build systems that solve real operational problems.",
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
        "DevAura is a specialized software house engineering modern, high-performance web & mobile applications, custom enterprise ERP/CRM systems, and AI-powered digital solutions for forward-thinking organizations.",
      companyHeading: "Navigation",
      servicesHeading: "Core Solutions",
      techHeading: "Tech Stack",
      contactHeading: "Direct Contact",
      guaranteeTitle: "100% IP & NDA Protected",
      guaranteeSub: "Full source code ownership with strict confidentiality.",
      rights: "All rights reserved. DevAura Tech Co.",
      phone: "+201062437507",
      locations: "Cairo, Egypt • KSA & Gulf Support",
      links: {
        home: "Home Overview",
        about: "About & Engineering Mission",
        services: "Services & Capabilities",
        contact: "Contact & Consultation",
      },
      servicesList: [
        "Web & Mobile App Engineering",
        "Enterprise ERP & CRM Systems",
        "AI Agents & LLM Integration",
        "APIs & Microservices Integration",
        "Cloud & DevOps Infrastructure",
      ],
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
      badge: "برمجيات مخصصة · ذكاء اصطناعي · ERP · منتجات رقمية",
      titleLine1: "نحوّل العمليات المعقدة",
      titleLine2: "إلى برمجيات تصنع نموًا حقيقيًا.",
      description:
        "نبني أنظمة ويب وموبايل وERP وحلول ذكاء اصطناعي مخصصة تساعد الشركات على أتمتة عملياتها وربط أدواتها واتخاذ قرارات أفضل بثقة.",
      ctaPrimary: "احجز جلسة اكتشاف",
      ctaSecondary: "استكشف خدماتنا",
      stats: [
        { value: "+50", label: "أنظمة ومشروعاً مُسلماً" },
        { value: "+15", label: "شراكة تقنية مستمرة" },
        { value: "< ساعتين", label: "متوسط سرعة استجابة الدعم" },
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
          tag: "الشركات الناشئة (Startups & MVPs)",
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
          body: "نعتمد أحدث الأطر البرمجية، وااختبارات الجودة المؤتمتة، وأفضل ممارسات الأمان السيبراني لضمان برمجيات آمنة وسريعة ومستدامة.",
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
    testimonialsSection: {
      eyebrow: "آراء وشركاء النجاح",
      title: "ثقة راسخة من مؤسسين وقادة أعمال",
      subtitle: "تعرف على انطباعات عملائنا في قطاعات التكنولوجيا، القانون، التعليم، والمقاولات.",
      items: [
        {
          quote:
            "نجحت ديف أورا في تطوير نظام إداري مخصص لشركتنا ساهم في تقليص وقت معالجة المعاملات بنسبة تجاوزت 60%. قدرتهم على فهم متطلبات العمل وتحويلها إلى برمجيات سهلة وموثوقة هي سر تميزهم الحقيقي.",
          author: "أيمن اللوز",
          role: "رائد أعمال ومدير منتجات رقمية",
          company: "TechProduct Solutions",
          sector: "التكنولوجيا والبرمجيات",
          avatar: "/avatars/aymen-ellouze.webp",
        },
        {
          quote:
            "نظام إدارة القضايا والبحث الذكي في المستندات الذي طورته ديف أورا أحدث نقلة نوعية في سرعة الوصول لأرشيف العقود والقضايا. دقة البحث بالذكاء الاصطناعي مذهلة ووفرت عشرات الساعات.",
          author: "د. عبد العزيز الفهيد",
          role: "الشريك التنفيذي",
          company: "مجموعة Smart Law القانونية",
          sector: "القطاع القانوني والمؤسسي",
          avatar: "/avatars/abdulaziz-al-fahid.webp",
        },
        {
          quote:
            "ربط 25 جامعة سعودية وتوثيق مشاريع التخرج كان تحدياً تقنياً كبيراً، لكن فريق ديف أورا سلم المنظومة بأعلى أداء وأمان سحابي دون أي انقطاع خلال فترات الضغط العالي.",
          author: "د. خالد الشمري",
          role: "مشرف المنظومة الأكاديمية",
          company: "منصة Saudi GradeHub الوطنية",
          sector: "التعليم والتكنولوجيا التعليمية",
          avatar: "/avatars/khaled-al-shammari.webp",
        },
        {
          quote:
            "البوابة الرقمية ونظام متابعة المشاريع الميدانية ساعدانا في استعراض سابقة أعمالنا أمام الجهات الحكومية والشركاء بشكل متميز وعملي، الالتزام بالمواعيد والجودة كان ممتازاً.",
          author: "م. ممدوح السيد",
          role: "رئيس مجلس الإدارة",
          company: "شركة البحر الأحمر للمقاولات العامة ورصف الطرق",
          sector: "المقاولات والبنية التحتية",
          avatar: "/avatars/mamdouh-el-sayed.webp",
        },
        {
          quote:
            "نظام إدارة الصيدلية ونقاط البيع والمخزون المخصص الذي طورته لنا ديف أورا أحدث فارقاً كبيراً في سرعة العمل ودقة متابعة الأدوية والمبيعات اليومية بكل سهولة وبدون أي أخطاء.",
          author: "د. محمد محمود عبد الفتاح",
          role: "طبيب صيدلي ومؤسس الصيدلية",
          company: "صيدلية د. محمد عبد الفتاح — بقنا",
          sector: "الرعاية الصحية والصيدلة",
          avatar: "/avatars/mohamed-abdel-fattah.webp",
        },
      ],
    },
    freeConsultation: {
      eyebrow: "استشارة وبدء مرن",
      title: "استشارة مجانية لتحليل متطلبات نظامك خلال 24 ساعة",
      subtitle:
        "هل تتخوف من غموض التكلفة أو حساسية الفكرة؟ نوقع اتفاقية سرية معلومات (NDA) رسمية لحماية بياناتك قبل البدء في التفاصيل.",
      ndaBadge: "🔒 ضمان توقيع اتفاقية عدم افصاح وسرية معلومات (NDA) رسمية",
      steps: [
        {
          num: "01",
          title: "طلب استشارة بدون التزام",
          desc: "شاركنا رؤية مشروعك الأولية وسيقوم مهندسونا بالتواصل معك مباشرة.",
        },
        {
          num: "02",
          title: "توقيع اتفاقية NDA",
          desc: "نوقع اتفاقية حفظ سرية رسمية لحماية فكرتك وملكيتك الفكرية وبياناتك.",
        },
        {
          num: "03",
          title: "التحليل الفني والهندسي",
          desc: "دراسة شاملة لمتطلبات النظام، البنية التحتية والميزات المطلوبة.",
        },
        {
          num: "04",
          title: "استلام العرض خلال 24 ساعة",
          desc: "احصل على خطة عمل تقنية كاملة بالجدول الزمني والتكلفة المحددة مجاناً.",
        },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "كل ما تحتاج معرفته قبل البدء معنا",
      subtitle: "إجابات شفافة ومباشرة على أكثر الاستفسارات شيوعاً حول التطوير، الملكية، والدعم.",
      items: [
        {
          q: "كم يستغرق بناء تطبيق أو نظام ERP عادةً؟",
          a: "تعتمد المدة على نطاق وتعقيد المشروع. عادة ما يستغرق بناء تطبيق ويب أو MVP من 3 إلى 6 أسابيع، بينما تستغرق الأنظمة الإدارية الشاملة (ERP/CRM) من 8 إلى 14 أسبوعاً. نحدد خطة زمنية واضحة ومرحلية قبل بدء التنفيذ.",
        },
        {
          q: "هل الكود المصدري (Source Code) والملكية الفكرية تكون ملكاً للعميل بعد التسليم؟",
          a: "نعم 100%. عند اكتمال المشروع وتحديث المستحقات، تنتقل جميع حقوق الملكية الفكرية والكود المصدري (Source Code) وقواعد البيانات والمستودعات بالكامل لملكية شركتك بموجب العقد الرسمي.",
        },
        {
          q: "ما هي آليات الدعم الفني والصيانة بعد الإطلاق؟",
          a: "نقدم فترة ضمان ودعم فني مجاني تتراوح بين 30 إلى 90 يوماً بعد الإطلاق. كما نوفر عقود صيانة ودعم فني مرنة (SLA) تضمن استقرار السيرفرات، تحديثات الأمان، وإضافة الميزات الجديدة.",
        },
        {
          q: "كيف تضمنون أمان النظام وحماية البيانات؟",
          a: "نتبع أعلى معايير الأمان البرمجي وتشفير البيانات (In-Transit & At-Rest)، مع تطبيق صلاحيات الوصول (RBAC)، ومعايير OWASP للسلامة، وتوقيع اتفاقيات NDA صارمة لحماية معلوماتك.",
        },
        {
          q: "هل يمكن التحديث والإضافة على النظام مستقبلاً دون إعادة بنائه؟",
          a: "بالتأكيد. جميع برمجياتنا تُبنى بهيكلية حديثة ومنظمة (Clean Architecture & Modular APIs)، مما يسمح بالتوسع وتطوير ميزات جديدة في المستقبل بسلاسة تامة ودون الحاجة لإعادة كتابة النظام.",
        },
      ],
    },
    cta: {
      title: "جاهز لبناء حل رقمي متميز لأعمالك؟",
      subtitle:
        "دعنا نناقش متطلبات مشروعك وكيف يمكن لحلولنا البرمجية المخصصة أن تدفع أعمالك إلى آفاق أوسع.",
      primary: "احجز استشارة مجانية لمشروعك ←",
      secondary: "أرسل لنا رسالة",
    },
    aboutPage: {
      badge: "كيف نعمل",
      heroTitle: "نبني التكنولوجيا حول تحديات العمل الحقيقية.",
      heroSubtitle:
        "تساعد DevAura الشركات الناشئة والمؤسسات على تحويل المتطلبات المعقدة إلى أنظمة رقمية آمنة وقابلة للتوسع. نجمع بين فهم المنتج والهندسة النظيفة والتنفيذ العملي لبناء برمجيات يمكن للناس استخدامها فعليًا.",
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
      heroBadge: "خدماتنا",
      heroTitle: "من فكرة العمل إلى نظام رقمي موثوق.",
      heroSubtitle:
        "نجمع بين استراتيجية المنتج والهندسة والذكاء الاصطناعي والخبرات السحابية لبناء أنظمة تحل مشاكل التشغيل الحقيقية.",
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
        "ديف أورا هو بيت برمجيات متخصص في تطوير وبناء تطبيقات الويب والموبايل الحديثة، الأنظمة الإدارية المؤسسية ERP/CRM المخصصة، وحلول الذكاء الاصطناعي عالية الكفاءة والموثوقية.",
      companyHeading: "التنقل السريع",
      servicesHeading: "حلولنا البرمجية",
      techHeading: "التقنيات المستخدمة",
      contactHeading: "التواصل المباشر",
      guaranteeTitle: "حماية 100% لاتفاقيات NDA وIP",
      guaranteeSub: "ملكية فكرية وكود مصدري كلي للعميل.",
      rights: "جميع الحقوق محفوظة. شركة ديف أورا تيك.",
      locations: "القاهرة، جمهورية مصر العربية • دعم الخليج والمملكة العربية السعودية",
      phone: "+201062437507",
      links: {
        home: "الصفحة الرئيسية",
        about: "عن ديف أورا ورسالتنا",
        services: "الخدمات والحلول الرقمية",
        contact: "التواصل وطلب استشارة",
      },
      servicesList: [
        "تطوير تطبيقات الويب والموبايل",
        "أنظمة إدارة الشركات ERP & CRM",
        "حلول ونماذج الذكاء الاصطناعي",
        "ربط البرمجيات والـ APIs",
        "البنية السحابية وDevOps",
      ],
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
