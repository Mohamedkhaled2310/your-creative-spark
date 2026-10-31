import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { buttonClass } from "./Button";
import { ShieldCheck, Sparkles, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

export function FreeConsultationSection({
  onOpenModal,
  className = "",
}: {
  onOpenModal: () => void;
  className?: string;
}) {
  const { t, lang, dir } = useApp();

  const data = t.freeConsultation || {
    eyebrow: "استشارة وبدء مرن",
    title: "استشارة مجانية لتحليل متطلبات نظامك خلال 24 ساعة",
    subtitle:
      "هل تتخوف من غموض التكلفة أو حساسية الفكرة؟ نوقع اتفاقية سرية معلومات (NDA) رسمية لحماية بياناتك قبل البدء في التفاصيل.",
    ndaBadge: "🔒 ضمان توقيع اتفاقية عدم افصاح وسرية معلومات (NDA) رسمية",
    steps: [],
  };

  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Subtle Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 pointer-events-none rounded-3xl" />

      <div className="relative rounded-3xl border border-primary/20 bg-surface/80 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 backdrop-blur shadow-sm max-w-full text-center">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{data.ndaBadge}</span>
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="mt-5 text-3xl font-bold text-balance sm:text-4xl text-foreground">
              {data.title}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {data.subtitle}
            </p>
          </Reveal>
        </div>

        {/* 4 Steps Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((st, idx) => (
            <Reveal key={st.num} delay={150 + idx * 50}>
              <div className="relative h-full rounded-2xl border border-border/80 bg-surface-2/60 p-6 flex flex-col justify-between hover:border-primary/40 hover:bg-surface-2 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-primary/40">
                      {st.num}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-foreground">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Action Banner */}
        <Reveal delay={350}>
          <div className="mt-10 pt-8 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
            <div>
              <p className="text-sm font-bold text-foreground">
                {lang === "ar"
                  ? "جاهز للبدء في دراسة تقنية لمشروعك؟"
                  : "Ready to start your technical discovery?"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === "ar"
                  ? "بدون أي التزام مالي، ونضمن لك حماية الفكرة فوراً."
                  : "Zero financial commitment. We guarantee complete IP protection."}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenModal}
              className={buttonClass(
                "primary",
                "w-full sm:w-auto px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold shadow-xl shadow-primary/20 whitespace-nowrap"
              )}
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{lang === "ar" ? "احجز استشارتك المجانية الآن" : "Book Free Consultation Now"}</span>
              {dir === "rtl" ? (
                <ArrowLeft className="h-4 w-4 shrink-0" />
              ) : (
                <ArrowRight className="h-4 w-4 shrink-0" />
              )}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
