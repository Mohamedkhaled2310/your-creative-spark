import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import {
  Calculator,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Code2,
  Smartphone,
  Layers,
  Cpu,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  Lock,
} from "lucide-react";

interface ProjectTypeOption {
  id: string;
  label: { ar: string; en: string };
  icon: typeof Code2;
  description: { ar: string; en: string };
  baseWeeks: number;
}

interface ScopeOption {
  id: string;
  label: { ar: string; en: string };
  description: { ar: string; en: string };
  multiplier: number;
}

interface FeatureOption {
  id: string;
  label: { ar: string; en: string };
  extraDays: number;
}

export function ProjectCostEstimator({ onOpenConsultModal }: { onOpenConsultModal: () => void }) {
  const { lang, dir } = useApp();

  const projectTypes: ProjectTypeOption[] = [
    {
      id: "web",
      label: { ar: "تطبيق ويب أو منصة سحابية", en: "Web Platform / SaaS" },
      icon: Code2,
      description: { ar: "منصة ويب سريعة بـ React / Next.js", en: "High-speed React / Next.js Web App" },
      baseWeeks: 3,
    },
    {
      id: "mobile",
      label: { ar: "تطبيق موبايل (iOS & Android)", en: "Mobile App (iOS & Android)" },
      icon: Smartphone,
      description: { ar: "تطبيق هاتف هجين أصيل بـ Flutter", en: "Native cross-platform Flutter App" },
      baseWeeks: 4,
    },
    {
      id: "erp",
      label: { ar: "نظام إداري مخصص و ERP", en: "Custom ERP & CRM" },
      icon: Layers,
      description: { ar: "إدارة المخازن، الفواتير وسير العمل", en: "Inventory, Invoicing & Operations" },
      baseWeeks: 6,
    },
    {
      id: "ai",
      label: { ar: "حلول ذكاء اصطناعي وأتمتة", en: "AI & Smart Automation" },
      icon: Cpu,
      description: { ar: "وكلاء أذكياء ومعالجة بيانات ونماذج LLM", en: "AI Agents & LLM Integrations" },
      baseWeeks: 4,
    },
  ];

  const scopeOptions: ScopeOption[] = [
    {
      id: "mvp",
      label: { ar: "نسخة أولية سريعة (MVP)", en: "Fast MVP Launch" },
      description: { ar: "إطلاق سريع للميزات الأساسية بأعلى كفاءة", en: "Quick launch of core features" },
      multiplier: 1,
    },
    {
      id: "growth",
      label: { ar: "نظام متكامل لشركة نامية", en: "Growth Enterprise System" },
      description: { ar: "أتمتة شاملة لعمليات وفروع الشركة", en: "Comprehensive business automation" },
      multiplier: 1.5,
    },
    {
      id: "enterprise",
      label: { ar: "منصة مؤسسية كبرى", en: "Mega Enterprise Platform" },
      description: { ar: "بنية تحتية متقدمة تتحمل آلاف المستخدمين", en: "High-concurrency infrastructure" },
      multiplier: 2.2,
    },
  ];

  const featureOptions: FeatureOption[] = [
    { id: "payments", label: { ar: "بوابات دفع إلكتروني", en: "Payment Gateways" }, extraDays: 4 },
    { id: "multilang", label: { ar: "دعم لغات متعددة (عربي/إنجليزي)", en: "Multilingual Support" }, extraDays: 3 },
    { id: "billing", label: { ar: "فواتير لحظية ونقاط بيع POS", en: "POS & Invoicing Ledger" }, extraDays: 5 },
    { id: "api", label: { ar: "ربط واجهات APIs مع أنظمة خارجية", en: "Third-party API Integrations" }, extraDays: 4 },
    { id: "permissions", label: { ar: "صلاحيات دقيقة للمستخدمين", en: "Role-Based Permissions" }, extraDays: 3 },
  ];

  const [selectedType, setSelectedType] = useState<string>("web");
  const [selectedScope, setSelectedScope] = useState<string>("growth");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["multilang", "permissions"]);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const currentType = (projectTypes.find((t) => t.id === selectedType) ?? projectTypes[0])!;
  const currentScope = (scopeOptions.find((s) => s.id === selectedScope) ?? scopeOptions[1])!;

  // Calculate estimated weeks
  const featureDays = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find((f) => f.id === fId);
    return acc + (feat ? feat.extraDays : 0);
  }, 0);

  const totalDays = Math.round(currentType.baseWeeks * 7 * currentScope.multiplier + featureDays);
  const minWeeks = Math.max(2, Math.round(totalDays / 7) - 1);
  const maxWeeks = minWeeks + 2;

  const currentConfigSummary = `${currentType.label.ar} - ${currentScope.label.ar}`;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-surface/95 via-surface/90 to-surface-2/90 p-5 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-2xl">
      {/* Top Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent">
          <Calculator className="h-3.5 w-3.5" />
          <span>{lang === "ar" ? "حاسبة تقدير المشروع التفاعلية" : "Interactive Scope & Timeline Estimator"}</span>
        </span>
        <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-foreground">
          {lang === "ar" ? "قدّر وقت ونطاق مشروعك البرمجي في ثوانٍ" : "Estimate Your Software Timeline & Scope in Seconds"}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
          {lang === "ar"
            ? "اختر نوع نظامك والمتطلبات التي تبحث عنها لمعرفة النطاق الزمني التقريبي وخطة التنفيذ المناسبة."
            : "Select your project type and desired capabilities to view the estimated engineering timeline and recommended architecture."}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
        {/* Left/Main Column: Selection Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Project Type */}
          <div>
            <label className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-accent font-bold text-[11px]">
                1
              </span>
              <span>{lang === "ar" ? "اختر نوع المنصة أو النظام:" : "Select Project Type:"}</span>
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {projectTypes.map((type) => {
                const IconComp = type.icon;
                const isSelected = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 text-start transition-all duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-md shadow-primary/15"
                        : "border-border/80 bg-surface-2/60 hover:border-primary/40 hover:bg-surface-2"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground"
                      }`}
                    >
                      <IconComp className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-foreground">{type.label[lang]}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{type.description[lang]}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Scale & Scope */}
          <div>
            <label className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-accent font-bold text-[11px]">
                2
              </span>
              <span>{lang === "ar" ? "اختر حجم ونطاق العمل:" : "Select Scale & Scope:"}</span>
            </label>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {scopeOptions.map((scope) => {
                const isSelected = selectedScope === scope.id;
                return (
                  <button
                    key={scope.id}
                    type="button"
                    onClick={() => setSelectedScope(scope.id)}
                    className={`rounded-2xl border p-3 text-start transition-all duration-200 ${
                      isSelected
                        ? "border-accent bg-accent/10 shadow-md shadow-accent/15"
                        : "border-border/80 bg-surface-2/60 hover:border-accent/40 hover:bg-surface-2"
                    }`}
                  >
                    <div className="text-xs font-bold text-foreground">{scope.label[lang]}</div>
                    <div className="text-[10px] text-muted-foreground mt-1 leading-snug">
                      {scope.description[lang]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Required Features */}
          <div>
            <label className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5 mb-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-accent font-bold text-[11px]">
                3
              </span>
              <span>{lang === "ar" ? "حدد الميزات والقدرات المطلوبة:" : "Select Required Features:"}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {featureOptions.map((feat) => {
                const isChecked = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => toggleFeature(feat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                      isChecked
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300 font-bold"
                        : "border-border/80 bg-surface-2/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-md text-[10px] ${
                        isChecked ? "bg-emerald-400 text-black font-extrabold" : "border border-border"
                      }`}
                    >
                      {isChecked ? "✓" : ""}
                    </span>
                    <span>{feat.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Dynamic Estimate Card */}
        <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-surface-2/80 to-surface p-5 sm:p-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "النتيجة والتقدير الزمني" : "Timeline & Engineering Summary"}</span>
            </span>
            <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              {lang === "ar" ? "تقدير فوري" : "Instant Estimate"}
            </span>
          </div>

          {/* Time Estimate Box */}
          <div className="mt-4 text-center rounded-2xl border border-border/70 bg-surface/90 p-4 shadow-sm">
            <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
              <Clock className="h-3.5 w-3.5 text-accent" />
              <span>{lang === "ar" ? "المدة الزمنية المتوقعة للتسليم:" : "Estimated Delivery Window:"}</span>
            </div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-foreground font-mono text-emerald-400">
              {minWeeks} – {maxWeeks} {lang === "ar" ? "أسابيع" : "Weeks"}
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              {lang === "ar"
                ? "تشمل التصميم، كتابة الكود النظيف، الفحص، وتسليم كافة الملفات"
                : "Includes UI/UX, clean coding, QA testing & full source handover"}
            </div>
          </div>

          {/* Guarantees Checklist */}
          <div className="mt-4 space-y-2 border-t border-border/60 pt-3">
            <div className="flex items-center gap-2 text-xs text-foreground/90">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{lang === "ar" ? "ملكية الكود وقواعد البيانات بنسبة 100% للعميل" : "100% Complete Source Code Ownership"}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-foreground/90">
              <Lock className="h-4 w-4 text-accent shrink-0" />
              <span>{lang === "ar" ? "توقيع اتفاقية سرية (NDA) قبل مناقشة التفاصيل" : "Strict NDA signed before project kickoff"}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-foreground/90">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{lang === "ar" ? "دعم فني وتشغيلي مباشر بنسبة استقرار 99.9%" : "Direct SLA support & 99.9% uptime"}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={onOpenConsultModal}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 text-xs sm:text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{lang === "ar" ? "احصل على عرض السعر والمواصفات الرسمية" : "Get Official Scope & Quotation"}</span>
            </button>

            <a
              href={`https://wa.me/201062437507?text=${encodeURIComponent(
                `مرحباً ديف أورا، استخدمت حاسبة تقدير المشروع على موقعكم واخترت (${currentConfigSummary})، وأرغب في معرفة التفاصيل وعرض السعر.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 px-4 text-xs font-bold text-emerald-400 hover:bg-emerald-500/25 transition-all"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{lang === "ar" ? "ناقش التقدير فورياً على واتساب" : "Discuss on WhatsApp Direct"}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

