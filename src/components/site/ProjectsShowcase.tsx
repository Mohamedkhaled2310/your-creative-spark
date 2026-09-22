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
      en: "Red Sea Roads & Contracting Platform",
      ar: "شركة البحر الأحمر للمقاولات والطرق — منصة مؤسسية",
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
}: {
  showHeading?: boolean;
  className?: string;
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

  const currentProject = (filteredProjects[currentIndex] || filteredProjects[0] || portfolioProjects[0]) as ProjectItem;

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

      {/* Category Tabs */}
      <Reveal delay={160}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                  : "border border-border bg-surface/70 text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Main Interactive Showcase Carousel Card */}
      <Reveal delay={200}>
        <div
          className="mt-10 overflow-hidden rounded-3xl border border-border bg-surface/90 shadow-2xl backdrop-blur-xl transition-all duration-300"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <div className="grid gap-0 lg:grid-cols-12">
            {/* Left/Main Column: Image Viewer with Interactive Lightbox Zoom */}
            <div className="group relative overflow-hidden bg-surface-2/60 lg:col-span-7 flex items-center justify-center min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
              <img
                src={currentProject.image}
                alt={currentProject.title[lang]}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-6">
                <button
                  type="button"
                  onClick={() => setSelectedImage(currentProject)}
                  className="flex items-center gap-2 rounded-full bg-surface/90 px-4 py-2 text-xs font-bold text-foreground shadow-lg backdrop-blur hover:bg-surface"
                >
                  <Eye className="h-4 w-4 text-accent" />
                  <span>{lang === "ar" ? "معاينة الصورة بالحجم الكامل" : "Click to view full preview"}</span>
                </button>
              </div>

              {/* Tag overlay */}
              <div className="absolute top-4 start-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur shadow-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {currentProject.categoryLabel[lang]}
                </span>
              </div>
            </div>

            {/* Right Column: Project Info & Controls */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10 border-t border-border lg:border-t-0 lg:border-s">
              <div>
                <span className="eyebrow text-xs font-semibold text-primary">
                  {currentProject.categoryLabel[lang]}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl leading-snug">
                  {currentProject.title[lang]}
                </h3>
                <p className="mt-2 text-xs font-semibold text-accent">
                  {currentProject.subtitle[lang]}
                </p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {currentProject.description[lang]}
                </p>

                {/* Tech Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {currentProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border/80 bg-surface-2/80 px-2.5 py-1 text-[11px] font-mono text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Carousel Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-border/80 pt-6">
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                  <span className="text-base font-bold text-foreground">
                    {String(currentIndex + 1).padStart(2, "0")}
                  </span>
                  <span>/</span>
                  <span>{String(filteredProjects.length).padStart(2, "0")}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous project"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-surface-2 active:scale-95"
                  >
                    {dir === "rtl" ? (
                      <ChevronRight className="h-5 w-5" />
                    ) : (
                      <ChevronLeft className="h-5 w-5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-surface-2 active:scale-95"
                  >
                    {dir === "rtl" ? (
                      <ChevronLeft className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Grid Thumbnail Quick Selector */}
      <Reveal delay={250}>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {filteredProjects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border text-start transition-all duration-300 ${
                idx === currentIndex
                  ? "border-primary ring-2 ring-primary/40 shadow-lg scale-[1.02]"
                  : "border-border/80 bg-surface/50 opacity-70 hover:opacity-100 hover:border-primary/40"
              }`}
            >
              <div className="h-20 sm:h-24 w-full overflow-hidden bg-surface-2">
                <img
                  src={p.image}
                  alt={p.title[lang]}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5 bg-surface/90">
                <p className="line-clamp-1 text-[11px] font-bold text-foreground">
                  {p.title[lang]}
                </p>
                <p className="line-clamp-1 text-[9px] text-muted-foreground">
                  {p.categoryLabel[lang]}
                </p>
              </div>
            </button>
          ))}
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
            <div className="max-h-[80vh] overflow-auto rounded-xl">
              <img
                src={selectedImage.image}
                alt={selectedImage.title[lang]}
                className="w-full h-auto object-contain"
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
