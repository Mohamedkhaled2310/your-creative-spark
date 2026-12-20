import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { buttonClass } from "./Button";
import { submitLead } from "@/lib/leads";
import {
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Send,
  Loader2,
  Building2,
  Phone,
  Mail,
  User,
} from "lucide-react";

export function ConsultationModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { lang, dir } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [projectType, setProjectType] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!isOpen) return null;

  const projectTypes =
    lang === "ar"
      ? [
        { id: "web", title: "تطبيق ويب / منصة", desc: "React, Next.js, Laravel, Cloud Web Platform" },
        { id: "mobile", title: "تطبيق جوال (iOS & Android)", desc: "Flutter / React Native" },
        { id: "erp", title: "نظام إداري مخصص / ERP", desc: "أنظمة إدارة الشركات والمخازن (PostgreSQL / MySQL / MongoDB)" },
        { id: "ai", title: "حلول الذكاء الاصطناعي والأتمتة", desc: "AI Agents, LLM, n8n, Workflow Automation" },
        { id: "api", title: "ربط أنظمة وبوابات APIs", desc: "Payment Gateways, REST/GraphQL" },
        { id: "marketing", title: "تسويق وهوية بصرية وصناعة محتوى", desc: "إعلانات ممولة، هوية تجارية، كتابة إعلانية" },
      ]
      : [
        { id: "web", title: "Web Platform / SaaS", desc: "React, Next.js, Laravel, Cloud Web Platform" },
        { id: "mobile", title: "Mobile App (iOS & Android)", desc: "Flutter / React Native" },
        { id: "erp", title: "Custom ERP & Business System", desc: "Enterprise Operations & ERP (PostgreSQL / MySQL / MongoDB)" },
        { id: "ai", title: "AI & Automation Solution", desc: "AI Agents, LLM, n8n, Workflow Automation" },
        { id: "api", title: "API Integration & Cloud", desc: "Payment Gateways, REST/GraphQL" },
        { id: "marketing", title: "Marketing, Branding & Content", desc: "Paid Ads, Visual Identity & Copywriting" },
      ];

  const budgetRanges =
    lang === "ar"
      ? ["أقل من 5,000 ج.م", "10,000 - 50,000 ج.م", "+100,000 ج.م / مشروع كبير"]
      : ["Under 5,000 EGP", "10,000 - 50,000 EGP", "+100,000 EGP / Enterprise"];

  const handleSend = async () => {
    if (!name.trim() || !phone.trim() || sending) return;
    const selectedTypeObj = projectTypes.find((p) => p.id === projectType);
    setSending(true);
    setFailed(false);
    const ok = await submitLead("Consultations", {
      projectType: selectedTypeObj ? selectedTypeObj.title : projectType,
      budget,
      name,
      phone,
      email,
      details,
    });
    setSending(false);
    if (ok) setIsSubmitted(true);
    else setFailed(true);
  };

  const handleReset = () => {
    setStep(1);
    setProjectType("");
    setBudget("");
    setName("");
    setPhone("");
    setEmail("");
    setDetails("");
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out]"
      onClick={handleReset}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-surface/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleReset}
          className="absolute top-5 end-5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-foreground transition-colors hover:bg-surface"
        >
          <X className="h-5 w-5" />
        </button>

        {/* NDA Header Badge */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>
              {lang === "ar"
                ? "اتفاقية سرية معلومات (NDA) مضمونة"
                : "Protected under Official NDA"}
            </span>
          </span>
        </div>

        {/* Header Title */}
        <h3 className="mt-4 text-2xl font-bold text-foreground">
          {lang === "ar"
            ? "احجز استشارتك التقنية وتحليل متطلبات نظامك"
            : "Book Your Software Discovery & Tech Audit"}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          {lang === "ar"
            ? "خطوتان بسيطتان لتحديد النطاق، الميزانية، وتحديد موعد جلسة تحليل مجانية خلال 24 ساعة."
            : "Two quick steps to define project scope, budget, and get a free proposal within 24 hours."}
        </p>

        {/* Progress Bar */}
        <div className="mt-6 flex items-center gap-2">
          <div
            className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 1 ? "bg-primary" : "bg-border"
              }`}
          />
          <div
            className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 2 ? "bg-primary" : "bg-border"
              }`}
          />
        </div>

        {isSubmitted ? (
          <div className="mt-8 py-8 text-center animate-[fade-up_0.3s_ease-out]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="mt-4 text-xl font-bold text-foreground">
              {lang === "ar" ? "تم استلام طلب الاستشارة!" : "Request received!"}
            </h4>
            <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              {lang === "ar"
                ? "وصلتنا تفاصيل مشروعك، وفريقنا هيتواصل معاك على رقمك خلال 24 ساعة لتحديد موعد الاستشارة."
                : "We've received your project details. Our team will contact you on your number within 24 hours to schedule the consultation."}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:info@devaura.tech?subject=Discovery%20Call%20Booking"
                className={buttonClass("primary", "px-6 py-2.5 text-xs")}
              >
                <Calendar className="h-4 w-4 me-2" />
                <span>
                  {lang === "ar"
                    ? "حجز موعد عبر التقويم المباشر"
                    : "Book via Direct Calendar"}
                </span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className={buttonClass("outline", "px-6 py-2.5 text-xs")}
              >
                {lang === "ar" ? "إغلاق النافذة" : "Close Window"}
              </button>
            </div>
          </div>
        ) : step === 1 ? (
          /* STEP 1: Project Type & Budget */
          <div className="mt-6 space-y-5 animate-[fade-up_0.2s_ease-out]">
            <div>
              <label className="block text-xs font-bold text-foreground mb-3">
                {lang === "ar" ? "1. اختر نوع الخدمة أو النظام المطلوب *" : "1. Select Project Type *"}
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {projectTypes.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setProjectType(pt.id)}
                    className={`flex flex-col text-start p-3.5 rounded-2xl border transition-all duration-200 ${projectType === pt.id
                      ? "border-primary bg-primary/10 ring-1 ring-primary/40 shadow-md"
                      : "border-border/80 bg-surface-2/60 hover:border-primary/40 hover:bg-surface-2"
                      }`}
                  >
                    <span className="text-xs font-bold text-foreground">{pt.title}</span>
                    <span className="mt-1 text-[10px] text-muted-foreground">{pt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-3">
                {lang === "ar" ? "2. الميزانية التقديرية المتوقعة" : "2. Target Budget Range"}
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {budgetRanges.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`rounded-xl border p-2.5 text-center text-xs font-semibold transition-all duration-200 ${budget === b
                      ? "border-accent bg-accent/15 text-accent font-bold"
                      : "border-border/80 bg-surface-2/60 text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                      }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border/80 flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                {lang === "ar" ? "استشارة مجانية 100% بدون أي التزام" : "100% Free & No Commitment"}
              </span>

              <button
                type="button"
                disabled={!projectType}
                onClick={() => setStep(2)}
                className={buttonClass(
                  "primary",
                  "px-6 py-2.5 text-xs disabled:opacity-50 disabled:pointer-events-none",
                )}
              >
                <span>{lang === "ar" ? "متابعة الخطوة التالية" : "Next Step"}</span>
                {dir === "rtl" ? (
                  <ArrowLeft className="h-3.5 w-3.5 ms-1.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5 ms-1.5" />
                )}
              </button>
            </div>
          </div>
        ) : (
          /* STEP 2: Contact Info & Action */
          <div className="mt-6 space-y-4 animate-[fade-up_0.2s_ease-out]">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {lang === "ar" ? "الاسم الكريم *" : "Your Name *"}
                </label>
                <div className="relative">
                  <User className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: م. أحمد علي" : "e.g. Alex Taylor"}
                    className="w-full rounded-xl border border-input bg-surface-2/60 ps-9 pe-4 py-2.5 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {lang === "ar" ? "رقم الواتساب / الهاتف *" : "WhatsApp / Phone Number *"}
                </label>
                <div className="relative">
                  <Phone className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={lang === "ar" ? "+20 10... أو +966..." : "+20 10... or +966..."}
                    className="w-full rounded-xl border border-input bg-surface-2/60 ps-9 pe-4 py-2.5 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {lang === "ar" ? "البريد الإلكتروني" : "Work Email"}
                </label>
                <div className="relative">
                  <Mail className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-input bg-surface-2/60 ps-9 pe-4 py-2.5 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">
                  {lang === "ar" ? "اسم الشركة / الجهة" : "Company / Organization"}
                </label>
                <div className="relative">
                  <Building2 className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "اختياري" : "Optional"}
                    className="w-full rounded-xl border border-input bg-surface-2/60 ps-9 pe-4 py-2.5 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                {lang === "ar" ? "نبذة مختصرة عن فكرة المشروع أو أهدافه" : "Brief Project Scope / Notes"}
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "اكتب أي تفاصيل مساعدة أو استفسار محدد..."
                    : "Share key requirements or goals..."
                }
                className="w-full rounded-xl border border-input bg-surface-2/60 p-3 text-xs text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                {lang === "ar" ? "← الرجوع للخطوة السابقة" : "← Back"}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!name.trim() || !phone.trim() || sending}
                  className={buttonClass("primary", "px-6 py-2.5 text-xs disabled:opacity-50 disabled:pointer-events-none")}
                >
                  {sending ? <Loader2 className="h-4 w-4 me-2 animate-spin" /> : <Send className="h-4 w-4 me-2" />}
                  <span>
                    {sending
                      ? lang === "ar" ? "جاري الإرسال..." : "Sending..."
                      : lang === "ar" ? "إرسال طلب الاستشارة" : "Send request"}
                  </span>
                </button>
              </div>
            </div>
            {failed ? (
              <p role="alert" className="mt-4 text-center text-xs font-bold text-red-500">
                {lang === "ar" ? "حصلت مشكلة في الإرسال، جرّب تاني بعد لحظات." : "Something went wrong. Please try again in a moment."}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
