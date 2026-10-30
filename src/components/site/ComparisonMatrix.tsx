import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { CheckCircle2, XCircle, AlertCircle, Sparkles, ShieldCheck } from "lucide-react";

export function ComparisonMatrix() {
  const { lang, dir } = useApp();

  const matrixData = {
    eyebrow: lang === "ar" ? "المقارنة الحاسمة" : "The Decisive Comparison",
    title:
      lang === "ar"
        ? "لماذا تختار ديف أورا تيك لبناء مشروعك؟"
        : "Why Choose DevAura Tech For Your Software?",
    subtitle:
      lang === "ar"
        ? "مقارنة صريحة وشفافة بين العمل معنا، وبين المستقلين (Freelancers)، والشركات البرمجية التقليدية."
        : "An honest, transparent comparison between partnering with DevAura, hiring freelancers, or dealing with legacy agencies.",
    columns: {
      criteria: lang === "ar" ? "معيار التقييم" : "Evaluation Factor",
      freelancer: lang === "ar" ? "المستقل (Freelancer)" : "Freelancers",
      traditional: lang === "ar" ? "الشركات التقليدية" : "Traditional Agencies",
      devaura: lang === "ar" ? "DevAura Tech" : "DevAura Tech",
    },
    rows: [
      {
        feature: {
          ar: "ملكية الكود والملكية الفكرية",
          en: "Code & IP Ownership",
        },
        desc: {
          ar: "تسليم مستودع Git والوثائق وقواعد البيانات بدون شروط",
          en: "Full Git repository, database & documentation handover",
        },
        freelancer: {
          status: "negative",
          text: {
            ar: "كود غير موثق وغالباً غير مكتمل",
            en: "Undocumented, fragmented code",
          },
        },
        traditional: {
          status: "negative",
          text: {
            ar: "احتكار الكود وفرض اشتراكات شهرية",
            en: "Vendor lock-in & continuous recurring fees",
          },
        },
        devaura: {
          status: "positive",
          text: {
            ar: "ملكية قانونية 100% لك مع كامل الـ Git",
            en: "100% Legally Yours with complete Git repo",
          },
        },
      },
      {
        feature: {
          ar: "الالتزام بالمواعيد والسرعة",
          en: "Delivery Speed & Timeline",
        },
        desc: {
          ar: "خطة واضحة وتسليم مرحلي سريع يضمن إطلاق المشروع",
          en: "Clear roadmap with reliable sprint milestones",
        },
        freelancer: {
          status: "negative",
          text: {
            ar: "احتمالية التأخر والغياب المفاجئ",
            en: "Frequent delays & sudden vanishing",
          },
        },
        traditional: {
          status: "warning",
          text: {
            ar: "شهور طويلة وبيروقراطية واجتماعات بطيئة",
            en: "6-12 months of bureaucratic waterfall",
          },
        },
        devaura: {
          status: "positive",
          text: {
            ar: "تسليم مرحلي أسبوعي (Agile) وعروض حية",
            en: "Fast bi-weekly Agile sprints & live demos",
          },
        },
      },
      {
        feature: {
          ar: "السرية القانونية وحماية الفكرة (NDA)",
          en: "Legal NDA & Idea Protection",
        },
        desc: {
          ar: "عقد قانوني ملزم يحمي حقوقك قبل مشاركة تفاصيل المشروع",
          en: "Legally enforceable NDA signed before discovery",
        },
        freelancer: {
          status: "negative",
          text: {
            ar: "بدون أي حماية قانونية أو التزام",
            en: "Zero enforceable legal guarantee",
          },
        },
        traditional: {
          status: "warning",
          text: {
            ar: "إجراءات قانونية معقدة تأخذ أسابيع",
            en: "Tedious legal red-tape taking weeks",
          },
        },
        devaura: {
          status: "positive",
          text: {
            ar: "توقيع NDA فوري وملزم خلال دقائق",
            en: "Instant mutual NDA signed in minutes",
          },
        },
      },
      {
        feature: {
          ar: "الأطر البرمجية والأداء السحابي",
          en: "Modern Tech Stack & Architecture",
        },
        desc: {
          ar: "تقنيات حديثة سريعة وآمنة وقابلة للتوسع لملايين الزوار",
          en: "Ultra-fast, secure stacks built to scale seamlessly",
        },
        freelancer: {
          status: "negative",
          text: {
            ar: "قوالب جاهزة متهالكة وترقيع بطيء",
            en: "Fragile templates & technical debt",
          },
        },
        traditional: {
          status: "warning",
          text: {
            ar: "أطر عمل قديمة وبطيئة يصعب تطويرها",
            en: "Outdated legacy tech, slow to innovate",
          },
        },
        devaura: {
          status: "positive",
          text: {
            ar: "أحدث التقنيات (Next.js, Flutter, n8n, Cloud)",
            en: "Cutting-edge (Next.js, Flutter, n8n, AI)",
          },
        },
      },
      {
        feature: {
          ar: "الدعم الفني وضمان الاستقرار بعد الإطلاق",
          en: "Post-Launch SLA Guarantee",
        },
        desc: {
          ar: "متابعة حية للتأكد من استقرار السيرفرات وخلو الكود من المشاكل",
          en: "Active monitoring to ensure 99.9% uptime and zero bugs",
        },
        freelancer: {
          status: "negative",
          text: {
            ar: "ينتهي التواصل بمجرد استلام الدفعة",
            en: "Disappears immediately after payment",
          },
        },
        traditional: {
          status: "warning",
          text: {
            ar: "عقود صيانة سنوية باهظة ومبالغ فيها",
            en: "Rigid, expensive monthly maintenance fees",
          },
        },
        devaura: {
          status: "positive",
          text: {
            ar: "ضمان مجاني 60 يوماً ومراقبة حية فورية",
            en: "60 Days Free SLA Guarantee & live support",
          },
        },
      },
    ],
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{matrixData.eyebrow}</span>
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-[2.6rem] leading-tight text-balance">
            {matrixData.title}
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {matrixData.subtitle}
          </p>
        </Reveal>
      </div>

      {/* Desktop / Tablet Comparison Table */}
      <Reveal delay={200}>
        <div className="mt-10 sm:mt-14 overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-surface/70 backdrop-blur-xl shadow-2xl relative">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 end-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-border/80 bg-surface-2/60">
                  <th className="p-4 sm:p-5 text-start text-xs sm:text-sm font-bold text-muted-foreground w-[32%]">
                    {matrixData.columns.criteria}
                  </th>
                  <th className="p-4 sm:p-5 text-center text-xs sm:text-sm font-semibold text-muted-foreground w-[22%]">
                    {matrixData.columns.freelancer}
                  </th>
                  <th className="p-4 sm:p-5 text-center text-xs sm:text-sm font-semibold text-muted-foreground w-[22%]">
                    {matrixData.columns.traditional}
                  </th>
                  <th className="p-4 sm:p-5 text-center text-xs sm:text-sm font-extrabold text-primary bg-primary/10 border-x border-primary/25 w-[24%] relative">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
                      <span>{matrixData.columns.devaura}</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs sm:text-sm">
                {matrixData.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-surface-2/40 transition-colors duration-150"
                  >
                    {/* Feature & Description */}
                    <td className="p-4 sm:p-5 text-start align-middle">
                      <p className="font-bold text-foreground text-xs sm:text-sm">
                        {row.feature[lang]}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                        {row.desc[lang]}
                      </p>
                    </td>

                    {/* Freelancer */}
                    <td className="p-4 sm:p-5 text-center align-middle bg-surface/40">
                      <div className="inline-flex flex-col items-center gap-1">
                        <XCircle className="h-4 w-4 text-rose-500/80 shrink-0" />
                        <span className="text-[11px] sm:text-xs text-muted-foreground font-medium">
                          {row.freelancer.text[lang]}
                        </span>
                      </div>
                    </td>

                    {/* Traditional Agency */}
                    <td className="p-4 sm:p-5 text-center align-middle bg-surface/40">
                      <div className="inline-flex flex-col items-center gap-1">
                        <AlertCircle className="h-4 w-4 text-amber-500/80 shrink-0" />
                        <span className="text-[11px] sm:text-xs text-muted-foreground font-medium">
                          {row.traditional.text[lang]}
                        </span>
                      </div>
                    </td>

                    {/* DevAura Tech (Winner Column) */}
                    <td className="p-4 sm:p-5 text-center align-middle bg-primary/5 border-x border-primary/20">
                      <div className="inline-flex flex-col items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                        <span className="text-[11px] sm:text-xs font-bold text-foreground">
                          {row.devaura.text[lang]}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Summary Bar inside table */}
          <div className="border-t border-border/80 bg-surface-2/80 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground font-medium text-center sm:text-start">
              {lang === "ar"
                ? "💡 نلتزم بمعايير هندسية صارمة تجعل استثمارك البرمجي آمناً 100% وقابلاً للتوسع لسنوات."
                : "💡 We adhere to strict engineering standards ensuring your software investment is 100% secure and scalable for years."}
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent shrink-0">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "كودك 100% ملكك" : "100% Code Ownership"}</span>
            </div>
          </div>

        </div>
      </Reveal>
    </div>
  );
}

