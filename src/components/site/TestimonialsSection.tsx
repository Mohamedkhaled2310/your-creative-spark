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
        <div className="mt-10 mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface/90 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative">
          
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <Building2 className="h-3.5 w-3.5" />
              {current.sector}
            </span>

            {/* Rating Stars */}
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
          </div>

          <div className="mt-6 relative">
            <Quote className="h-10 w-10 text-primary/20 absolute -top-4 -start-4 pointer-events-none" />
            <blockquote className="text-base sm:text-lg md:text-xl font-medium text-foreground leading-relaxed ps-4 sm:ps-6 border-s-2 border-primary/40">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
          </div>

          <div className="mt-8 pt-6 border-t border-border/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 text-lg font-bold text-accent">
                {current.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {current.author}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {current.role} &bull; <span className="text-accent font-semibold">{current.company}</span>
                </p>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all hover:border-primary/60 hover:bg-surface-2 active:scale-95"
              >
                {dir === "rtl" ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
              </button>
              
              <div className="flex gap-1.5 px-2">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIdx ? "w-6 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-all hover:border-primary/60 hover:bg-surface-2 active:scale-95"
              >
                {dir === "rtl" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Grid Quick Selector for all clients */}
      <Reveal delay={240}>
        <div className="mt-6 mx-auto max-w-5xl grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, idx) => (
            <button
              key={item.author}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-2xl border p-4 text-start transition-all duration-300 ${
                idx === activeIdx
                  ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-md scale-[1.02]"
                  : "border-border/80 bg-surface/50 opacity-70 hover:opacity-100 hover:border-primary/30"
              }`}
            >
              <p className="text-xs font-bold text-foreground truncate">{item.author}</p>
              <p className="text-[10px] text-muted-foreground truncate">{item.company}</p>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
