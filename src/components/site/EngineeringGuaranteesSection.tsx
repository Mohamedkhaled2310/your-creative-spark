import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";
import { ShieldCheck, Code2, Lock, Cpu, Sparkles, CheckCircle2 } from "lucide-react";

export function EngineeringGuaranteesSection() {
  const { lang } = useApp();

  const guarantees = [
    {
      icon: Code2,
      number: "01",
      title: {
        en: "Clean Code & Modular Architecture",
        ar: "بنية هندسية نظيفة وأكواد نمطية",
      },
      description: {
        en: "Every codebase is crafted following strict SOLID principles, clean folder structures, and zero technical debt. Fully scalable for future growth.",
        ar: "نبني كافة الأنظمة وفق مبادئ SOLID والمعايير القياسية العالمية لكتابة كود نظيف وقابل للتوسع دون الحاجة لإعادة كتابته عند النمو.",
      },
      badge: {
        en: "Scalable Architecture",
        ar: "بنية قابلة للتوسع",
      },
    },
    {
      icon: Lock,
      number: "02",
      title: {
        en: "100% IP & Code Ownership",
        ar: "ملكية كاملة للكود والملكية الفكرية",
      },
      description: {
        en: "Complete transfer of source code repositories, databases, and deployment keys. Protected with binding NDAs before project launch.",
        ar: "تحويل كامل لجميع مستودعات الكود والمستندات وقواعد البيانات باسم مؤسستك مع توقيع اتفاقيات عدم الإفصاح NDA من اليوم الأول.",
      },
      badge: {
        en: "Full IP Transfer",
        ar: "ملكية فكرية 100%",
      },
    },
    {
      icon: Cpu,
      number: "03",
      title: {
        en: "AI & Cloud Integration Infrastructure",
        ar: "بنية تحتية مجهزة للذكاء الاصطناعي والسحابة",
      },
      description: {
        en: "High-throughput APIs, containerized Docker deployments, and LLM readiness built right into your core business systems.",
        ar: "واجهات برمجية عالية السرعة، بيئات سحابية مؤتمتة عبر Docker وKubernetes، وجاهزية تامة لربط نماذج الذكاء الاصطناعي.",
      },
      badge: {
        en: "Enterprise Cloud & AI",
        ar: "حلول سحابية وذكاء اصطناعي",
      },
    },
    {
      icon: ShieldCheck,
      number: "04",
      title: {
        en: "Guaranteed SLA & Post-Launch Support",
        ar: "اتفاقية مستوى الخدمة ودعم متواصل",
      },
      description: {
        en: "Dedicated technical support, real-time performance telemetry, and instant patch delivery to ensure 99.9% uptime for your operations.",
        ar: "دعم فني مخصص، مراقبة مستمرة لأداء الأنظمة، وصيانة دورية تضمن استقرار عملياتك بنسبة تشغيل مرتفعة وتجاوب فوري.",
      },
      badge: {
        en: "99.9% Uptime SLA",
        ar: "ضمان الاستقرار 99.9%",
      },
    },
  ];

  return (
    <div>
      <SectionHeading
        eyebrow={
          lang === "ar" ? "معايير الجودة والتنفيذ" : "ENGINEERING STANDARDS & COMMITMENT"
        }
        title={
          lang === "ar"
            ? "التزام هندسي يضمن لك الاستقرار والنمو"
            : "Engineering Commitments Built for Enterprise Stability"
        }
        subtitle={
          lang === "ar"
            ? "نتبع أعلى المعايير القياسية في تطوير البرمجيات لضمان أمان نظامك، نظافة الكود، وتسليمه في الموعد المحدد."
            : "We adhere to rigorous software engineering benchmarks to deliver secure, maintainable, and high-performing digital systems."
        }
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {guarantees.map((item, index) => {
          const IconComp = item.icon;
          return (
            <Reveal key={item.number} delay={index * 120}>
              <div className="card-pro group h-full p-7 flex flex-col justify-between border border-border/80 bg-surface/80 backdrop-blur-md rounded-3xl">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-accent transition-transform duration-300 group-hover:scale-110">
                      <IconComp className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground/80">
                      {item.number}
                    </span>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-[11px] font-semibold text-accent">
                    <Sparkles className="h-3 w-3" />
                    {item.badge[lang]}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-foreground leading-snug">
                    {item.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-border/60 pt-4 text-xs font-semibold text-accent">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span>
                    {lang === "ar" ? "معيار معتمد في DevAura" : "Verified DevAura Engineering Standard"}
                  </span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
