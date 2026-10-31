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

        {/* Global 5-Star Rating Trust Badge */}
        <Reveal delay={40}>
          <div className="mt-3.5 inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 sm:px-4 py-1.5 shadow-sm backdrop-blur-sm max-w-full text-center">
            <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 shrink-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400 drop-shadow-sm" />
              ))}
            </div>
            <span className="text-xs font-bold text-foreground whitespace-nowrap">
              {lang === "ar"
                ? "تقييم 5.0 نجوم (+100 مشروع ناجح)"
                : "Rated 5.0 / 5.0 Stars (100+ Shipped Projects)"}
            </span>
          </div>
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
        <div className="mt-8 sm:mt-12 mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-gradient-to-b from-surface/95 via-surface/90 to-surface-2/95 p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] backdrop-blur-2xl relative group">
          
          {/* Subtle Accent Glow effect inside card */}
          <div className="absolute -top-24 -end-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/15 transition-all duration-500" />
          
          <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent shadow-sm">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span>{current.sector}</span>
            </span>

            {/* 5-Star Rating Badge */}
            <div className="flex items-center gap-2 rounded-full border border-amber-500/30 dark:border-amber-500/40 bg-amber-500/10 dark:bg-amber-500/15 px-3.5 py-1.5 shadow-md shadow-amber-500/5 backdrop-blur-md">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400 drop-shadow-sm" />
                ))}
              </div>
              <span className="text-xs font-extrabold text-foreground font-mono">5.0 / 5.0</span>
              <span className="hidden sm:inline text-[10px] text-amber-900 dark:text-amber-200 font-bold bg-amber-500/20 dark:bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-500/30 dark:border-amber-400/30">
                {lang === "ar" ? "تقييم 5 نجوم معتمد" : "Verified 5-Star"}
              </span>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="mt-6 sm:mt-8 relative z-10">
            <Quote className="h-8 w-8 sm:h-12 sm:w-12 text-primary/25 absolute -top-4 -start-3 sm:-top-5 sm:-start-5 pointer-events-none" />
            <blockquote className="text-base sm:text-lg lg:text-xl font-medium text-foreground leading-relaxed sm:leading-loose ps-4 sm:ps-7 border-s-2 border-primary/50">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
          </div>

          {/* Author & Controls Footer */}
          <div className="mt-8 pt-6 sm:pt-8 border-t border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            
            {/* Client Profile Info */}
            <div className="flex items-center gap-4 w-full sm:w-auto text-start">
              {current.avatar ? (
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover border-2 border-primary/40 ring-4 ring-primary/10 shadow-md shrink-0 transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/40 ring-4 ring-primary/10 text-lg sm:text-xl font-bold text-accent shrink-0">
                  {current.author.charAt(0)}
                </div>
              )}

              <div className="flex flex-col items-start text-start min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-foreground truncate w-full tracking-tight">
                  {current.author}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 mt-0.5 text-start w-full">
                  <span className="truncate">{current.role}</span>
                  <span className="hidden sm:inline text-border">&bull;</span>
                  <span className="text-accent font-semibold bg-accent/10 px-2.5 py-0.5 rounded-md border border-accent/20 truncate w-fit max-w-full inline-block">
                    {current.company}
                  </span>
                </p>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-3 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95 shadow-sm"
              >
                {dir === "rtl" ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
              </button>
              
              <div className="flex items-center gap-2 px-2">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIdx ? "w-7 bg-primary shadow-sm shadow-primary/50" : "w-2.5 bg-border hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all duration-200 hover:border-primary hover:bg-primary/10 hover:text-primary active:scale-95 shadow-sm"
              >
                {dir === "rtl" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Quick Client Selection Pills */}
      <Reveal delay={240}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto px-2 sm:px-4">
          {items.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 max-w-full ${
                idx === activeIdx
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-[1.02]"
                  : "border border-border/80 bg-surface/80 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <Star className={`h-3 w-3 shrink-0 fill-amber-400 text-amber-400 ${idx === activeIdx ? "fill-amber-300 text-amber-300" : ""}`} />
              <span className="truncate max-w-[170px] sm:max-w-none">{item.company}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold shrink-0 ${
                idx === activeIdx ? "bg-white/20 text-white" : "bg-amber-400/10 text-amber-500"
              }`}>
                5.0 ★
              </span>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
