import { useState, useEffect, useRef } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Layers,
  Code,
  Cpu,
  Eye,
  X,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export interface ProjectItem {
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

export const portfolioProjects: ProjectItem[] = [
  {
    id: "acceda",
    title: {
      en: "ACCEDA — AI Emotion Analysis",
      ar: "نظام ACCEDA — تحليل مشاعر الأطفال بالذكاء الاصطناعي",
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
    image: "/projects-files/Screenshot 2026-05-01 021848.png",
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
      ar: "منصة مشاريع التخرج السعودية — Saudi GradeHub",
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
    image: "/projects-files/Screenshot 2026-05-10 062640.png",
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
      ar: "مكتب المحاماة الذكي — نظام إدارة القضايا والمستندات",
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
    image: "/projects-files/Screenshot 2026-06-13 013541.png",
    tags: ["React", "Express.js", "MySQL", "Full-Text Search", "Docx OCR"],
    description: {
      en: "A robust law firm management system featuring category classification, deep full-text search inside legal Word documents, client billing, and court case tracking.",
      ar: "نظام إدارة قانوني متطور يشمل تصنيف القضايا، البحث الذكي العميق داخل نصوص ومستندات Word، إدارة الموكلين ومتابعة الجلسات.",
    },
  },
  {
    id: "deepeye",
    title: {
      en: "DeepEye — AI Deepfake Detection",
      ar: "منصة DeepEye — كشف التزييف العميق والمحتوى الاصطناعي",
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
    image: "/projects-files/Screenshot 2026-05-06 160005.png",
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
      ar: "منصة أثر — حلول رقمية متكاملة للعلامات التجارية",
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
    image: "/projects-files/Screenshot 2026-09-10 230442.png",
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
    image: "/projects-files/Screenshot 2026-09-10 230514.png",
    tags: ["React", "Tailwind CSS", "CMS Integration", "Multilingual"],
    description: {
      en: "A high-performance corporate portal representing 20+ years of infrastructure leadership, showcasing asphalt paving, waterproofing, and mega road operations.",
      ar: "بوابة مؤسسية متكاملة لشركة المقاولات العامة ورصف الطرق والبنية التحتية، تدعم اللغتين وتستعرض المشاريع الكبرى وسابقة الأعمال.",
    },
  },
  {
    id: "pharma-pos",
    title: {
      en: "Pharmacy ERP & Smart POS System (Qena)",
      ar: "نظام إدارة الصيدليات والمخزون ونقاط البيع — بقنا",
    },
    subtitle: {
      en: "Medication Expiry Tracking & Inventory Automation",
      ar: "منظومة إدارة المخزون الذكي، تواريخ الصلاحية، والمبيعات اللحظية",
    },
    category: "systems",
    categoryLabel: {
      en: "Healthcare & POS ERP",
      ar: "أنظمة طبية ونقاط بيع",
    },
    image: "/projects-files/pharmacy-pos-dashboard.png",
    tags: ["React", "Node.js", "PostgreSQL", "Inventory Automation"],
    description: {
      en: "A tailored pharmacy management system engineered for Dr. Mohamed Mahmoud Abdel Fattah (Qena), featuring barcode POS checkout, inventory alerts, and real-time sales reporting.",
      ar: "نظام إداري ونقاط بيع مخصص لصيدلية د. محمد محمود عبد الفتاح بقنا، يتيح جرد المخزون، التنبيه بتواريخ الصلاحية، وإدارة المبيعات بسرعة فائقة بدون أخطاء.",
    },
  },
  {
    id: "attendexa",
    title: {
      en: "Attendexa — Academic Attendance & Scheduling",
      ar: "نظام Attendexa — إدارة الحضور والجداول الجامعية",
    },
    subtitle: {
      en: "Smart Student Portal & Schedule Management",
      ar: "بوابة أكاديمية لمتابعة المقررات، الحضور، والجداول الدراسية",
    },
    category: "systems",
    categoryLabel: {
      en: "Academic ERP",
      ar: "أنظمة تعليمية وإدارية",
    },
    image: "/projects-files/Screenshot 2026-05-13 150702.png",
    tags: ["React", "TypeScript", "REST APIs", "PostgreSQL", "Auth0"],
    description: {
      en: "An intuitive student and university management portal integrating weekly academic schedules, attendance telemetry, course enrollment, and analytics.",
      ar: "نظام جامعي متطور لإدارة جداول المحاضرات الأسبوعية، رصد الحضور والغياب، وتتبع تقدم الطلاب الأكاديمي بواجهة سهلة وسريعة.",
    },
  },
  {
    id: "var-simulation",
    title: {
      en: "3D Sports Simulation & Sensor Telemetry",
      ar: "نظام المحاكاة الرياضية ثلاثية الأبعاد والمستشعرات — VAR 3D",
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
    image: "/projects-files/Screenshot 2026-08-16 152901.png",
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
      ar: "المراقبة الميدانية — نظام الرصد والتحليل الذكي للسلامة",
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
    image: "/projects-files/Screenshot 2026-04-28 155358.png",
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
      ar: "منصة استلهام — الإرشاد المهني والمحاكاة التفاعلية",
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
    image: "/projects-files/Screenshot 2026-09-08 150144.png",
    tags: ["React", "Tailwind CSS", "Interactive Quizzes", "Node.js"],
    description: {
      en: "A dedicated career orientation platform that evaluates student preferences through real-world simulation scenarios rather than traditional questionnaires.",
      ar: "منصة توجيه مهني تفاعلية تعتمد على محاكاة بيئات العمل الحقيقية لمساعدة الطلاب في اختيار التخصصات الجامعية والمسارات المهنية.",
    },
  },
];

export function ProjectsShowcase({
  showHeading = true,
  className = "",
  onConsultClick,
}: {
  showHeading?: boolean;
  className?: string;
  onConsultClick?: () => void;
}) {
  const { lang, dir } = useApp();
  const [activeCategory, setActiveCategory] = useState<"all" | "ai" | "web" | "systems">("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<ProjectItem | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const categories: Array<{ id: "all" | "ai" | "web" | "systems"; label: { en: string; ar: string } }> = [
    { id: "all", label: { en: "All Projects", ar: "كافة المشاريع" } },
    { id: "ai", label: { en: "AI & Innovation", ar: "حلول الذكاء الاصطناعي" } },
    { id: "systems", label: { en: "Custom ERP & Systems", ar: "أنظمة الأعمال و ERP" } },
    { id: "web", label: { en: "Web & Portals", ar: "تطبيقات الويب والمنصات" } },
  ];

  // Carousel navigation
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1
    );
  };

  // Reset current index when category changes
  const handleCategoryChange = (cat: "all" | "ai" | "web" | "systems") => {
    setActiveCategory(cat);
    setCurrentIndex(0);
  };

  // Autoplay
  useEffect(() => {
    if (!isAutoPlay) return;
    autoPlayRef.current = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlay, filteredProjects.length]);

  const currentProject = filteredProjects[currentIndex] || filteredProjects[0] || portfolioProjects[0];

  if (!currentProject) return null;

  return (
    <div className={`relative ${className}`}>
      {showHeading ? (
        <div className="text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>{lang === "ar" ? "سابقة أعمالنا البرمجية" : "Our Track Record"}</span>
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl lg:text-[2.6rem] text-foreground">
              {lang === "ar"
                ? "مشاريع وحلول برمجية نفذناها بنجاح"
                : "Real-World Software Solutions We Delivered"}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base leading-relaxed">
              {lang === "ar"
                ? "نماذج من الأنظمة الإدارية، حلول الذكاء الاصطناعي، وتطبيقات الويب المتطورة التي قمنا بتطويرها وتشغيلها لعملائنا وشركائنا."
                : "A showcase of custom ERP systems, AI platforms, and high-scale web applications engineered and deployed by our team."}
            </p>
          </Reveal>
        </div>
      ) : null}



      {/* Main Interactive Showcase Carousel Card */}
      <Reveal delay={200}>
        <div
          className="mt-6 sm:mt-10 overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-surface/90 shadow-2xl backdrop-blur-xl transition-all duration-300"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <div className="grid gap-0 lg:grid-cols-12">
            {/* Left/Main Column: 3D Device & Laptop Window Mockup Container */}
            <div className="group relative overflow-hidden bg-gradient-to-br from-surface-2 via-surface-3/50 to-surface-2 p-2.5 sm:p-6 lg:col-span-7 flex flex-col justify-center min-h-0 lg:min-h-[460px]">

              {/* Device Window Frame */}
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-border/80 bg-background/90 shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]">
                {/* Browser/System Bar Header */}
                <div className="flex items-center justify-between border-b border-border/70 bg-surface/80 px-2.5 sm:px-4 py-1.5 sm:py-2.5 backdrop-blur">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-border/60 bg-surface-2/60 px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-mono text-muted-foreground max-w-[170px] sm:max-w-xs truncate">
                    <span className="text-emerald-400">https://</span>
                    <span>devaura.tech/preview/{currentProject.id}</span>
                  </div>
                  <div className="w-8 sm:w-10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedImage(currentProject)}
                      title={lang === "ar" ? "معاينة مكبرة" : "Expand preview"}
                      className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Screenshot Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2 cursor-pointer" onClick={() => setSelectedImage(currentProject)}>
                  <img
                    src={currentProject.image}
                    alt={currentProject.title[lang]}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Zoom Hint Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur shadow-xl">
                      <Eye className="h-4 w-4 text-accent" />
                      <span>{lang === "ar" ? "اضغط للتكبير والمناظرة الكاملة" : "Click to view full preview"}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Visual Hierarchy & Actions */}
            <div className="flex flex-col justify-between p-4 sm:p-8 lg:col-span-5 lg:p-8 border-t border-border lg:border-t-0 lg:border-s">
              <div>
                {/* 1. Single Top Category Badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-semibold text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {currentProject.categoryLabel[lang]}
                </span>

                {/* 2. Main Title (H3) */}
                <h3 className="mt-2 sm:mt-3 text-lg font-bold text-foreground sm:text-3xl leading-snug">
                  {currentProject.title[lang]}
                </h3>

                {/* 3. Subtitle / Tagline */}
                <p className="mt-1 sm:mt-2 text-[11px] sm:text-xs font-semibold text-primary">
                  {currentProject.subtitle[lang]}
                </p>

                {/* 4. Short Description */}
                <p className="mt-2 sm:mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {currentProject.description[lang]}
                </p>

                {/* 5. Tech Stack Badges */}
                <div className="mt-3 sm:mt-6 flex flex-wrap gap-1 sm:gap-1.5">
                  {currentProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border/80 bg-surface-2/80 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-mono text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 6. Carousel Controls & Action Button */}
              <div className="mt-4 sm:mt-8 border-t border-border/80 pt-3 sm:pt-6 space-y-3 sm:space-y-4">
                {onConsultClick ? (
                  <button
                    type="button"
                    onClick={onConsultClick}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/30 px-3 sm:px-4 py-2 sm:py-2.5 text-xs font-bold text-accent hover:bg-primary/20 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span>
                      {lang === "ar"
                        ? "عرض دراسة الحالة"
                        : "View Case Study"}
                    </span>
                  </button>
                ) : null}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                    <span className="text-sm sm:text-base font-bold text-foreground">
                      {String(currentIndex + 1).padStart(2, "0")}
                    </span>
                    <span>/</span>
                    <span>{String(filteredProjects.length).padStart(2, "0")}</span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous project"
                      className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-surface-2 active:scale-95"
                    >
                      {dir === "rtl" ? (
                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      ) : (
                        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next project"
                      className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-surface-2 active:scale-95"
                    >
                      {dir === "rtl" ? (
                        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                      ) : (
                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>



      {/* Lightbox Modal */}
      {selectedImage ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out]"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 end-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur hover:bg-background"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[75vh] w-full flex items-center justify-center overflow-hidden rounded-xl bg-background/50">
              <img
                src={selectedImage.image}
                alt={selectedImage.title[lang]}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-xl"
              />
            </div>
            <div className="p-4 border-t border-border bg-surface/90 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-foreground">
                  {selectedImage.title[lang]}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {selectedImage.subtitle[lang]}
                </p>
              </div>
              <div className="flex gap-2">
                {selectedImage.tags.map((t) => (
                  <span
                    key={t}
                    className="hidden sm:inline-block rounded-md border border-border bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
