import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import {
  XCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Layers,
  Database,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
  Clock,
  Zap,
} from "lucide-react";

interface ComparisonCategory {
  id: string;
  icon: typeof Layers;
  title: { ar: string; en: string };
  before: {
    title: { ar: string; en: string };
    points: { ar: string[]; en: string[] };
    badge: { ar: string; en: string };
  };
  after: {
    title: { ar: string; en: string };
    points: { ar: string[]; en: string[] };
    badge: { ar: string; en: string };
    metric: { ar: string; en: string };
  };
}

export function BeforeAfterSection({ onOpenConsultModal }: { onOpenConsultModal: () => void }) {
  const { lang, dir } = useApp();
  const [activeTab, setActiveTab] = useState<string>("erp");

  const categories: ComparisonCategory[] = [
    {
      id: "erp",
      icon: Database,
      title: {
        ar: "المخازن والتوريد والمشتريات",
        en: "Warehousing, Supply & Purchasing",
      },
      before: {
        title: {
          ar: "فوضى الجرد والورقيات التقليدية",
          en: "Spreadsheet & Inventory Blindspots",
        },
        badge: { ar: "قبل ديف أورا", en: "Before DevAura" },
        points: {
          ar: [
            "شيتات Excel مبعثرة بين الفروع تؤدي لعجز مستمر وتناقض في الكميات",
            "فواتير ورقية ومذكرات واتساب تضيع وتصعب مراجعتها محاسبياً",
            "عدم معرفة هوامش الربح الحقيقية لكل صنف وتأخر طلبات الشراء",
          ],
          en: [
            "Scattered Excel sheets between warehouses causing stock discrepancies and leakage",
            "Lost paper slips and WhatsApp orders that fail ledger audits",
            "Zero real-time margin visibility and delayed purchasing replenishment",
          ],
        },
      },
      after: {
        title: {
          ar: "منظومة ERP سحابية لحظية ومترابطة",
          en: "Unified Cloud ERP & Real-time Telemetry",
        },
        badge: { ar: "مع DevAura Tech", en: "With DevAura Tech" },
        metric: { ar: "دقة 100% وانعدام عجز المخزون", en: "100% Inventory Accuracy" },
        points: {
          ar: [
            "ربط المخازن والفروع آلياً بالباركود مع تنبيه لحظي عند وصول حد الطلب",
            "دورة مشتريات وتوريدات رقمية معتمدة بصلاحيات دقيقة وتتبع الفواتير",
            "لوحة تحكم تنفيذية تكشف صافي الأرباح وحركة الأصناف الأكثر مبيعاً فورياً",
          ],
          en: [
            "Real-time multi-warehouse barcode sync with automated reorder alerts",
            "Granular procurement workflow with role permissions and audit trails",
            "Live executive dashboards displaying true margins and fast-moving SKUs",
          ],
        },
      },
    },
    {
      id: "sales",
      icon: TrendingUp,
      title: {
        ar: "المبيعات وعروض الأسعار",
        en: "Sales Pipeline & Quotations",
      },
      before: {
        title: {
          ar: "تأخير الرد وفقدان العملاء",
          en: "Slow Quotations & Dropped Leads",
        },
        badge: { ar: "قبل ديف أورا", en: "Before DevAura" },
        points: {
          ar: [
            "استغراق أيام لإعداد وتجهيز عرض سعر فني أو تجاري للعميل",
            "تضارب الأسعار وخصومات عشوائية غير معتمدة من الإدارة",
            "صعوبة متابعة فريق المبيعات والمراحل التي وصل إليها كل عرض",
          ],
          en: [
            "Taking days to manually calculate and draft enterprise proposals",
            "Pricing confusion and unauthorized ad-hoc discounts",
            "Zero visibility into sales rep pipelines and customer stages",
          ],
        },
      },
      after: {
        title: {
          ar: "محرك عروض أسعار فوري وبوابة عملاء",
          en: "Automated Quotation Engine & Portal",
        },
        badge: { ar: "مع DevAura Tech", en: "With DevAura Tech" },
        metric: { ar: "تسريع إصدار العروض بنسبة 80%", en: "80% Faster Quote Delivery" },
        points: {
          ar: [
            "توليد عروض أسعار PDF رسمية بضغطة زر مع تطبيق شرائح الخصم آلياً",
            "بوابة رقمية تتيح للعميل استعراض العرض والموافقة إلكترونياً",
            "ربط المبيعات بالمخزن لحظياً لحجز البضاعة فور توقيع العقد",
          ],
          en: [
            "One-click certified PDF proposal generation with automated pricing matrices",
            "Client interactive acceptance portal with electronic signatures",
            "Instant warehouse stock lock upon proposal acceptance",
          ],
        },
      },
    },
    {
      id: "hr",
      icon: Clock,
      title: {
        ar: "الموارد البشرية ومسيرات الرواتب",
        en: "HR, Shifts & Payroll Operations",
      },
      before: {
        title: {
          ar: "حسابات يدوية ونزاعات مستمرة",
          en: "Manual Overtime & Payroll Chaos",
        },
        badge: { ar: "قبل ديف أورا", en: "Before DevAura" },
        points: {
          ar: [
            "استهلاك 3 إلى 4 أيام شهرياً في تفريغ أجهزة البصمة وحساب التأخيرات",
            "أخطاء بشرية متكررة في حساب الإضافي والبدلات تثير نزاعات مع الموظفين",
            "صعوبة تنظيم الشفتات وتغطية غياب الورديات في الفروع الميدانية",
          ],
          en: [
            "Losing 3-4 working days every month reconciling punch biometric files",
            "Human errors calculating overtime and deductions causing employee disputes",
            "Chaotic shift coordination and branch vacancy blindsides",
          ],
        },
      },
      after: {
        title: {
          ar: "أتمتة شاملة للحضور ومسيرات الرواتب",
          en: "Automated Attendance & Clean Payroll",
        },
        badge: { ar: "مع DevAura Tech", en: "With DevAura Tech" },
        metric: { ar: "توفير 3 أيام عمل كاملة شهرياً", en: "3 Working Days Saved / Month" },
        points: {
          ar: [
            "تسجيل حضور فوري ذكي مع حساب التأخيرات والغياب لحظة بلحظة آلياً",
            "إصدار شيت مسيرات الرواتب البنكي المعتمد (WPS) بضغطة زر واحدة",
            "جدولة ورديات مرنة تضمن عدم وجود عجز في أي فرع وإشعار الموظفات هاتفياً",
          ],
          en: [
            "Live attendance telemetry with automatic real-time deduction processing",
            "One-click certified bank payroll files (WPS-ready) calculation",
            "Flexible branch shift scheduling ensuring 100% staff coverage",
          ],
        },
      },
    },
    {
      id: "security",
      icon: ShieldCheck,
      title: {
        ar: "أمن البيانات وملكية الكود",
        en: "Cybersecurity & Code Ownership",
      },
      before: {
        title: {
          ar: "حلول مستأجرة وارتهان تقني",
          en: "Vendor Lock-In & Shared Clouds",
        },
        badge: { ar: "قبل ديف أورا", en: "Before DevAura" },
        points: {
          ar: [
            "اشتراكات شهرية متزايدة ومكلفة (Per User) ترهق ميزانية الشركة",
            "بيانات العملاء وأسرار التجارة مخزنة على خوادم عامة مجهولة",
            "عدم امتلاك الكود المصدري؛ إذا توقفت المنصة تتوقف شركتك بالكامل",
          ],
          en: [
            "Expensive perpetual per-user subscriptions draining company cashflow",
            "Confidential commercial data hosted on opaque shared multi-tenant clouds",
            "Zero source code ownership: if the platform shuts down, your business halts",
          ],
        },
      },
      after: {
        title: {
          ar: "ملكية كاملة 100% وأمان سحابي خاص",
          en: "100% Source Code & Private Cloud",
        },
        badge: { ar: "مع DevAura Tech", en: "With DevAura Tech" },
        metric: { ar: "ملكية كود 100% بدون اشتراكات", en: "100% Full Code Ownership" },
        points: {
          ar: [
            "تسليم مستودع Git كامل لكافة ملفات الكود وقواعد البيانات بدون شروط",
            "استضافة على خوادمك السحابية الخاصة (AWS/Cloudflare) مع تشفير عالي",
            "نظام يتوسع بدون دفع مليم واحد إضافي لكل موظف جديد ينضم للشركة",
          ],
          en: [
            "Complete Git repository handover with full database access and documentation",
            "Self-hosted on your private cloud with enterprise-grade encryption",
            "Scale freely without paying a single extra penny per new employee seat",
          ],
        },
      },
    },
  ];

  const currentCat = categories.find((c) => c.id === activeTab) || categories[0]!;

  return (
    <div className="relative isolate overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "ar"
              ? "مقارنة التحول الرقمي · Before & After"
              : "Business Transformation · Before & After"}
          </span>
        </span>

        <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
          {lang === "ar" ? (
            <>
              كيف تتغير كفاءة شركتك{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-emerald-400 bg-clip-text text-transparent">
                قبل وبعد أنظمة DevAura؟
              </span>
            </>
          ) : (
            <>
              How Your Operations Transform{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-emerald-400 bg-clip-text text-transparent">
                Before & After DevAura
              </span>
            </>
          )}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {lang === "ar"
            ? "شاهد الفرق الجذري بين استنزاف الوقت في الحلول الورقية والتقليدية، وبين امتلاك برمجيات مخصصة ترفع أرباحك وتمنحك تحكماً كاملاً."
            : "See the clear operational leap from scattered manual processes to a dedicated, high-speed custom system built around your workflow."}
        </p>
      </div>

      {/* Category Pills Navigation */}
      <Reveal delay={100}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto px-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-[1.02]"
                    : "border border-border/80 bg-surface/80 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-primary-foreground" : "text-accent"}`} />
                <span>{cat.title[lang]}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Comparison Grid (Side by Side) */}
      <Reveal delay={200}>
        <div className="mt-8 grid gap-6 lg:grid-cols-2 max-w-5xl mx-auto">
          {/* 1. BEFORE (Traditional Chaos) */}
          <SpotlightCard
            spotlightColor="rgba(244, 63, 94, 0.12)"
            className="border-rose-500/30 bg-gradient-to-b from-rose-950/10 via-surface/90 to-surface-2/90 p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-500/20 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-400 shrink-0">
                <XCircle className="h-3.5 w-3.5" />
                <span>{currentCat.before.badge[lang]}</span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-rose-400/80 shrink-0 whitespace-nowrap">
                {lang === "ar" ? "فوضى وأخطاء بشرية" : "High Bottlenecks & Risk"}
              </span>
            </div>

            <h3 className="mt-5 text-lg sm:text-xl font-bold text-foreground">
              {currentCat.before.title[lang]}
            </h3>

            <ul className="mt-6 space-y-3.5">
              {currentCat.before.points[lang].map((p, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <XCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* 2. AFTER (DevAura Unified Engineering) */}
          <SpotlightCard
            spotlightColor="rgba(16, 185, 129, 0.16)"
            className="border-emerald-500/40 bg-gradient-to-b from-emerald-950/20 via-surface/90 to-surface-2/90 p-5 sm:p-8 shadow-xl shadow-emerald-500/5 ring-1 ring-emerald-500/20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-emerald-500/25 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 dark:border-emerald-500/40 bg-emerald-500/10 dark:bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{currentCat.after.badge[lang]}</span>
              </span>

              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/30 dark:border-emerald-500/40 px-2.5 py-1 text-[11px] font-mono font-bold text-emerald-800 dark:text-emerald-300 shrink-0 whitespace-nowrap">
                <Zap className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span>{currentCat.after.metric[lang]}</span>
              </span>
            </div>

            <h3 className="mt-5 text-lg sm:text-xl font-bold text-foreground">
              {currentCat.after.title[lang]}
            </h3>

            <ul className="mt-6 space-y-3.5">
              {currentCat.after.points[lang].map((p, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-5 border-t border-emerald-500/20 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {lang === "ar" ? "أداء سحابي فائق وضمان استقرار" : "Guaranteed SLA & Scalable Architecture"}
              </span>
              <button
                type="button"
                onClick={onOpenConsultModal}
                className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
              >
                <span>{lang === "ar" ? "احجز جلستك" : "Start Transformation"}</span>
                {dir === "rtl" ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            </div>
          </SpotlightCard>
        </div>
      </Reveal>
    </div>
  );
}

