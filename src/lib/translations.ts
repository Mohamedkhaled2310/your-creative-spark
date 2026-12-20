export type Language = "ar" | "en";
export type Theme = "dark" | "light";

export const SEO_KEYWORDS = {
  en: "software house, software house in egypt, software house egypt, best software house, top software house cairo, software company, custom software development, web development company, mobile app development, full-stack developers, React development, Next.js, Flutter apps, React Native, iOS and Android apps, Laravel development, Python development, Node.js, TypeScript, PostgreSQL, MySQL, MongoDB, n8n automation, SaaS development, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud architecture, AWS, DevOps, coding agency, programming services, hire developers, AI solutions, AI agents, LLM integration, tech consultancy, digital transformation, DevAura, DevAura Tech, software engineering",
  ar: "software house, شركة software house, سوفت وير هاوس, بيت برمجيات, شركات برمجيات في مصر, أفضل software house, شركة برمجة, شركات برمجة, أفضل شركة برمجة, تطوير برمجيات مخصصة, تطوير ويب, تصميم مواقع, برمجة مواقع, تطوير تطبيقات, تطبيقات جوال, تطبيقات موبايل, برمجة تطبيقات اندرويد وايفون, برمجة فلاتر, برمجة React Native, تطوير لارافيل Laravel, قواعد بيانات MySQL و PostgreSQL, قواعد بيانات MongoDB, أتمتة سير العمل n8n, مهندس برمجيات, مبرمج, مطور ويب, حلول ذكاء اصطناعي, روبوتات محادثة, أنظمة ERP, أنظمة CRM, برامج محاسبة وإدارة شركات, أتمتة الأعمال, أنظمة إدارية سحابية, واجهات برمجية APIs, حلول سحابية, DevOps, ديڤ أورا, DevAura, DevAura Tech, حلول تقنية, استشارات برمجية",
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
      siteName: "DevAura",
      companySuffix: "Software House & Digital Solutions",
      homeTitle: "DevAura | Leading Software House & Enterprise Solutions - DevAura Tech",
      homeDescription:
        "DevAura Tech is a premier Software House specializing in custom web applications, mobile apps (iOS & Android), custom business ERP/CRM systems, and AI automation.",
      aboutTitle: "About DevAura | Software House & Digital Innovation - DevAura Tech",
      aboutDescription:
        "Learn about DevAura: A high-performance software house transforming complex business challenges into scalable, reliable digital systems.",
      servicesTitle: "Services | Web, Mobile, AI & Custom Systems - DevAura Tech",
      servicesDescription:
        "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations.",
      contactTitle: "Contact DevAura | Start Your Project - DevAura Tech",
      contactDescription:
        "Get in touch with DevAura. Book a free project consultation or discuss your software requirements with our expert team.",
      portfolioTitle: "DevAura Portfolio | Live Client Case Studies & Production Systems",
      portfolioDescription:
        "Explore DevAura's real-world software portfolio: Custom ERPs, web & mobile applications, AI platforms, and verified live client deployments across Egypt, UAE, and KSA.",
    },
    ticker: "Custom Software Built for Real Business Problems · Web · Mobile · AI · ERP",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      pricing: "Plans",
      portfolio: "Our Work",
      contact: "Contact Us",
      cta: "Book Consultation",
      langSwitch: "العربية",
      themeToggle: "Toggle theme",
    },
    hero: {
      badge: "Leading Software House · Web · Mobile · AI · ERP",
      titleLine1: "Software your team actually uses",
      titleLine2: "built around how your business works.",
      description:
        "We build web apps, mobile apps, ERP systems, and AI tools - all custom to your operations. No templates, no generic solutions. Just software that fits your workflow and grows with you.",
      ctaPrimary: "Book a Free Discovery Call",
      ctaSecondary: "View Our Work",
      stats: [
        { value: "100+", label: "Projects Shipped" },
        { value: "95%+", label: "Clients Who Come Back" },
        { value: "< 2hrs", label: "Support Response Time" },
      ],
    },
    techMarquee: {
      label: "Technologies We Build With",
    },
    intro: {
      title: "We understand your business first, then we build.",
      description:
        "Before writing a single line of code, we spend time understanding how your business actually works - the bottlenecks, the manual steps, the gaps. Then we build software that fixes them. Clean code, real results.",
    },
    audiences: {
      eyebrow: "Who We Work With",
      title: "We've worked with founders, ops teams, and enterprise leads",
      subtitle:
        "At every stage - early idea, rapid growth, or large-scale operations - we adapt to what your team actually needs.",
      cards: [
        {
          tag: "Startups & MVPs",
          tagClass: "bg-primary/15 text-accent",
          title: "Get to market fast, built right",
          body: "We help you ship a real, working product quickly - without shortcuts that cost you later. Clean code from day one means you can actually grow on top of it.",
        },
        {
          tag: "Growing Businesses",
          tagClass: "bg-success/15 text-success",
          title: "Automate what's slowing you down",
          body: "Your team is spending too much time on manual processes. We identify the bottlenecks and build systems that eliminate them - so your people focus on growth, not data entry.",
        },
        {
          tag: "Enterprises & Organizations",
          tagClass: "bg-warning/15 text-warning",
          title: "Replace legacy systems that limit you",
          body: "Old systems that don't talk to each other, can't scale, and require workarounds - we replace or connect them with modern custom software and reliable APIs.",
        },
      ],
    },
    servicesSection: {
      eyebrow: "What We Build",
      title: "Software services from idea to launch",
      subtitle: "We cover everything - design, development, deployment, and support. One team, full ownership.",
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
          body: "Tailor-made software to manage enterprise operations, automate inventory & procurement, and slash overhead costs by up to 35%.",
          features: [
            "Custom workflow & inventory automation",
            "ZATCA E-Invoicing & regional compliance",
            "High-concurrency PostgreSQL / MySQL / MongoDB",
          ],
        },
        {
          title: "AI-Powered Solutions & Automation",
          body: "Intelligent automation, autonomous AI agents (n8n & LLMs), and predictive analytics that give your business an undeniable operational moat.",
          features: [
            "n8n & AI multi-step workflows",
            "Smart enterprise chatbots & virtual assistants",
            "Predictive business intelligence & dashboards",
          ],
        },
        {
          title: "APIs & Regional Payment Integrations",
          body: "Seamless connectivity connecting your systems with major regional payment networks (Mada, KNET, Tabby, Paymob, Fawry) and third-party gateways.",
          features: [
            "Mada, KNET, Tabby, Fawry & Paymob integrations",
            "Secure REST & GraphQL API architectures",
            "Legacy system modernization & sync",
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
        {
          title: "Digital Marketing & Growth",
          body: "Data-driven performance marketing, high-converting paid ad campaigns (Google, Meta, TikTok), and scalable acquisition funnels built to accelerate sales.",
          features: [
            "Paid ads management & targeting",
            "Conversion rate optimization (CRO)",
            "B2B & B2C lead generation funnels",
          ],
        },
        {
          title: "Graphic Design & Brand Identity",
          body: "Cohesive visual identities, brand guidelines, and high-impact digital graphics crafted to command prestige and leave an unforgettable mark in your industry.",
          features: [
            "Logo design & brand style guides",
            "Social media & digital advertising creatives",
            "Corporate profiles & marketing collateral",
          ],
        },
        {
          title: "Content Creation & Copywriting",
          body: "Persuasive sales copywriting and compelling commercial storytelling that captivates your audience, communicates your value, and converts readers into loyal clients.",
          features: [
            "High-converting sales copywriting",
            "Engaging social media posts & reels scripts",
            "SEO web content & technical blogging",
          ],
        },
      ],
    },
    whyUs: {
      eyebrow: "Why DevAura",
      title: "We treat your project like it's our own product",
      subtitle: "We don't just write code to spec. We ask why, push back when needed, and only stop when it actually works.",
      cards: [
        {
          number: "01.",
          title: "We dig into how your business actually works",
          body: "Before touching the keyboard, we study your operations, talk to your team, and map out every friction point. The result: software that solves the right problem.",
          points: [
            "Detailed requirements discovery",
            "Process mapping & automation",
            "Clear scope with no surprises",
          ],
        },
        {
          number: "02.",
          title: "Code you can build on for years",
          body: "We write clean, documented, maintainable code. No shortcuts. No spaghetti. When you want to add features in two years, you won't need to rewrite everything.",
          points: [
            "Readable, well-structured codebases",
            "Security built in from the start",
            "Fast, tested, and ready to scale",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Our Engineering Delivery Process",
      title: "How We Turn Your Idea Into a Scalable Production Platform",
      subtitle: "Transparent, milestone-based Agile delivery designed to eliminate risk and launch on schedule.",
      steps: [
        {
          step: "01",
          title: "Discovery & Signed Mutual NDA",
          body: "We deeply analyze your business workflows, sign a legally enforceable NDA, and define a clear milestone roadmap.",
        },
        {
          step: "02",
          title: "Architecture & Clickable UI/UX Prototype",
          body: "We design high-fidelity interactive prototypes and architect scalable cloud databases so you test every screen before code.",
        },
        {
          step: "03",
          title: "Agile Sprints & Live Weekly Demos",
          body: "Fast 2-week development sprints with live staging deployments. You test tangible progress weekly with zero surprises.",
        },
        {
          step: "04",
          title: "Cloud Launch, 100% Code Handover & 60-Day SLA",
          body: "Zero-downtime deployment, complete Git repository & database access handover, full training, and 60 days of guaranteed live monitoring.",
        },
      ],
    },
    testimonialsSection: {
      eyebrow: "What Our Clients Say",
      title: "Real feedback from real clients",
      subtitle: "From educational platforms in Kuwait to pharmaceutical & contracting giants in Saudi Arabia - here's what they said after working with us.",
      items: [
        {
          quote:
            "On behalf of Yseer Professional Consulting, we extend our sincere thanks and appreciation to the DevAura Tech team. From day one they understood the nature of our work and our professional identity as an accounting and audit firm, and they delivered a website that truly reflects our standing in the market, with a refined design, outstanding speed and attention to the smallest details. We especially valued their commitment to deadlines, transparent communication, and responsiveness to every note. We have already started receiving client inquiries and job applications through the site. A partner we trust and highly recommend.",
          author: "Human Resources Management",
          role: "HR Manager",
          company: "Yseer Professional Consulting",
          sector: "Accounting, Audit & Zakat Advisory 🇸🇦",
          avatar: "",
        },
        {
          quote:
            "Thank you so much engineer for the website, and God willing this won't be our last collaboration! Thank you for the quick responsiveness and support, and I hope you always remain this cooperative. Thank you all!",
          author: "Platform Administration",
          role: "Executive Supervisor",
          company: "Madrasatuna Kuwait Platform",
          sector: "Education & Web Portals 🇰🇼",
          avatar: "",
        },
        {
          quote:
            "Greetings to the team at DevAura Tech! I would love to deeply thank you for your professionalism and swift turnaround on our corporate emails and domain infrastructure. The work turned out flawless and highly organized. Thank you for the continuous follow-up and fast support around the clock. Wishing you continued success!",
          author: "Operations & IT Lead",
          role: "Enterprise Systems",
          company: "PharmaCore Saudi Arabia",
          sector: "Healthcare & Pharma 🇸🇦",
          avatar: "",
        },
        {
          quote:
            "A truly heartfelt thank you to your team. Although I was initially hesitant and lacked trust in online software agencies, you completely changed my mind! DevAura is truly reputable, highly professional, and remarkably patient with changing client requirements. I honestly never expected to receive the platform with this level of quality, elegance, and incredible speed. Big thanks to the whole team, this is definitely not our last collaboration, and I wish you continued growth and success!",
          author: "Project & Procurement Directorate",
          role: "Contracts & Procurement Lead",
          company: "HZ Construction (Hussein Ghazi Al-Zayer Contracting KSA)",
          sector: "General Contracting & Infrastructure 🇸🇦",
          avatar: "",
        },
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
            "The custom enterprise ERP & trade operations system developed by DevAura revolutionized our supply chain. Multi-warehouse tracking, commercial invoicing, and sales pipelines are now seamless and ultra-fast.",
          author: "Mr. Mohamed Mahmoud",
          role: "Managing Director",
          company: "Titan Trade Supplies & Commerce",
          sector: "Commercial Trading & Supplies",
          avatar: "/avatars/mohamed-abdel-fattah.webp",
        },
      ],
    },
    freeConsultation: {
      eyebrow: "No Commitment, No Risk",
      title: "Free Technical Analysis - delivered within 24 hours",
      subtitle:
        "Not sure what it'll cost or how long it'll take? Tell us what you need. We'll analyze it, sign an NDA if required, and send you a clear technical plan - for free.",
      ndaBadge: "Signed mutual NDA before discussing project details",
      steps: [
        {
          num: "01",
          title: "Tell us what you need",
          desc: "Share your project idea. No commitment, no budget discussion yet.",
        },
        {
          num: "02",
          title: "We sign an NDA",
          desc: "If your project involves sensitive details, we sign a formal NDA first.",
        },
        {
          num: "03",
          title: "We analyze your requirements",
          desc: "Our team reviews your system needs, workflows, and technical constraints.",
        },
        {
          num: "04",
          title: "You get a clear plan in 24h",
          desc: "A full technical breakdown: scope, timeline, and cost estimate. Free.",
        },
      ],
    },
    faq: {
      eyebrow: "Common Questions",
      title: "Things people ask before they start",
      subtitle: "Straight answers, no fluff.",
      items: [
        {
          q: "How long does it take to build a web app or ERP system?",
          a: "Depends on scope. A focused web app or MVP is usually 3–6 weeks. A full custom ERP or CRM is typically 8–14 weeks. We give you a detailed breakdown before anything starts.",
        },
        {
          q: "Do we own the source code after delivery?",
          a: "Yes, 100%. When the project is delivered and paid, everything transfers to you - source code, database, repository access, and all intellectual property. It's in the contract.",
        },
        {
          q: "What happens after launch? Do you offer support?",
          a: "Every project comes with 30–90 days of free post-launch support. After that, we offer flexible maintenance plans that cover uptime, security updates, and feature additions.",
        },
        {
          q: "How do you handle confidentiality and data security?",
          a: "We sign an NDA before discussing your project details. All systems are built with encryption, role-based access control, and standard security practices from day one.",
        },
        {
          q: "Can we expand or update the system later without rebuilding it?",
          a: "Yes. We build everything modularly so new features can be added cleanly. Future developers - including your own in-house team - can pick up the codebase without needing us.",
        },
      ],
    },
    cta: {
      title: "Have a project in mind?",
      subtitle:
        "Tell us what you're trying to build or fix. We'll look at it, give you an honest opinion, and if we're a good fit - we'll send you a clear proposal.",
      primary: "Get a Free Consultation",
      secondary: "Send Us a Message",
    },
    aboutPage: {
      badge: "Who We Are",
      heroTitle: "A small, focused team that ships software that works.",
      heroSubtitle:
        "DevAura is a software house based in Egypt, working with clients across the Arab world. We're not a big agency with layers of account managers - just engineers who care about what they build and take ownership of every line.",
      missionTitle: "Our Mission",
      missionBody:
        "Help businesses replace broken processes with custom software - built lean, tested properly, and handed over with full documentation and source code ownership.",
      visionTitle: "Our Vision",
      visionBody:
        "To be the team that ambitious startups and established companies call first when they need software done right.",
      principlesTitle: "How We Work",
      principlesSubtitle: "A few things we refuse to compromise on.",
      principles: [
        {
          title: "We understand before we build",
          body: "We won't start coding until we fully understand your business. Bad requirements lead to bad software. We ask the hard questions upfront.",
        },
        {
          title: "Code that lasts",
          body: "Clean structure, proper documentation, modular design. Your codebase shouldn't be a black box that only we can touch.",
        },
        {
          title: "Security isn't optional",
          body: "Encryption, access control, and data protection aren't features we add later. They're part of the foundation from day one.",
        },
        {
          title: "You own everything",
          body: "Source code, database schemas, design files, hosting credentials - it all belongs to you, documented and handed over completely.",
        },
      ],
    },
    servicesPage: {
      heroBadge: "What We Build",
      heroTitle: "Here's what we can actually build for you.",
      heroSubtitle:
        "We work across web, mobile, ERP, AI, and cloud. Pick the problem you need solved - we'll tell you honestly whether we can help and how.",
      ctaTitle: "Not sure what you need?",
      ctaSubtitle:
        "Book a free 30-minute call. Bring your challenge, we'll bring the questions. No sales pitch, just a real conversation about your project.",
      ctaButton: "Schedule a Free Call",
    },
    contactPage: {
      heroTitle: "Let's talk about your project",
      heroSubtitle:
        "Whether you have full specs or just a rough idea - reach out and we'll figure out the next step together.",
      consultCardTitle: "Book a Free 30-min Call",
      consultCardBody:
        "Prefer to talk? Book a direct call with our team. We'll review your idea and give you honest, practical feedback.",
      consultCardButton: "Pick a Time",
      directCardTitle: "Direct Technical Communication",
      directCardBody:
        "Send us an email or fill out the form below. Our engineering leads review all inquiries and respond within a few business hours.",
      formTitle: "Tell us about your project",
      formNameLabel: "Your Name",
      formNamePlaceholder: "Your full name",
      formCompanyLabel: "Company or Project Name",
      formCompanyPlaceholder: "Optional",
      formEmailLabel: "Email Address",
      formEmailPlaceholder: "name@company.com",
      formPhoneLabel: "Phone / WhatsApp Number",
      formPhonePlaceholder: "+20 10... or +966...",
      formServiceLabel: "What do you need?",
      serviceOptions: [
        "Web or Mobile App",
        "Custom Business System / ERP",
        "AI or Automation Solution",
        "API & System Integration",
        "Cloud Infrastructure",
        "Not sure yet / General Question",
      ],
      formMessageLabel: "Describe your project",
      formMessagePlaceholder: "What are you trying to build or fix? Include timeline if you have one.",
      formSubmit: "Send Message",
      formSuccess:
        "Got it - we'll review your message and get back to you within 24 hours. If it's urgent, call us directly.",
    },
    footer: {
      tagline:
        "We build custom software for businesses - web apps, mobile apps, ERP systems, and AI tools. Based in Egypt, working across the Arab world.",
      companyHeading: "Quick Links",
      servicesHeading: "What We Build",
      techHeading: "Tech We Use",
      contactHeading: "Get in Touch",
      guaranteeTitle: "You own 100% of the code",
      guaranteeSub: "NDA signed before we discuss any details.",
      rights: "All rights reserved. DevAura Tech.",
      phone: "+201062437507",
      locations: "Cairo, Egypt · Gulf & KSA Remote",
      links: {
        home: "Home",
        about: "About Us",
        services: "Services",
        contact: "Contact",
      },
      servicesList: [
        "Web & Mobile Applications",
        "Custom ERP & CRM Systems",
        "AI & Automation Tools",
        "API & System Integration",
        "Cloud & DevOps",
      ],
    },
  },
  ar: {
    meta: {
      siteName: "DevAura (ديڤ أورا)",
      companySuffix: "Software House رائد وبيت برمجيات متكامل",
      homeTitle: "DevAura (ديڤ أورا) | شركة برمجيات وتطوير أنظمة وتطبيقات ERP - ديڤ أورا تك",
      homeDescription:
        "DevAura (ديڤ أورا تك) - شركة برمجيات و Software House رائد متخصص في تطوير تطبيقات الويب والجوال، أنظمة ERP وCRM السحابية، حلول الذكاء الاصطناعي، والربط البرمجي في مصر والخليج العربي.",
      aboutTitle: "عن DevAura (ديڤ أورا) | Software House رائد وابتكار رقمي",
      aboutDescription:
        "تعرف على ديڤ أورا تك DevAura: نحول احتياجات الشركات إلى حلول برمجية عملية وعالية الجودة تزيد من الكفاءة وتدعم نمو الأعمال.",
      servicesTitle: "خدمات DevAura | تطبيقات، ذكاء اصطناعي وأنظمة ERP متخصصة",
      servicesDescription:
        "تطوير برمجيات متكامل وشامل من ديڤ أورا: تطبيقات الويب والموبايل، أنظمة ERP و CRM، حلول الذكاء الاصطناعي، وواجهات الربط البرمجي APIs.",
      contactTitle: "تواصل مع DevAura (ديڤ أورا) | ابدأ مشروعك البرمجي",
      contactDescription:
        "تواصل مع فريق ديڤ أورا تك DevAura. احصل على استشارة مجانية لمشروعك وناقش متطلباتك التقنية مع خبرائنا الهندسيين.",
      portfolioTitle: "سابقة أعمال DevAura (ديڤ أورا) | مشاريع وأنظمة حية",
      portfolioDescription:
        "استعرض سابقة أعمال ديڤ أورا DevAura: أنظمة ERP سحابية، حلول الذكاء الاصطناعي، تطبيقات الويب والموبايل، وروابط مباشرة لمشاريع عملاء حية في مصر والسعودية والإمارات.",
    },
    ticker: "برمجيات مخصصة لمشاكل عمل حقيقية · ويب · موبايل · ذكاء اصطناعي · ERP",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      pricing: "الباقات",
      portfolio: "سابقة أعمالنا",
      contact: "تواصل معنا",
      cta: "احجز استشارة",
      langSwitch: "English",
      themeToggle: "تبديل المظهر",
    },
    hero: {
      badge: "Software House رائد · ويب · موبايل · ERP · AI",
      titleLine1: "برمجيات يستخدمها فريقك فعلاً",
      titleLine2: "ومبنية على طريقة عملك أنت.",
      description:
        "نبني تطبيقات ويب وموبايل وأنظمة ERP وأدوات ذكاء اصطناعي - كلها مخصصة لعملياتك. لا قوالب جاهزة ولا حلول عامة. برمجيات تناسب طريقة عملك وتكبر معك.",
      ctaPrimary: "احجز جلسة اكتشاف مجانية",
      ctaSecondary: "استعرض سابقة أعمالنا",
      stats: [
        { value: "+100", label: "مشروع تم تسليمه" },
        { value: "+95%", label: "عملاء عادوا للتعامل مرة ثانية" },
        { value: "< ساعتين", label: "متوسط الرد على الدعم الفني" },
      ],
    },
    techMarquee: {
      label: "التقنيات والأطر البرمجية التي نتقنها",
    },
    intro: {
      title: "بنفهم شغلك الأول، وبعدين نبني.",
      description:
        "قبل ما نكتب سطر كود واحد، بنقضي وقت نفهم كيف شغلك بيشتغل فعلاً - الاختناقات، الخطوات اليدوية، الفجوات. بعدين نبني برنامج يحلها. كود نظيف، نتائج حقيقية.",
    },
    audiences: {
      eyebrow: "مين بنتعامل معاه",
      title: "اشتغلنا مع مؤسسين وفرق تشغيل وشركات كبيرة",
      subtitle:
        "في كل مرحلة - فكرة جديدة، نمو سريع، أو عمليات ضخمة - بنتكيف مع اللي فريقك محتاجه فعلاً.",
      cards: [
        {
          tag: "الشركات الناشئة",
          tagClass: "bg-primary/15 text-accent",
          title: "وصل السوق بسرعة، ومبنيّ صح",
          body: "بنساعدك تطلق منتج حقيقي وشغال بسرعة - من غير اختصارات هتكلفك بعدين. كود نظيف من اليوم الأول يعني تقدر تكبر فوقيه بالفعل.",
        },
        {
          tag: "الشركات في طور النمو",
          tagClass: "bg-success/15 text-success",
          title: "أتمتة كل ما يعطّل نموك",
          body: "فريقك بيضيع وقت كتير في خطوات يدوية. بنحدد الاختناقات ونبني أنظمة تلغيها - عشان ناسك يركزوا على النمو، مش على إدخال بيانات.",
        },
        {
          tag: "المؤسسات والشركات الكبيرة",
          tagClass: "bg-warning/15 text-warning",
          title: "غيّر الأنظمة اللي بتقيّدك",
          body: "أنظمة قديمة مش بتتكلم مع بعض، مش قادرة تتوسع، وبتحتاج حلول وقتية - بنبدّلها أو نوصّلها بأنظمة مخصصة حديثة وAPIs موثوقة.",
        },
      ],
    },
    servicesSection: {
      eyebrow: "اللي بنبنيه",
      title: "خدمات برمجية من الفكرة للتسليم",
      subtitle: "بنغطي كل حاجة - تصميم، تطوير، إطلاق، ودعم. فريق واحد، مسؤولية كاملة.",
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
          body: "برمجيات مخصصة لإدارة العمليات التشغيلية (ERP & CRM) تقضي على فوضى شيتات الإكسيل وتخفض تكاليف التشغيل بنسبة تصل إلى 35%.",
          features: [
            "أتمتة مخصصة للمخازن والمشتريات والرواتب",
            "ربط الفاتورة الإلكترونية وهيئة الزكاة (ZATCA)",
            "قواعد بيانات سحابية متقدمة (PostgreSQL / MySQL / MongoDB)",
          ],
        },
        {
          title: "حلول الذكاء الاصطناعي والأتمتة",
          body: "دمج الذكاء الاصطناعي التوليدي، أتمتة مسارات العمل بـ n8n، والوكلاء الأذكياء (AI Agents) لتسريع الأداء ومنح أعمالك ميزة تنافسية حاسمة.",
          features: [
            "أتمتة متقدمة للمهام وسير العمل (n8n & AI)",
            "مساعدين أذكياء وشات بوت لخدمة العملاء على مدار الساعة",
            "تحليلات تنبؤية للبيانات ولوحات تحكم لاتخاذ القرارات",
          ],
        },
        {
          title: "واجهات APIs والربط مع بوابات الدفع الإقليمية",
          body: "ربط تقني سلس وآمن يربط منصتك مع شبكات المدفوعات الخليجية والمحلية (Mada, KNET, Tabby, Tamara, Paymob, Fawry) والأنظمة المصرفية.",
          features: [
            "تكامل مباشر مع Mada و KNET و Tabby و Paymob و Fawry",
            "تصميم واجهات برمجية آمنة REST و GraphQL و Webhooks",
            "تحديث وترقية وتأمين الأنظمة القديمة مع السحاب",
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
        {
          title: "التسويق الرقمي ونمو المبيعات",
          body: "إدارة الحملات الإعلانية الممولة (Google, Meta, TikTok) واستراتيجيات نمو مبنية على الأرقام والتحليلات لرفع المبيعات واستقطاب عملاء مؤهلين.",
          features: [
            "إدارة وتحسين الحملات الإعلانية الممولة",
            "تحسين معدلات التحويل ومضاعفة المبيعات (CRO)",
            "بناء مسارات استقطاب العملاء (Lead Generation)",
          ],
        },
        {
          title: "التصميم الجرافيكي وبناء الهوية البصرية",
          body: "تصميم هويات تجارية متكاملة وشعارات احترافية تمنح علامتك هيبة وفخامة بصرية تميزك بقوة عن المنافسين في السوق.",
          features: [
            "تصميم الشعارات ودليل الهوية الكامل (Brand Guidelines)",
            "تصاميم إعلانات السوشيال ميديا ومنصات النشر",
            "تصميم المطبوعات والبروفايلات المؤسسية الفاخرة",
          ],
        },
        {
          title: "صناعة المحتوى والكتابة الإعلانية (Content Creation)",
          body: "صياغة نصوص إعلانية مقنعة وصناعة محتوى تفاعلي جذاب يروي قصة مشروعك بأسلوب تسويقي ذكي يحفز العملاء على اتخاذ القرار.",
          features: [
            "كتابة الإعلانات والنصوص البيعية (Copywriting)",
            "صناعة محتوى السوشيال ميديا وسيناريوهات الفيديو",
            "كتابة محتوى المواقع والمدونات المتوافقة مع SEO",
          ],
        },
      ],
    },
    whyUs: {
      eyebrow: "ليه ديڤ أورا؟",
      title: "بنتعامل مع مشروعك كأنه مشروعنا",
      subtitle: "مش بس بنكتب كود على مواصفات. بنسأل ليه، ونقول رأينا بصراحة، ومش بنوقف غير لما يشتغل فعلاً.",
      cards: [
        {
          number: "01.",
          title: "بنتعمق في طريقة شغلك قبل أي حاجة",
          body: "قبل ما نفتح اللابتوب، بندرس عملياتك، بنتكلم مع فريقك، وبنرسم كل نقطة احتكاك. النتيجة: برنامج بيحل المشكلة الصح.",
          points: [
            "تحليل تفصيلي للمتطلبات",
            "رسم مسارات العمل وأتمتتها",
            "scope واضح من غير مفاجآت",
          ],
        },
        {
          number: "02.",
          title: "كود تقدر تبني عليه لسنين",
          body: "بنكتب كود نظيف، موثق، وسهل الصيانة. مفيش اختصارات. لما تحتاج تضيف حاجة بعد سنتين، مش هتحتاج تعيد كتابة كل حاجة.",
          points: [
            "كود مرتب وسهل الفهم",
            "أمان مدمج من البداية",
            "سريع، متحقق منه، وجاهز للتوسع",
          ],
        },
      ],
    },
    process: {
      eyebrow: "رحلة العمل الهندسية",
      title: "كيف نتحول من الفكرة إلى نظام إنتاج حي متكامل؟",
      subtitle: "مسار عمل شفاف بنظام Agile يضمن تسليم مشروعك في الموعد المحدد وبأعلى جودة برمجية مع المتابعة الأسبوعية.",
      steps: [
        {
          step: "01",
          title: "جلسة الاستكشاف وتوقيع الـ NDA",
          body: "ندرس احتياجاتك التقنية بالتفصيل ونوقع اتفاقية عدم إفصاح رسمية ملزمة لحماية فكرتك وبياناتك قبل أي خطوة.",
        },
        {
          step: "02",
          title: "هندسة النظام وتصميم الواجهات UI/UX",
          body: "بناء النماذج التفاعلية الكاملة وتصميم بنية قواعد البيانات السحابية لتختبر وتوافق على تجربة المستخدم قبل كتابة الكود.",
        },
        {
          step: "03",
          title: "تطوير سريع Agile وعروض حية أسبوعية",
          body: "تطوير مرحلي على سبرنتات سريعة مدتها أسبوعين، مع مشاركتك روابط تجريبية حية أسبوعياً لمتابعة الإنجاز بدون أي مفاجآت.",
        },
        {
          step: "04",
          title: "الإطلاق، تسليم الكود 100%، وضمان 60 يوماً",
          body: "نشر النظام على خوادمك السحابية، تسليم مستودع Git والوثائق بالكامل، وتدريب فريقك مع 60 يوماً دعم فني ومراقبة مجانية.",
        },
      ],
    },
    testimonialsSection: {
      eyebrow: "آراء وشركاء النجاح",
      title: "ردود فعل حقيقية من عملاء وشركاء نجاح",
      subtitle: "من منصات تعليمية في الكويت إلى شركات أدوية ومقاولات كبرى في السعودية ومصر - إليك تجاربهم الفعلية.",
      items: [
        {
          quote:
            "باسم يسير للاستشارات المهنية، نتقدم بخالص الشكر والتقدير لفريق ديڤ أورا تك. من أول يوم فهموا طبيعة عملنا وهويتنا المهنية كمكتب محاسبة ومراجعة، وسلّمونا موقعاً يعكس مكانتنا في السوق بكل احترافية، تصميم راقٍ وسرعة ممتازة واهتمام بأدق التفاصيل. والأهم من هذا كله التزامهم بالمواعيد ووضوحهم في التواصل وتجاوبهم مع كل ملاحظة. والحمد لله بدأت تصلنا استفسارات العملاء وطلبات التوظيف عن طريق الموقع. شريك نعتمد عليه وننصح بالتعامل معه بكل ثقة، وبالتوفيق دائماً.",
          author: "إدارة الموارد البشرية",
          role: "مدير الموارد البشرية",
          company: "يسير للاستشارات المهنية",
          sector: "المحاسبة والمراجعة والاستشارات الزكوية 🇸🇦",
          avatar: "",
        },
        {
          quote:
            "شكراً جزيلاً يا هندسة على الموقع، وبإذن الله ما راح يكون آخر تعامل، وشكراً على الرد والاستجابة السريعة، وأتمنى تفضلوا متعاونين دايماً، شكراً لكم جميعاً.",
          author: "إدارة المنصة",
          role: "المشرف العام",
          company: "مدرستنا الكويتية",
          sector: "التعليم وتطوير الويب 🇰🇼",
          avatar: "",
        },
        {
          quote:
            "تحياتي ليكم يا شباب في DevAura Tech، وحابب أشكركم جداً على احترافيتكم وسرعة إنجازكم لموضوع الإيميلات والدومين لشركتنا، الشغل طلع ممتاز ومنظم جداً، وتسلم إيدكم على المتابعة والدعم السريع طول الوقت، بالتوفيق دائماً ومن نجاح لنجاح.",
          author: "فريق الإدارة والتشغيل",
          role: "إدارة العمليات والتقنية",
          company: "شركة فارما كور السعودية",
          sector: "الرعاية الصحية والأدوية 🇸🇦",
          avatar: "",
        },
        {
          quote:
            "بجد ألف شكر لحضراتكم، على الرغم إني بخاف ومعنديش ثقة في فيسبوك وأي شركة عليه، بس بجد غيرتوا رأيي، وبجد شركة محترمة جداً، professional، وصبورة جداً على طلبات ولخبطة العميل، ومكنتش متوقعة إني آخد الحاجة بالـ quality دي ولا بالطريقة دي ولا بالسرعة دي بجد، ألف شكر لكل الـ team وأكيد مش أول ولا آخر تعامل، وأتمنالكم التوفيق ومن نجاح لنجاح.",
          author: "إدارة المشروعات والتعاقدات",
          role: "مدير العقود والمشتريات",
          company: "HZ Construction (شركة حسين غازي الزاير)",
          sector: "المقاولات العامة والبنية التحتية 🇸🇦",
          avatar: "",
        },
        {
          quote:
            "نجحت ديڤ أورا في تطوير نظام إداري مخصص لشركتنا ساهم في تقليص وقت معالجة المعاملات بنسبة تجاوزت 60%. قدرتهم على فهم متطلبات العمل وتحويلها إلى برمجيات سهلة وموثوقة هي سر تميزهم الحقيقي.",
          author: "أيمن اللوز",
          role: "رائد أعمال ومدير منتجات رقمية",
          company: "TechProduct Solutions",
          sector: "التكنولوجيا والبرمجيات",
          avatar: "/avatars/aymen-ellouze.webp",
        },
        {
          quote:
            "نظام إدارة القضايا والبحث الذكي في المستندات الذي طورته ديڤ أورا أحدث نقلة نوعية في سرعة الوصول لأرشيف العقود والقضايا. دقة البحث بالذكاء الاصطناعي مذهلة ووفرت عشرات الساعات.",
          author: "د. عبد العزيز الفهيد",
          role: "الشريك التنفيذي",
          company: "مجموعة Smart Law القانونية",
          sector: "القطاع القانوني والمؤسسي",
          avatar: "/avatars/abdulaziz-al-fahid.webp",
        },
        {
          quote:
            "ربط 25 جامعة سعودية وتوثيق مشاريع التخرج كان تحدياً تقنياً كبيراً، لكن فريق ديڤ أورا سلم المنظومة بأعلى أداء وأمان سحابي دون أي انقطاع خلال فترات الضغط العالي.",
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
          company: "شركة البحر الأحمر للمقاولات ورصف الطرق",
          sector: "المقاولات والبنية التحتية",
          avatar: "/avatars/mamdouh-el-sayed.webp",
        },
        {
          quote:
            "نظام إدارة التوريدات والعمليات ونقاط البيع المخصص الذي طورته لنا ديڤ أورا أحدث فارقاً هائلاً في سرعة العمل ودقة جرد المخازن المتعددة وإصدار الفواتير اللحظية بكل سهولة وبدون أي أخطاء.",
          author: "أ. محمد محمود",
          role: "المدير التنفيذي",
          company: "شركة تيتان تريد للتوريدات والتجارة العامة",
          sector: "التجارة والتوريدات",
          avatar: "/avatars/mohamed-abdel-fattah.webp",
        },
      ],
    },
    freeConsultation: {
      eyebrow: "من غير التزام ومن غير مخاطرة",
      title: "تحليل تقني مجاني - في 24 ساعة",
      subtitle:
        "مش عارف هيكلف كام أو يخلص إمتى؟ قولنا اللي محتاجه. هنحلله، هنوقّع NDA لو ضروري، وهنبعتلك خطة تقنية واضحة - مجاناً.",
      ndaBadge: "توقيع اتفاقية NDA رسمية قبل مناقشة التفاصيل",
      steps: [
        {
          num: "01",
          title: "قولنا اللي محتاجه",
          desc: "شاركنا فكرة المشروع. من غير التزام ومن غير كلام في ميزانية دلوقتي.",
        },
        {
          num: "02",
          title: "بنوقّع NDA",
          desc: "لو مشروعك فيه تفاصيل حساسة، بنوقع اتفاقية سرية رسمية الأول.",
        },
        {
          num: "03",
          title: "بنحلل متطلباتك",
          desc: "الفريق بيراجع احتياجات النظام، طريقة الشغل، والتقنيات المطلوبة.",
        },
        {
          num: "04",
          title: "في 24 ساعة عندك خطة كاملة",
          desc: "تحليل تقني كامل: الـ scope، الجدول الزمني، وتكلفة تقديرية. مجاناً.",
        },
      ],
    },
    faq: {
      eyebrow: "أسئلة شايعة",
      title: "حاجات بيسألوها قبل ما يبدأوا",
      subtitle: "ردود صريحة من غير كلام فايض.",
      items: [
        {
          q: "بياخد كام وقت تطوير تطبيق ويب أو نظام ERP؟",
          a: "بيعتمد على الـ scope. تطبيق ويب أو MVP عادةً 3–6 أسابيع. ERP أو CRM كامل عادةً 8–14 أسبوع. بنديك breakdown تفصيلي قبل ما أي حاجة تبدأ.",
        },
        {
          q: "هل الكود المصدري بيبقى ملكنا بعد التسليم؟",
          a: "أيوه، 100%. لما المشروع يتسلم ويتدفع، كل حاجة بتبقى ليك - الكود، قاعدة البيانات، الـ repository، وكل الملكية الفكرية. ده في العقد.",
        },
        {
          q: "إيه اللي بيحصل بعد الإطلاق؟ في دعم فني؟",
          a: "كل مشروع بييجي مع 30–90 يوم دعم مجاني بعد الإطلاق. بعد كده، عندنا خطط صيانة مرنة بتغطي الأداء، التحديثات الأمنية، والإضافات الجديدة.",
        },
        {
          q: "إزاي بتتعاملوا مع السرية وأمان البيانات؟",
          a: "بنوقع NDA قبل ما نتكلم في تفاصيل مشروعك. كل الأنظمة بتتبنى بتشفير وصلاحيات وصول وأفضل ممارسات أمان من اليوم الأول.",
        },
        {
          q: "نقدر نوسع النظام أو نضيف عليه بعدين؟",
          a: "أيوه. بنبني كل حاجة بهيكل معياري عشان features جديدة تتضاف بنظافة. مطورين تانيين - حتى فريقك الداخلي - يقدروا يشتغلوا على الكود من غيرنا.",
        },
      ],
    },
    cta: {
      title: "عندك فكرة أو مشروع في بالك؟",
      subtitle:
        "قولنا اللي عايز تبنيه أو تصلحه. هنبص فيه، هنديك رأينا بصراحة، ولو في توافق - هنبعتلك عرض واضح.",
      primary: "احصل على استشارة مجانية",
      secondary: "ابعتلنا رسالة",
    },
    aboutPage: {
      badge: "مين احنا",
      heroTitle: "فريق صغير ومركّز - بيسلم برمجيات بتشتغل.",
      heroSubtitle:
        "ديڤ أورا بيت برمجيات موجود في مصر، بيشتغل مع عملاء في كل أنحاء العالم العربي. مش وكالة ضخمة فيها طبقات من المديرين - بس مهندسين بيهتموا بيما بيبنوه وبياخدوا مسؤولية كل سطر كود.",
      missionTitle: "رسالتنا",
      missionBody:
        "نساعد الشركات تستبدل العمليات المكسورة ببرمجيات مخصصة - مبنية بشكل سليم، متحقق منها، ومسلّمة مع توثيق كامل وملكية تامة للكود.",
      visionTitle: "رؤيتنا",
      visionBody:
        "نكون الفريق اللي الشركات الطموحة والراسخة تتصل بيه أوّل لما تحتاج برمجيات تتعمل صح.",
      principlesTitle: "طريقة شغلنا",
      principlesSubtitle: "حاجات قليلة مش هنتنازل عنها أبداً.",
      principles: [
        {
          title: "بنفهم الأول، وبنبني تاني",
          body: "مش هنبدأ في الكود غير لما نفهم شغلك كويس. متطلبات غلط = برنامج غلط. بنسأل الأسئلة الصعبة من البداية.",
        },
        {
          title: "كود يستحمل السنين",
          body: "هيكل نظيف، توثيق صح، تصميم معياري. الكود بتاعك مش المفروض يكون صندوق أسود بس احنا نفهمه.",
        },
        {
          title: "الأمان مش ميزة إضافية",
          body: "التشفير والصلاحيات وحماية البيانات مش حاجات بنضيفها بعدين. دي جزء من الأساس من اليوم الأول.",
        },
        {
          title: "كل حاجة ليك إنت",
          body: "الكود المصدري، قواعد البيانات، ملفات التصميم، بيانات الاستضافة - كلها بتاعتك، موثقة ومسلمة بالكامل.",
        },
      ],
    },
    servicesPage: {
      heroBadge: "اللي بنبنيه",
      heroTitle: "ده اللي نقدر نبنيه ليك فعلاً.",
      heroSubtitle:
        "بنشتغل في ويب وموبايل وERP وذكاء اصطناعي وسحاب. حدد المشكلة اللي محتاج تحلها - وهنقولك بصراحة هل نقدر نساعد وازاي.",
      ctaTitle: "مش عارف إيه اللي محتاجه بالظبط؟",
      ctaSubtitle:
        "احجز مكالمة مجانية 30 دقيقة. جيب التحدي بتاعك، وهنيجي بالأسئلة. من غير أي بيتش مبيعات، مجرد كلام حقيقي عن مشروعك.",
      ctaButton: "احجز مكالمة مجانية",
    },
    contactPage: {
      heroTitle: "خلينا نتكلم عن مشروعك",
      heroSubtitle:
        "سواء عندك مواصفات كاملة أو بس فكرة تقريبية - تواصل معانا وهنحدد الخطوة الجاية مع بعض.",
      consultCardTitle: "احجز مكالمة مجانية 30 دقيقة",
      consultCardBody:
        "بتفضّل تتكلم؟ احجز مكالمة مباشرة مع فريقنا. هنراجع فكرتك ونديك ردود صريحة وعملية.",
      consultCardButton: "اختار موعد",
      directCardTitle: "المراسلة المباشرة والدعم التقني",
      directCardBody:
        "يمكنك إرسال رسالتك عبر البريد الإلكتروني أو تعبئة النموذج أدناه. نلتزم بمراجعة كافة المتطلبات والرد خلال ساعات عمل قليلة.",
      formTitle: "تفاصيل مشروعك البرمجي",
      formNameLabel: "الاسم الكامل",
      formNamePlaceholder: "الاسم الكريم",
      formCompanyLabel: "اسم الشركة أو المؤسسة",
      formCompanyPlaceholder: "اختياري",
      formEmailLabel: "البريد الإلكتروني",
      formEmailPlaceholder: "name@company.com",
      formPhoneLabel: "رقم الهاتف / الواتساب",
      formPhonePlaceholder: "+20 10... أو +966...",
      formServiceLabel: "إيه اللي محتاجه؟",
      serviceOptions: [
        "تطبيق ويب أو موبايل",
        "نظام إداري مخصص / ERP",
        "حل ذكاء اصطناعي أو أتمتة",
        "ربط APIs أو أنظمة",
        "بنية سحابية",
        "مش عارف بعد / سؤال عام",
      ],
      formMessageLabel: "وصّف مشروعك",
      formMessagePlaceholder: "إيه اللي عايز تبنيه أو تصلحه؟ لو عندك جدول زمني اكتبه.",
      formSubmit: "ابعت الرسالة",
      formSuccess:
        "وصلنا - هنراجع رسالتك ونرد عليك خلال 24 ساعة. لو عاجل، اتصل بينا على طول.",
    },
    footer: {
      tagline:
        "بنبني برمجيات مخصصة للشركات - تطبيقات ويب وموبايل، أنظمة ERP، وأدوات ذكاء اصطناعي. موجودين في مصر، بنشتغل مع عملاء في كل أنحاء العالم العربي.",
      companyHeading: "التنقل السريع",
      servicesHeading: "حلولنا البرمجية",
      techHeading: "التقنيات المستخدمة",
      contactHeading: "كلمنا",
      guaranteeTitle: "الكود 100% بتاعك",
      guaranteeSub: "بنوقّع NDA قبل ما نتكلم في أي تفاصيل.",
      rights: "جميع الحقوق محفوظة. ديڤ أورا تك.",
      locations: "القاهرة، مصر · الخليج والسعودية عن بُعد",
      phone: "+201062437507",
      links: {
        home: "الرئيسية",
        about: "من نحن",
        services: "الخدمات",
        contact: "تواصل معنا",
      },
      servicesList: [
        "تطبيقات الويب والموبايل",
        "أنظمة ERP وCRM مخصصة",
        "أدوات الذكاء الاصطناعي والأتمتة",
        "ربط APIs والأنظمة",
        "البنية السحابية وDevOps",
      ],
    },
  },
};

export const techStackList = [
  "React",
  "Next.js",
  "TypeScript",
  "Laravel",
  "Flutter",
  "React Native",
  "Node.js",
  "Python",
  "n8n",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Redis",
  "FastAPI",
  "OpenAI & LLMs",
  "Kubernetes",
  "Google Cloud",
  "GraphQL",
  "Tailwind CSS",
];
