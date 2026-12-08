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
  TrendingUp,
  CheckCircle2,
  Zap,
  MessageSquare,
} from "lucide-react";

import {
  initialPortfolioProjects,
  type VisualProjectItem as ProjectItem,
} from "@/lib/site-content";
import { BorderBeam } from "./BorderBeam";

export type { ProjectItem };
export const portfolioProjects: ProjectItem[] = initialPortfolioProjects;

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
  const [selectedRoiItem, setSelectedRoiItem] = useState<ProjectItem | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const categories: Array<{
    id: "all" | "ai" | "web" | "systems";
    label: { en: string; ar: string };
  }> = [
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
    setCurrentIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1));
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

  const currentProject =
    filteredProjects[currentIndex] || filteredProjects[0] || portfolioProjects[0];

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
          className="mt-6 sm:mt-10 overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-surface/90 shadow-2xl backdrop-blur-xl transition-all duration-300 relative"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <BorderBeam duration={14} />
          <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
            {/* Left/Main Column: 3D Device & Laptop Window Mockup Container */}
            <div className="group relative isolate overflow-hidden p-2.5 sm:p-6 lg:order-2 lg:col-span-7 flex flex-col justify-center min-h-0 lg:min-h-[460px]">
              {/* Panel backdrop: grid + soft blue glow (matches the site backdrop) */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-surface-2/50" />
              <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
              <div className="pointer-events-none absolute -top-24 start-1/4 -z-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 end-0 -z-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

              {/* Device Window Frame */}
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-border/80 bg-background/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ring-1 ring-primary/10 transition-transform duration-500 group-hover:scale-[1.01]">
                {/* Browser/System Bar Header */}
                <div className="flex items-center justify-between border-b border-border/70 bg-surface/80 px-2.5 sm:px-4 py-1.5 sm:py-2.5 backdrop-blur">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div dir="ltr" className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-border/60 bg-surface-2/60 px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-mono text-muted-foreground max-w-[170px] sm:max-w-xs truncate">
                    <span className="text-emerald-400">https://</span>
                    <span className="truncate">devaura.tech/preview/{currentProject.id}</span>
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
                <div
                  className="relative aspect-[16/9] w-full overflow-hidden bg-surface-2 cursor-pointer"
                  onClick={() => setSelectedImage(currentProject)}
                >
                  <img
                    key={currentProject.id}
                    src={currentProject.image}
                    alt={currentProject.title[lang]}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={450}
                    className="slide-fade-img h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Zoom Hint Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur shadow-xl">
                      <Eye className="h-4 w-4 text-accent" />
                      <span>
                        {lang === "ar"
                          ? "اضغط للتكبير والمناظرة الكاملة"
                          : "Click to view full preview"}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Visual Hierarchy & Actions */}
            <div className="flex min-w-0 flex-col justify-between p-4 sm:p-8 lg:order-1 lg:col-span-5 lg:p-8 border-t border-border lg:border-t-0 lg:border-e">
              <div key={currentProject.id} className="slide-fade">
                {/* 1. Single Top Category Badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs font-semibold text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {currentProject.categoryLabel[lang]}
                </span>

                {/* 2. Main Title (H3) */}
                <h3 className="mt-2 sm:mt-3 line-clamp-1 text-lg font-bold text-foreground sm:text-3xl leading-snug">
                  {currentProject.title[lang]}
                </h3>

                {/* 3. Subtitle / Tagline */}
                <p className="mt-1 sm:mt-2 line-clamp-1 text-[11px] sm:text-xs font-semibold text-primary">
                  {currentProject.subtitle[lang]}
                </p>

                {/* 4. Short Description */}
                <p className="mt-2 sm:mt-4 line-clamp-2 min-h-[2lh] text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {currentProject.description[lang]}
                </p>

                {/* 4.1 NEW: Dedicated Business Benefits & Impact Highlight */}
                {currentProject.benefits && currentProject.benefits[lang]?.length > 0 && (
                  <div className="mt-3 sm:mt-4 rounded-xl sm:rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-surface-2/70 to-emerald-950/10 p-3 sm:p-3.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-1.5 mb-2">
                      <div className="flex items-center gap-1.5 text-emerald-400">
                        <TrendingUp className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                          {lang === "ar" ? "الفوائد والأثر المحقق" : "Verified Impact & Value"}
                        </span>
                      </div>
                      {currentProject.impactMetric && (
                        <span dir="auto" className="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                          {currentProject.impactMetric.value[lang]}
                        </span>
                      )}
                    </div>
                    {currentProject.impactMetric && (
                      <div className="text-[9px] sm:text-[10px] font-medium text-emerald-600 dark:text-emerald-400/90 flex items-center gap-1 mb-2">
                        <Zap className="h-2.5 w-2.5 shrink-0" />
                        <span className="leading-snug">{currentProject.impactMetric.label[lang]}</span>
                      </div>
                    )}
                    <div className="space-y-1 sm:space-y-1.5">
                      {currentProject.benefits[lang].slice(0, 2).map((b, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-1.5 text-[10px] sm:text-xs text-foreground/90 leading-tight"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Tech Stack Badges */}
                <div className="mt-3 sm:mt-6 flex flex-wrap gap-1 sm:gap-1.5">
                  {currentProject.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="shrink-0 whitespace-nowrap rounded-full border border-border/70 bg-surface-2/50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-mono text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 6. Carousel Controls & Action Button */}
              <div className="relative mt-4 sm:mt-8 border-t border-border/80 pt-3 sm:pt-6 space-y-3 sm:space-y-4">
                {/* Slide progress drawn on the divider line (no extra height) */}
                <div className="pointer-events-none absolute -top-px start-0 h-0.5 w-full overflow-hidden rounded-full">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-500 ease-out rtl:bg-gradient-to-l"
                    style={{ width: `${((currentIndex + 1) / filteredProjects.length) * 100}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onConsultClick || (() => setSelectedRoiItem(currentProject))}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-primary border border-primary/40 px-3 py-2 sm:py-2.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "طلب استشارة" : "Consultation"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRoiItem(currentProject)}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 sm:py-2.5 text-xs font-semibold text-emerald-500 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  >
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "دراسة الفوائد" : "ROI Dossier"}</span>
                  </button>
                </div>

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
                <h4 className="text-base font-bold text-foreground">{selectedImage.title[lang]}</h4>
                <p className="text-xs text-muted-foreground">{selectedImage.subtitle[lang]}</p>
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

      {/* NEW: ROI & Business Benefits Dossier Modal for Showcase */}
      {selectedRoiItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out] overflow-y-auto"
          onClick={() => setSelectedRoiItem(null)}
        >
          <div
            className="relative my-8 max-h-[92vh] max-w-2xl w-full overflow-y-auto rounded-3xl border border-border bg-surface p-5 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            dir={dir}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedRoiItem(null)}
              className="absolute top-4 end-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-foreground hover:bg-surface-3 transition-colors border border-border"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar"
                    ? "دراسة الفوائد والأثر التشغيلي"
                    : "Verified ROI & Impact Dossier"}
                </span>
              </span>
              <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-foreground">
                {selectedRoiItem.categoryLabel[lang]}
              </span>
            </div>

            <h3 className="mt-3 text-xl sm:text-2xl font-bold text-foreground">
              {selectedRoiItem.title[lang]}
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-primary">
              {selectedRoiItem.subtitle[lang]}
            </p>

            {/* Metric Banner */}
            {selectedRoiItem.impactMetric && (
              <div className="mt-5 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/20 via-emerald-500/10 to-transparent p-4 sm:p-5 flex items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {lang === "ar"
                      ? "مؤشر النتيجة الرئيسي (Key Impact Metric)"
                      : "Key Impact Metric"}
                  </span>
                  <div className="mt-1 text-sm sm:text-base font-semibold text-foreground">
                    {selectedRoiItem.impactMetric.label[lang]}
                  </div>
                </div>
                <div className="text-end shrink-0">
                  <div dir="auto" className="text-2xl sm:text-4xl font-extrabold font-mono text-emerald-400">
                    {selectedRoiItem.impactMetric.value[lang]}
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {selectedRoiItem.description[lang]}
            </p>

            {/* Benefits List */}
            {selectedRoiItem.benefits && selectedRoiItem.benefits[lang]?.length > 0 && (
              <div className="mt-5">
                <h4 className="text-sm font-bold text-foreground uppercase tracking-wide flex items-center gap-2 border-b border-border/70 pb-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    {lang === "ar"
                      ? "الفوائد والقيمة المضافة التي حققها النظام:"
                      : "Business Benefits & Value Delivered:"}
                  </span>
                </h4>
                <div className="mt-3 space-y-2">
                  {selectedRoiItem.benefits[lang].map((b, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-surface-2/60 p-3 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs mt-0.5">
                        ✓
                      </span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedRoiItem.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border/70 bg-surface-2 px-2.5 py-1 text-[11px] font-mono text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`https://wa.me/201062437507?text=${encodeURIComponent(
                  lang === "ar"
                    ? `مرحباً ديڤ أورا، اطلعت على مشروع (${selectedRoiItem.title.ar}) والفوائد المذكورة فيه، وأرغب في استشارة لبناء نظام مماثل.`
                    : `Hello DevAura, I reviewed the project (${selectedRoiItem.title.en}) and the benefits delivered, and I would like to consult on a similar solution.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar"
                    ? "طلب نظام مماثل مع نفس الفوائد"
                    : "Request System With Similar Benefits"}
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setSelectedRoiItem(null);
                  if (onConsultClick) onConsultClick();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-surface-3 transition-colors"
              >
                <span>{lang === "ar" ? "حجز استشارة مجانية" : "Book Free Discovery"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
