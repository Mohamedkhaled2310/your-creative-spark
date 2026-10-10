import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { ProjectsShowcase } from "@/components/site/ProjectsShowcase";
import { ConsultationModal } from "@/components/site/ConsultationModal";
import { useApp } from "@/lib/app-context";
import { SEO_KEYWORDS } from "@/lib/translations";
import {
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  Code,
  ArrowRight,
  ArrowLeft,
  Search,
  Filter,
  Globe,
  Database,
  Lock,
  Zap,
  Building2,
  Activity,
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Calendar,
} from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      {
        title:
          "Portfolio & Live Client Case Studies — DevAura Tech | سابقة أعمالنا ومشاريعنا الحية",
      },
      {
        name: "description",
        content:
          "Explore DevAura Tech's live software portfolio: Custom ERPs, web & mobile applications, AI solutions, security tools, and verified live client platforms across Egypt, UAE, and KSA.",
      },
      {
        name: "keywords",
        content:
          "software portfolio, custom ERP systems, live client projects, software case studies, web development showcase, AI solutions portfolio, سابقة أعمال برمجة, مشاريع برمجية حية, أنظمة ERP مخصصة, تطبيقات ويب وموبايل, ديف أورا تيك, " +
          SEO_KEYWORDS.ar +
          ", " +
          SEO_KEYWORDS.en,
      },
      { property: "og:title", content: "DevAura Tech — Live Portfolio & Software Case Studies" },
      {
        property: "og:description",
        content:
          "Discover our production-ready ERPs, corporate web portals, AI platforms, and direct live client deployments.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/portfolio" },
      { property: "og:image", content: "https://devaura.tech/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/og-image.png" },
    ],
  }),
  component: PortfolioPage,
});

