import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import {
  ShieldCheck,
  Zap,
  Lock,
  Cpu,
  Clock,
  Sparkles,
  CheckCircle2,
  FileCode2,
} from "lucide-react";

export function ComparisonMatrix() {
  const { lang } = useApp();

  const standardsData = {
    eyebrow: lang === "ar" ? "معايير ديف أورا تيك" : "DevAura Engineering Standards",
    title:
      lang === "ar"
        ? "التزاماتنا ومعاييرنا الهندسية لبناء مشروعك"
        : "Our Engineering Commitments & Standards For Your Project",
    subtitle:
      lang === "ar"
        ? "نمنحك الأمان البرمجي الكامل، والسرعة، والملكية التامة منذ اليوم الأول وحتى ما بعد الإطلاق."
        : "Complete engineering peace of mind, speed, and 100% full ownership from day one to post-launch.",
    items: [
      {
        icon: FileCode2,
        badge: lang === "ar" ? "ملكية 100%" : "100% Yours",
        title: {
          ar: "ملكية الكود والملكية الفكرية",
          en: "Code & IP Ownership",
        },
        highlight: {
          ar: "ملكية قانونية 100% لك مع كامل مستودع Git",
          en: "100% Legally yours with full Git repository",
        },
        desc: {
          ar: "تسليم مستودع Git والوثائق الفنية وقواعد البيانات بالكامل بدون أي احتكار أو شروط.",
          en: "Complete Git repo handover, technical documentation, and database schemas with zero vendor lock-in.",
        },
        accentBorder: "border-sky-500/30",
        accentBg: "bg-sky-500/10",
        accentText: "text-sky-600 dark:text-sky-400",
      },
      {
        icon: Zap,
        badge: lang === "ar" ? "تسليم Agile" : "Agile Sprints",
        title: {
          ar: "الالتزام بالمواعيد والسرعة",
          en: "Delivery Speed & Timeline",
        },
        highlight: {
          ar: "تسليم مرحلي أسبوعي (Agile) وعروض حية",
          en: "Fast bi-weekly Agile sprints & live demos",
        },
        desc: {
          ar: "خطة واضحة وتسليم مرحلي سريع يضمن إطلاق مشروعك في الموعد المحدد وبدون أي مفاجآت.",
          en: "Clear roadmap with reliable milestones ensuring on-time launch with zero surprises.",
        },
        accentBorder: "border-emerald-500/30",
        accentBg: "bg-emerald-500/10",
        accentText: "text-emerald-700 dark:text-emerald-400",
      },
      {
        icon: Lock,
        badge: lang === "ar" ? "حماية NDA فورية" : "Instant NDA",
        title: {
          ar: "السرية القانونية وحماية الفكرة (NDA)",
          en: "Legal Confidentiality & NDA",
        },
        highlight: {
          ar: "توقيع NDA فوري وملزم قانونياً قبل أي خطوة",
          en: "Instant, legally binding mutual NDA protection",
        },
        desc: {
          ar: "عقد قانوني ملزم يحمي حقوقك وفكرتك التجارية وبياناتك قبل مشاركة تفاصيل المشروع.",
          en: "Enforceable non-disclosure agreement protecting your IP and trade secrets prior to deep technical discovery.",
        },
        accentBorder: "border-purple-500/30",
        accentBg: "bg-purple-500/10",
        accentText: "text-purple-600 dark:text-purple-400",
      },
      {
        icon: Cpu,
        badge: lang === "ar" ? "معايير سحابية" : "Modern Cloud",
        title: {
          ar: "الأطر البرمجية والأداء السحابي",
          en: "Modern Architecture & Performance",
        },
        highlight: {
          ar: "أحدث التقنيات (Next.js, Flutter, n8n, Cloud)",
          en: "Cutting-edge (Next.js, Flutter, n8n, Cloud, AI)",
        },
        desc: {
          ar: "تقنيات حديثة فائقة السرعة والأمان، مبنية وقابلة للتوسع لتتحمل ملايين الزيارات بسلاسة.",
          en: "Ultra-fast, hardened, and scalable tech stacks engineered to handle peak loads effortlessly.",
        },
        accentBorder: "border-amber-500/30",
        accentBg: "bg-amber-500/10",
        accentText: "text-amber-700 dark:text-amber-400",
      },
      {
        icon: Clock,
        badge: lang === "ar" ? "ضمان 60 يوماً" : "60-Day Warranty",
        title: {
          ar: "الدعم الفني وضمان الاستقرار بعد الإطلاق",
          en: "Post-Launch SLA & Support",
        },
        highlight: {
          ar: "ضمان مجاني 60 يوماً ومراقبة حية فورية",
          en: "60 Days Free SLA Guarantee & live telemetry",
        },
        desc: {
          ar: "متابعة حية للتأكد من استقرار السيرفرات وخلو الكود من المشاكل لضمان نجاح تشغيل مشروعك.",
          en: "Active post-launch monitoring to guarantee server stability, security, and zero downtime.",
        },
        accentBorder: "border-teal-500/30",
        accentBg: "bg-teal-500/10",
        accentText: "text-teal-700 dark:text-teal-400",
      },
    ],
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{standardsData.eyebrow}</span>
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-[2.6rem] leading-tight text-balance">
            {standardsData.title}
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {standardsData.subtitle}
          </p>
        </Reveal>
      </div>

      {/* Grid: 3 Cards on Top, 2 Cards on Bottom */}
      <div className="mt-12 sm:mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {standardsData.items.map((item, idx) => {
          const Icon = item.icon;
          // First 3 cards take 2 columns on lg (3 across 6 cols = 3 cards)
          // Last 2 cards take 3 columns on lg (2 across 6 cols = 2 cards centered)
          const spanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

          return (
            <Reveal key={idx} delay={idx * 80} className={spanClass}>
              <SpotlightCard
                spotlightColor="rgba(56, 189, 248, 0.12)"
                className="card-pro h-full p-6 sm:p-7 flex flex-col justify-between border-border/80 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden shadow-xl"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-border/60">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border ${item.accentBorder} ${item.accentBg} px-3 py-1 text-xs font-bold ${item.accentText}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.badge}</span>
                    </span>

                    <span className="font-mono text-xs font-bold text-muted-foreground/60">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.title[lang]}
                  </h3>

                  {/* Primary Highlight Pill */}
                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{item.highlight[lang]}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>

                {/* Bottom Status Marker */}
                <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>{lang === "ar" ? "معيار هندسي معتمد" : "Certified Standard"}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Active</span>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Bottom Summary Bar */}
      <Reveal delay={300}>
        <div className="mt-8 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-surface to-accent/10 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-3 text-start">
            <span className="text-xl sm:text-2xl shrink-0">💡</span>
            <p className="text-xs sm:text-sm font-semibold text-foreground leading-relaxed">
              {lang === "ar"
                ? "نلتزم بمعايير هندسية صارمة تجعل استثمارك البرمجي آمناً 100% وقابلاً للتوسع لسنوات."
                : "We adhere to strict engineering standards ensuring your software investment is 100% secure and scalable for years."}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-4 py-2 text-xs font-bold text-accent shrink-0 shadow-sm">
            <ShieldCheck className="h-4 w-4" />
            <span>{lang === "ar" ? "كودك 100% ملكك" : "100% Code Ownership"}</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
