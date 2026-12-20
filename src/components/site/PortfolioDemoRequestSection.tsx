import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { buttonClass } from "./Button";
import { sendContactEmail } from "@/lib/emailjs";
import { submitLead } from "@/lib/leads";
import { WHATSAPP_PHONE } from "./WhatsAppButton";
import {
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  User,
  MessageSquare,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Zap,
} from "lucide-react";

export function PortfolioDemoRequestSection({ className = "" }: { className?: string }) {
  const { lang, dir } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    email: "",
    projectDetails: "",
  });

  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isNameValid = formData.name.trim().length >= 2;
  const isPhoneValid = formData.phone.trim().length >= 7;
  const isWhatsappValid = (sameAsPhone ? formData.phone : formData.whatsapp).trim().length >= 7;
  const isEmailFieldValid = isEmailValid(formData.email);
  const isDetailsValid = formData.projectDetails.trim().length >= 5;

  const isFormValid = isNameValid && isPhoneValid && isWhatsappValid && isEmailFieldValid && isDetailsValid;

  const handlePhoneChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      phone: val,
      whatsapp: sameAsPhone ? val : prev.whatsapp,
    }));
  };

  const handleToggleSameAsPhone = () => {
    const nextVal = !sameAsPhone;
    setSameAsPhone(nextVal);
    if (nextVal) {
      setFormData((prev) => ({ ...prev, whatsapp: prev.phone }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setLoading(true);
    setErrorMsg(null);

    const actualWhatsapp = sameAsPhone ? formData.phone : formData.whatsapp;

    const formattedMessage = [
      `📌 طلب ديمو تفاعلي سريع لمشروع جديد من صفحة سابقة الأعمال (تسليم خلال 24 ساعة):`,
      ``,
      `• الاسم: ${formData.name}`,
      `• رقم الهاتف: ${formData.phone}`,
      `• رقم الواتساب: ${actualWhatsapp}`,
      `• البريد الإلكتروني: ${formData.email}`,
      ``,
      `📝 تفاصيل ومتطلبات المشروع:`,
      `${formData.projectDetails}`,
      ``,
      `⏰ التعهد الموضح للعميل: إرسال الديمو المبدئي على الإيميل والمتابعة على الواتساب خلال 24 ساعة.`,
    ].join("\n");

    const sheetSaved = submitLead("Demo Requests", {
      name: formData.name,
      phone: formData.phone,
      whatsapp: actualWhatsapp,
      email: formData.email,
      projectDetails: formData.projectDetails,
    });

    const result = await sendContactEmail({
      name: formData.name,
      email: formData.email,
      company: `هاتف: ${formData.phone} | واتساب: ${actualWhatsapp}`,
      service: "طلب ديمو خلال 24 ساعة (Portfolio)",
      message: formattedMessage,
    });

    const savedToSheet = await sheetSaved;
    setLoading(false);

    if (result.success || savedToSheet) {
      setSent(true);
    } else {
      setErrorMsg(
        result.error ||
        (lang === "ar"
          ? "تعذر إرسال الطلب تلقائياً، يمكنك إرساله مباشرة عبر الواتساب."
          : "Failed to send request automatically. You can contact us directly via WhatsApp.")
      );
    }
  };

  const actualWhatsapp = sameAsPhone ? formData.phone : formData.whatsapp;
  const directWhatsappText =
    lang === "ar"
      ? `مرحباً ديڤ أورا تك 👋\nاطلعت على سابقة أعمالكم وأرغب في طلب ديمو لمشروعي الجديد:\n\n• الاسم: ${formData.name || "عميل DevAura"}\n• الهاتف: ${formData.phone || ""}\n• الإيميل: ${formData.email || ""}\n• تفاصيل المشروع: ${formData.projectDetails || "أرغب في مناقشة التفاصيل"}\n\nفي انتظار استلام الديمو المبدئي للمتابعة معكم.`
      : `Hello DevAura Tech 👋\nI reviewed your portfolio and would like to request an initial demo for my project:\n\n• Name: ${formData.name || "Client"}\n• Phone: ${formData.phone || ""}\n• Email: ${formData.email || ""}\n• Project Details: ${formData.projectDetails || "Looking forward to discussing the requirements."}`;

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(directWhatsappText)}`;

  const fieldClass =
    "mt-2 block w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary/20";

  return (
    <section id="demo-request" className={`relative overflow-hidden py-14 sm:py-20 ${className}`}>
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="grid-lines grid-pan absolute inset-0 opacity-30" />
        <div className="aurora top-[-10%] right-[15%] h-[420px] w-[420px] bg-primary/20 blur-3xl" />
        <div
          className="aurora bottom-[5%] left-[10%] h-[380px] w-[380px] bg-emerald-500/15 blur-3xl"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 backdrop-blur shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "⚡ نموذج تجريبي سريع ومجاني لمشروعك"
                  : "⚡ Fast & Free Interactive Prototype for Your Project"}
              </span>
            </span>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl lg:text-4xl text-foreground tracking-tight leading-[1.25]">
              {lang === "ar"
                ? "جاهز تبدأ مشروعك؟ اطلب ديمو مخصص لمشروعك الآن"
                : "Ready to Build? Request a Custom Interactive Demo"}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {lang === "ar"
                ? "اكتب بياناتك وتفاصيل فكرتك في النموذج التالي، وسيقوم فريقنا الهندسي بإعداد نموذج ديمو مبدئي (Interactive Demo) مخصص لمتطلباتك مع دراسة فنية وتكلفة تقديرية."
                : "Enter your contact details and project scope below. Our engineering leads will craft an initial interactive demo tailored to your requirements."}
            </p>
          </Reveal>
        </div>

        {/* CLARIFICATION NOTICE BANNER (رسالة توضيحية هامة كما طلب العميل) */}
        <Reveal delay={180}>
          <div className="mt-8 rounded-2xl sm:rounded-3xl border border-emerald-500/35 bg-gradient-to-r from-emerald-950/25 via-surface/90 to-emerald-950/20 dark:from-emerald-950/40 dark:via-surface dark:to-emerald-950/30 p-5 sm:p-6 shadow-xl backdrop-blur-xl ring-1 ring-emerald-500/20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-inner">
                  <Clock className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <Zap className="h-3 w-3" />
                      {lang === "ar" ? "رسالة توضيحية وتعهد التسليم:" : "Delivery Commitment & Next Steps:"}
                    </span>
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-300">
                      {lang === "ar" ? "خلال 24 ساعة فقط" : "Within 24 Hours"}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-foreground/95 leading-relaxed">
                    {lang === "ar" ? (
                      <>
                        بمجرد إرسال طلبك، <span className="text-emerald-600 dark:text-emerald-400 font-bold underline decoration-emerald-500/50">خلال يوم عمل واحد (24 ساعة)</span> سيتم تجهيز وإرسال نموذج ديمو مبدئي لمشروعك على بريدك الإلكتروني، وستتم المتابعة والتنسيق معك مباشرة عبر الواتساب لمراجعة العرض والخطوات التالية.
                      </>
                    ) : (
                      <>
                        Once submitted, <span className="text-emerald-600 dark:text-emerald-400 font-bold underline decoration-emerald-500/50">within 1 business day (24 hours)</span> an initial interactive project demo will be delivered to your email, followed by direct WhatsApp communication to review execution.
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* 3 Quick Guarantees Badges */}
              <div className="flex flex-wrap md:flex-col gap-2 shrink-0 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 md:border-s md:ps-4 border-emerald-500/25">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>{lang === "ar" ? "الديمو على الإيميل" : "Demo via Email"}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <MessageSquare className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>{lang === "ar" ? "المتابعة عبر الواتساب" : "WhatsApp Follow-up"}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{lang === "ar" ? "سرية كاملة وتوقيع NDA" : "100% NDA Protected"}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* THE INTERACTIVE FORM CARD */}
        <Reveal delay={240}>
          <div className="card-pro mt-8 p-6 sm:p-10 shadow-2xl relative overflow-hidden border-border/80 bg-surface/95 backdrop-blur-xl">
            {sent ? (
              /* Success View */
              <div className="py-8 text-center animate-[fade-up_0.3s_ease-out]">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 shadow-xl shadow-emerald-500/10">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <h3 className="mt-5 text-xl sm:text-2xl font-extrabold text-foreground">
                  {lang === "ar" ? "تم استلام تفاصيل مشروعك بنجاح! 🚀" : "Project Details Received Successfully! 🚀"}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  {lang === "ar" ? (
                    <>
                      شكراً لك يا <span className="font-bold text-foreground">{formData.name}</span>! فريق المهندسين بدأ في دراسة فكرة مشروعك. <br className="hidden sm:inline" />
                      سيصلك <span className="font-semibold text-emerald-500">رابط الديمو والتحليل الفني على بريدك الإلكتروني ({formData.email}) خلال 24 ساعة</span>، وسيتواصل معك مهندس الحساب مباشرة عبر الواتساب على رقم <span className="font-mono font-bold text-foreground" dir="ltr">{actualWhatsapp}</span>.
                    </>
                  ) : (
                    <>
                      Thank you, <span className="font-bold text-foreground">{formData.name}</span>! Our engineering team has started reviewing your project scope. <br className="hidden sm:inline" />
                      You will receive <span className="font-semibold text-emerald-500">the interactive demo at ({formData.email}) within 24 hours</span>, and we will follow up on WhatsApp at <span className="font-mono font-bold text-foreground" dir="ltr">{actualWhatsapp}</span>.
                    </>
                  )}
                </p>

                {/* Instant WhatsApp Redirection button */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{lang === "ar" ? "بدء المتابعة الآن عبر واتساب" : "Start WhatsApp Follow-up Now"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFormData({
                        name: "",
                        phone: "",
                        whatsapp: "",
                        email: "",
                        projectDetails: "",
                      });
                      setSameAsPhone(false);
                      setEmailTouched(false);
                    }}
                    className={buttonClass("outline", "px-6 py-3 text-xs sm:text-sm")}
                  >
                    {lang === "ar" ? "إرسال طلب مشروع آخر" : "Submit Another Request"}
                  </button>
                </div>
              </div>
            ) : (
              /* Request Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-border/70 pb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
                    <User className="h-4 w-4 text-primary" />
                    <span>{lang === "ar" ? "بيانات التواصل ومواصفات المشروع" : "Contact Information & Project Details"}</span>
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {lang === "ar"
                      ? "جميع الحقول مطلوبة لتجهيز الديمو بشكل دقيق وخاص بنشاطك."
                      : "All fields are required so we can tailor the initial demo precisely."}
                  </p>
                </div>

                {/* Row 1: Name & Phone */}
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <label className="block text-xs font-semibold text-foreground">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-accent" />
                      <span>{lang === "ar" ? "الاسم بالكامل" : "Full Name"} *</span>
                    </span>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={fieldClass}
                      placeholder={lang === "ar" ? "مثال: م. أحمد عبد العزيز" : "e.g., Alex Johnson"}
                    />
                  </label>

                  {/* Phone */}
                  <label className="block text-xs font-semibold text-foreground">
                    <span className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-accent" />
                      <span>{lang === "ar" ? "رقم الهاتف" : "Phone Number"} *</span>
                    </span>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      className={fieldClass}
                      placeholder={lang === "ar" ? "مثال: 01012345678 أو +966..." : "e.g., +20 10... or +966..."}
                      dir="ltr"
                    />
                  </label>
                </div>

                {/* Row 2: WhatsApp & Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* WhatsApp */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="whatsapp-input" className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{lang === "ar" ? "رقم الواتساب (للمتابعة المباشرة)" : "WhatsApp Number (For Direct Follow-up)"} *</span>
                      </label>

                      {/* Same as phone toggle */}
                      <button
                        type="button"
                        onClick={handleToggleSameAsPhone}
                        className={`text-[11px] font-semibold transition-colors px-2 py-0.5 rounded-md border ${sameAsPhone
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "border-border/70 bg-surface-2 text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        {lang === "ar" ? "✓ نفس رقم الهاتف" : "✓ Same as phone"}
                      </button>
                    </div>

                    <input
                      id="whatsapp-input"
                      required
                      type="tel"
                      disabled={sameAsPhone}
                      value={sameAsPhone ? formData.phone : formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className={`${fieldClass} ${sameAsPhone ? "opacity-75 cursor-not-allowed bg-surface-2/40" : ""}`}
                      placeholder={lang === "ar" ? "مثال: 01012345678 للمتابعة" : "e.g., +20 10..."}
                      dir="ltr"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email-input" className="block text-xs font-semibold text-foreground">
                      <span className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-accent" />
                        <span>{lang === "ar" ? "البريد الإلكتروني (لاستلام الديمو)" : "Email Address (To Receive Demo)"} *</span>
                      </span>
                    </label>

                    <input
                      id="email-input"
                      required
                      type="email"
                      value={formData.email}
                      onBlur={() => setEmailTouched(true)}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (!emailTouched) setEmailTouched(true);
                      }}
                      className={`${fieldClass} ${emailTouched && formData.email && !isEmailFieldValid
                        ? "border-destructive focus:border-destructive ring-1 ring-destructive/30"
                        : ""
                        }`}
                      placeholder={lang === "ar" ? "name@company.com" : "name@company.com"}
                      dir="ltr"
                    />
                    {emailTouched && formData.email && !isEmailFieldValid && (
                      <span className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-destructive">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>
                          {lang === "ar"
                            ? "برجاء إدخال صيغة بريد إلكتروني صحيحة."
                            : "Please enter a valid email address."}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Row 3: Project Details */}
                <label className="block text-xs font-semibold text-foreground">
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      <span>{lang === "ar" ? "تفاصيل المشروع وفكرتك البرمجية" : "Project Details & Scope"} *</span>
                    </span>
                    <span className="text-[11px] text-muted-foreground font-normal">
                      {lang === "ar" ? "(المنصة، المميزات، أي متطلبات خاصة)" : "(Platforms, key features, workflows)"}
                    </span>
                  </div>

                  <textarea
                    required
                    rows={4}
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    className={fieldClass}
                    placeholder={
                      lang === "ar"
                        ? "اكتب هنا تفاصيل مشروعك: ما هي فكرته؟ هل تحتاج موقع ويب، تطبيق موبايل، نظام إدارة ERP، أو ذكاء اصطناعي وأتمتة؟ ما هي أبرز الشاشات أو العمليات التي تود رؤيتها في الديمو؟"
                        : "Describe your project: What type of system do you need (Web, Mobile, ERP, AI)? What are the main features and workflows you would like to test in the demo?"
                    }
                  />
                </label>

                {/* Error Banner if any */}
                {errorMsg && (
                  <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 underline font-bold"
                    >
                      {lang === "ar" ? "إرسال عبر واتساب بدلاً من ذلك" : "Send via WhatsApp instead"}
                    </a>
                  </div>
                )}

                {/* Submit Row */}
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>
                      {lang === "ar"
                        ? "بياناتك محمية باتفاقية عدم إفصاح (NDA) ولن يتم مشاركتها أبداً."
                        : "Your data is strictly confidential under NDA."}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid || loading}
                    className={buttonClass(
                      "primary",
                      "w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-bold shadow-xl shadow-primary/25 disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
                    )}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                        <span>{lang === "ar" ? "جاري إرسال الطلب..." : "Submitting..."}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 shrink-0" />
                        <span>
                          {lang === "ar"
                            ? "إرسال الطلب واستلام الديمو خلال 24 ساعة"
                            : "Submit Request & Get Demo in 24h"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