export interface LiveProject {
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

export const liveProductionProjects: LiveProject[] = [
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
    id: "titantrade-erp",
    title: {
      en: "Titan Trade — Enterprise Supply & Operations ERP",
      ar: "تيتان تريد — نظام إدارة العمليات والتوريدات و ERP",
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
      ar: "شركة الحلول الهندسية والصناعية المتكاملة — ESW",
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
      ar: "منصة أثر — حلول نمو العلامات التجارية والتسويق الرقمي",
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
      ar: "بوابة وكلاء وموزعي النوخذة — الإمارات العربية المتحدة",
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
      en: "Safe Arabic Secrets — Secure Encryption & Cyber Vault",
      ar: "Safe Arabic Secrets — منصة التشفير وأمن الرسائل والبيانات",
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
      ar: "Dynamic Report Builder — صانع ومحلل التقارير المتقدم",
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
      en: "Attendexa — Smart Academic Attendance & Schedule ERP",
      ar: "Attendexa — نظام الحضور والجدولة الأكاديمية والجامعية",
    },
    clientType: {
      en: "University & Academic Institution",
      ar: "مؤسسات تعليمية وجامعات",
    },
    category: "erp",
    categoryLabel: {
      en: "Academic ERP",
      ar: "أنظمة إدارية وتعليمية",
    },
    market: {
      en: "Education Sector",
      ar: "قطاع التعليم العالي والجامعات",
      flag: "🎓",
    },
    url: "https://attendance-umber-beta.vercel.app/",
    displayUrl: "attendance-umber-beta.vercel.app",
    description: {
      en: "A robust academic scheduling portal managing weekly timetables, lecture telemetry, student attendance tracking, absent warnings, and course completion analytics.",
      ar: "نظام جامعي متطور لإدارة جداول المحاضرات الأسبوعية، رصد الحضور والغياب للطلاب والمحاضرين، وإصدار إنذارات الغياب وإحصائيات المقررات بواجهة فائقة السهولة.",
    },
    features: {
      en: ["Interactive Timetables", "Live Absence Calculations", "Student Profile Portals", "Exportable Logs"],
      ar: ["جداول محاضرات تفاعلية", "حساب نسب الغياب آلياً", "ملفات تعريف للطلاب", "تقارير قابلة للطباعة والتصدير"],
    },
    tags: ["Academic ERP", "Student Portal", "Attendance System", "Schedule Engine", "React"],
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    accentColor: "text-blue-400",
  },
  {
    id: "ram-stone",
    title: {
      en: "RAM Stone — Natural Marble & Granite Luxury Catalog",
      ar: "رام ستون — منصة توريدات الرخام والجرانيت الطبيعي",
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
      en: "El Baraka — Commercial Wholesale & Sales Hub",
      ar: "منصة البركة — حلول التجارة والتوزيع والمبيعات",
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

export function PortfolioPage() {
  const { lang, dir } = useApp();
  const [activeCategory, setActiveCategory] = useState<"all" | "erp" | "portal" | "ai" | "commerce">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [consultModalOpen, setConsultModalOpen] = useState(false);

  const categories: Array<{ id: "all" | "erp" | "portal" | "ai" | "commerce"; label: { en: string; ar: string } }> = [
    { id: "all", label: { en: "All Live Projects", ar: "كافة المشاريع الحية" } },
    { id: "erp", label: { en: "Custom ERPs & Systems", ar: "أنظمة أعمال و ERP" } },
    { id: "portal", label: { en: "Corporate Web Portals", ar: "بوابات ومواقع شركات" } },
    { id: "ai", label: { en: "AI, Security & Tools", ar: "ذكاء اصطناعي وأمان وأدوات" } },
    { id: "commerce", label: { en: "Commerce & Catalogs", ar: "تجارة ومعارض رقمية" } },
  ];

  const filteredLiveProjects = useMemo(() => {
    return liveProductionProjects.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const titleMatch =
        item.title.ar.toLowerCase().includes(query) ||
        item.title.en.toLowerCase().includes(query);
      const descMatch =
        item.description.ar.toLowerCase().includes(query) ||
        item.description.en.toLowerCase().includes(query);
      const tagMatch = item.tags.some((t) => t.toLowerCase().includes(query));
      const urlMatch = item.displayUrl.toLowerCase().includes(query);

      return matchesCategory && (titleMatch || descMatch || tagMatch || urlMatch);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden px-4 pt-6 pb-14 sm:px-6 md:pt-10 md:pb-16 border-b border-border/40">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-35" />
            <div className="aurora top-[-20%] left-[25%] h-[550px] w-[550px] bg-primary/25 blur-3xl" />
            <div
              className="aurora top-[25%] right-[10%] h-[450px] w-[450px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-3s" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-6xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>
                  {lang === "ar"
                    ? "سابقة أعمال مثبتة ومشاريع حية في السوق"
                    : "Verified Track Record & Live Production Platforms"}
                </span>
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl lg:text-[3.2rem] text-foreground leading-[1.18] tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                  {lang === "ar"
                    ? "أنظمة برمجية وحلول حقيقية قمنا بتنفيذها بنجاح"
                    : "Real-World Software Systems We Built & Deployed"}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mx-auto mt-5 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                {lang === "ar"
                  ? "نستعرض هنا نماذج من أنظمة الـ ERP المخصصة، منصات الويب السحابية، أدوات الذكاء الاصطناعي، ومشاريع عملائنا الحية في مصر والخليج العربي. كود مخصص 100%، أداء عالي، ودعم تشغيلي متكامل."
                  : "A showcase of custom enterprise ERPs, cloud web portals, AI systems, and live deployed client platforms across Egypt, UAE, and KSA. 100% custom codebase, maximum reliability, and full technical ownership."}
              </p>
            </Reveal>

            {/* Quick Metrics & Badges */}
            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Building2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "+50 نظام ومنصة مسلمة" : "50+ Systems Delivered"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "عملاء في مصر والسعودية والإمارات" : "Clients in Egypt, KSA & UAE"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "100% ملكية الكود المصادر" : "100% Code Ownership"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                    <Zap className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "جاهزية وسرعة استجابة 99.9%" : "99.9% Uptime & Speed"}</span>
                </div>
              </div>
            </Reveal>

            {/* Quick Action Buttons for Client Sharing */}
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setConsultModalOpen(true)}
                  className={buttonClass("primary", "px-6 py-3 text-xs sm:text-sm font-bold shadow-xl shadow-primary/20")}
                >
                  <Sparkles className="h-4 w-4 me-2" />
                  <span>{lang === "ar" ? "احجز استشارة لمشروعك مجاناً" : "Book Free Project Consultation"}</span>
                </button>

                <a
                  href="https://wa.me/201062437507?text=مرحباً%20ديف%20أورا،%20اطلعت%20على%20سابقة%20أعمالكم%20وأرغب%20في%20مناقشة%20مشروع%20برمجي"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-xs sm:text-sm font-bold text-emerald-400 transition-all duration-200 hover:bg-emerald-500/20 hover:scale-[1.02]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{lang === "ar" ? "تحدث مع مهندسينا على واتساب" : "Chat on WhatsApp Direct"}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 1: VISUAL SHOWCASE CAROUSEL (MOCKUPS & DEEP DIVES) */}
        <Section className="py-12 sm:py-16">
          <ProjectsShowcase
            showHeading={true}
            onConsultClick={() => setConsultModalOpen(true)}
          />
        </Section>

        {/* SECTION 2: LIVE PRODUCTION DEPLOYMENTS DIRECTORY */}
        <section className="relative isolate overflow-hidden bg-surface-2/40 py-14 sm:py-20 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur">
                  <Activity className="h-3.5 w-3.5 animate-pulse" />
                  <span>{lang === "ar" ? "أنظمة حية تعمل في الإنتاج" : "Live Production Deployments"}</span>
                </span>
              </Reveal>

              <Reveal delay={60}>
                <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-4xl text-foreground text-balance">
                  {lang === "ar"
                    ? "روابط مباشرة لتجربة أنظمة ومواقع عملائنا الحية"
                    : "Direct Live Links to Experience Our Client Platforms"}
                </h2>
              </Reveal>

              <Reveal delay={120}>
                <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {lang === "ar"
                    ? "يمكنك زيارة وتجربة هذه الأنظمة والمواقع الحقيقية مباشرة للتأكد من جودة البناء، سرعة التحميل، وتكامل الأنظمة."
                    : "Explore these live deployed platforms directly to witness the build quality, performance, and responsive architecture firsthand."}
                </p>
              </Reveal>
            </div>

            {/* Filter Pills and Search Bar */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 md:flex-row">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-[1.02]"
                          : "border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-72">
                <Search className="absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "ar" ? "ابحث باسم المشروع أو التقنية..." : "Search project or tech..."}
                  className="w-full rounded-full border border-border bg-surface ps-10 pe-4 py-2 text-xs text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Live Projects Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLiveProjects.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 100}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-surface p-6 shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
                    {/* Top Ambient Glow on Card */}
                    <div
                      className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${item.gradient} blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div>
                      {/* Status Header */}
                      <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                          </span>
                          <span>{lang === "ar" ? "نظام حي مباشر" : "Live Production"}</span>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-surface-2/80 px-2 py-0.5 text-[11px] font-medium text-foreground">
                          <span>{item.market.flag}</span>
                          <span>{item.market[lang]}</span>
                        </span>
                      </div>

                      {/* Category Badge */}
                      <div className="mt-4">
                        <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[10px] font-bold text-accent">
                          {item.categoryLabel[lang]}
                        </span>
                      </div>

                      {/* Project Title */}
                      <h3 className="mt-2.5 text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                        {item.title[lang]}
                      </h3>

                      {/* Client Subtype */}
                      <p className="mt-1 text-xs font-semibold text-muted-foreground">
                        {item.clientType[lang]}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-xs text-muted-foreground/90 leading-relaxed">
                        {item.description[lang]}
                      </p>

                      {/* Highlight Features */}
                      <div className="mt-4 space-y-1.5 border-t border-border/50 pt-3">
                        {item.features[lang].map((f, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-[11px] text-foreground/80">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="mt-4 flex flex-wrap gap-1">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border/70 bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-6 border-t border-border/60 pt-4 space-y-2.5">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/30 px-4 py-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 shadow-sm"
                      >
                        <span>{lang === "ar" ? "فتح النظام المباشر" : "Open Live System"}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>

                      <a
                        href={`https://wa.me/201062437507?text=${encodeURIComponent(
                          `مرحباً ديف أورا، رأيت مشروعكم الحي (${item.title.ar}) على موقعكم وأرغب في طلب نظام مشابه لشركتي.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:text-accent transition-colors py-1"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>{lang === "ar" ? "طلب نظام مشابه لمشروعك" : "Request Similar Solution"}</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {filteredLiveProjects.length === 0 && (
              <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
                <Search className="mx-auto h-8 w-8 text-muted-foreground/60" />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {lang === "ar" ? "لم يتم العثور على مشاريع تطابق بحثك" : "No projects match your search"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 text-xs text-primary underline"
                >
                  {lang === "ar" ? "إعادة ضبط الفلاتر" : "Reset Filters"}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: ENGINEERING STANDARDS & CLIENT GUARANTEES */}
        <Section className="py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "ضمانات هندسية لا نساوم عليها" : "Engineering Guarantees"}</span>
                </span>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl lg:text-4xl text-foreground leading-tight">
                  {lang === "ar"
                    ? "لماذا تثق بنا الشركات لتنفيذ أنظمتها الحساسة؟"
                    : "Why Growing Enterprises Trust Our Software Architecture"}
                </h2>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {lang === "ar"
                    ? "لا نستخدم القوالب الجاهزة أو الحلول الهشة. نبني برمجيات نظيفة وموثقة تستمر لسنوات، مع تسليم كامل لكل ملفات الكود وقواعد البيانات بدون أي ارتباط قسري."
                    : "We build custom, modular code designed for multi-year operations. Full source code ownership, zero vendor lock-in, and strict enterprise confidentiality."}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                      <Lock className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">
                        {lang === "ar" ? "توقيع اتفاقية سرية NDA رسمية" : "Official Non-Disclosure Agreement"}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar"
                          ? "بيانات شركتك وفكرتك محمية قانونياً قبل بدء أي مناقشة تقنية."
                          : "Your intellectual property is legally secured before any technical discovery."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent shrink-0">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">
                        {lang === "ar" ? "ملكية 100% للكود وقواعد البيانات" : "100% Code & Database Ownership"}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar"
                          ? "تسليم مستودع Git كامل، التوثيق البرمجي، وبيانات الاستضافة بالكامل لك."
                          : "Full Git repository, technical documentation, and credentials handed over."}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              <Reveal delay={100}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">01.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "هيكل برمجي معياري (Modular)" : "Modular Architecture"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "النظام قابل للتوسع وإضافة مزايا جديدة في أي وقت بدون الحاجة لإعادة بنائه من الصفر."
                        : "Designed to scale horizontally. Add modules and workflows cleanly as your business grows."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-primary">
                    React · Node · Python · Cloud
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">02.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "حماية وتشفير عالي الأمان" : "Enterprise Security"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "صلاحيات مستخدمين دقيقة (RBAC)، تشفير كلمات المرور، وحماية واجهات الـ APIs من الثغرات."
                        : "Role-based access controls, token encryption, sanitized inputs, and secure cloud policies."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-emerald-400">
                    OWASP Audited · Encrypted
                  </div>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">03.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "دعم فني وضمان مجاني" : "Post-Launch Warranty"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "فترة دعم فني مجانية وضمان كامل لإصلاح أي ملاحظات بعد إطلاق النظام وتشغيله المباشر."
                        : "Included post-launch SLA covering stability, bug fixes, and operational guidance."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-accent">
                    30–90 Days Free Warranty
                  </div>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">04.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "تواصل هندسي مباشر بدون وسطاء" : "Direct Lead Engineer Contact"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "تتحدث وتنسق مباشرة مع المهندس المسؤول عن كود نظامك، لسرعة اتخاذ القرارات وحل التحديات."
                        : "Work directly with engineering leads who know your codebase line-by-line."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-amber-400">
                    Zero Account Manager Delay
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Section>

        {/* SECTION 4: HIGH-CONVERSION CTA PANEL */}
        <Section className="pb-16 sm:pb-20">
          <Reveal>
            <div className="cta-panel card-pro relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center">
              <div className="grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "جاهز لتحويل فكرتك لنظام برمجي حقيقي؟" : "Ready to Build Your Custom Software?"}</span>
                </span>

                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl lg:text-4xl text-foreground">
                  {lang === "ar"
                    ? "احصل على استشارة تقنية مجانية وخطة عمل لنظامك"
                    : "Get a Free Technical Consultation & Delivery Roadmap"}
                </h2>

                <p className="mx-auto mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {lang === "ar"
                    ? "احجز جلسة نقاش 30 دقيقة مع فريقنا الهندسي. سنراجع متطلباتك، نقترح البنية المثالية، ونزودك بعرض فني ومالي واضح بدون أي التزام."
                    : "Schedule a 30-minute discovery session with our engineering team. We'll analyze your requirements, propose the optimal stack, and provide a clear timeline."}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link to="/contact" className={buttonClass("primary", "px-8 py-3.5 text-xs sm:text-sm font-bold")}>
                    <span>{lang === "ar" ? "طلب عرض سعر واستشارة" : "Request Quote & Consultation"}</span>
                    {dir === "rtl" ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </Link>

                  <a
                    href="https://wa.me/201062437507?text=مرحباً%20ديف%20أورا،%20أريد%20استشارة%20بخصوص%20تطوير%20نظام%20جديد"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-xs sm:text-sm font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{lang === "ar" ? "محادثة فورية على واتساب" : "Instant WhatsApp Chat"}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />

      {/* Free Consultation Modal */}
      <ConsultationModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
