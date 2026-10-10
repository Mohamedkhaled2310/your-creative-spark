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

import { initialPortfolioProjects, type VisualProjectItem as ProjectItem } from "@/lib/site-content";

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
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={500}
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
