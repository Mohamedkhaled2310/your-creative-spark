import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { ChevronLeft, ChevronRight, Quote, Building2, Sparkles, Star } from "lucide-react";

export function TestimonialsSection({ className = "" }: { className?: string }) {
  const { t, lang, dir } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonialsData = t.testimonialsSection || {
    eyebrow: "آراء وشركاء النجاح",
    title: "ثقة راسخة من مؤسسين وقادة أعمال",
    subtitle: "تعرف على انطباعات عملائنا في قطاعات التكنولوجيا، القانون، التعليم، والمقاولات.",
    items: [],
  };

  const items = testimonialsData.items || [];
  const current = items[activeIdx] || items[0];

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % items.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  if (!items.length || !current) return null;

  return (
    <section className={`relative ${className}`}>
      <div className="text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>{testimonialsData.eyebrow}</span>
          </span>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl lg:text-[2.5rem] text-foreground">
            {testimonialsData.title}
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base leading-relaxed">
            {testimonialsData.subtitle}
          </p>
        </Reveal>
      </div>

      {/* Main Interactive Testimonial Card */}
      <Reveal delay={180}>
        <div className="mt-8 sm:mt-10 mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-surface/90 p-5 sm:p-8 lg:p-12 shadow-2xl backdrop-blur-xl relative">
          
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-accent">
              <Building2 className="h-3 sm:h-3.5 w-3 sm:w-3.5 shrink-0" />
              <span>{current.sector}</span>
            </span>

            {/* Rating Stars */}
            <div className="flex items-center gap-0.5 sm:gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-400" />
              ))}
            </div>
          </div>

          <div className="mt-5 sm:mt-6 relative">
            <Quote className="h-7 w-7 sm:h-10 sm:w-10 text-primary/20 absolute -top-3 -start-3 sm:-top-4 sm:-start-4 pointer-events-none" />
            <blockquote className="text-sm sm:text-lg md:text-xl font-medium text-foreground leading-relaxed ps-3 sm:ps-6 border-s-2 border-primary/40">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
          </div>

          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-4 text-start">
            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto text-start">
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 text-base sm:text-lg font-bold text-accent shrink-0">
                {current.author.charAt(0)}
              </div>
              <div className="flex flex-col items-start text-start min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-foreground truncate w-full">
                  {current.author}
                </h3>
                <p className="text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1.5 mt-0.5 text-start w-full">
                  <span className="truncate">{current.role}</span>
                  <span className="hidden sm:inline">&bull;</span>
                  <span className="text-accent font-semibold truncate">{current.company}</span>
                </p>
              </div>
            </div>

            {/* Carousel Controls - Centered on Mobile */}
            <div className="flex items-center justify-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all hover:border-primary/60 hover:bg-surface-2 active:scale-95"
              >
                {dir === "rtl" ? <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" /> : <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
              </button>
              
              <div className="flex items-center gap-1.5 px-2">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIdx ? "w-5 sm:w-6 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all hover:border-primary/60 hover:bg-surface-2 active:scale-95"
              >
                {dir === "rtl" ? <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" /> : <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
