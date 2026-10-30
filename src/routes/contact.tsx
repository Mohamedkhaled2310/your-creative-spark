import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { useApp } from "@/lib/app-context";
import { getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
import { sendContactEmail } from "@/lib/emailjs";
import { TikTokIcon } from "@/components/icons/TikTokIcon";
import {
  Mail,
  Calendar,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  Instagram,
  Facebook,
  ChevronDown,
  Check,
  Layers,
  Phone,
  MessageSquare,
  AlertCircle,
  Loader2,
} from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact DevAura Tech - Start Your Software Project | تواصل معنا" },
      {
        name: "description",
        content:
          "Get in touch with DevAura Tech software house. Book a free project consultation or discuss your custom software requirements with our expert team.",
      },
      {
        name: "keywords",
        content:
          "contact software house, hire developers, book software consultation, software project quote, custom software developers, تواصل مع شركة برمو, طلب استشارة برمجية, طلب عرض سعر برمجيات, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar,
      },
      { property: "og:title", content: "Contact DevAura Tech - Software House" },
      {
        property: "og:description",
        content: "Book a free 30-minute discovery session with our software development experts.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/contact" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
    ],
  }),
  component: Contact,
});

function CustomSelect({
  id,
  value,
  placeholder,
  options,
  onChange,
}: {
  id?: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative mt-2 w-full">
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-xs text-foreground outline-none transition-all duration-200 ${isOpen
            ? "border-primary ring-2 ring-primary/20 bg-surface/90 shadow-lg"
            : "border-input bg-surface-2/60 hover:border-primary/40 hover:bg-surface-2"
          }`}
      >
        <span className="flex items-center gap-2 truncate">
          <Layers className="h-3.5 w-3.5 text-accent shrink-0" />
          <span className={value ? "font-semibold text-foreground" : "text-muted-foreground/70"}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""
            }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full max-h-60 overflow-auto rounded-2xl border border-border/80 bg-surface/95 p-1.5 shadow-2xl backdrop-blur-2xl animate-[fade-up_0.15s_ease-out]">
          <div className="py-1">
            {options.map((opt) => {
              const isSelected = value === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs text-start transition-all duration-150 ${isSelected
                      ? "bg-primary/15 font-bold text-primary"
                      : "text-foreground hover:bg-surface-2/80 hover:text-accent"
                    }`}
                >
                  <span className="truncate me-2">{opt}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20";

const isEmailValid = (email: string) => {
  if (!email.trim()) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim());
};

export function Contact() {
  const { t, lang, theme } = useApp();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [emailTouched, setEmailTouched] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const isNameValid = formData.name.trim().length >= 2;
  const isEmailFieldValid = isEmailValid(formData.email);
  const isPhoneValid = formData.phone.trim().length >= 7;
  const isMessageValid = formData.message.trim().length >= 5;

  const isFormValid = isNameValid && isEmailFieldValid && isPhoneValid && isMessageValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || loading) return;
    setLoading(true);
    setSendError(null);
    const result = await sendContactEmail({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      service: formData.service,
      message: `Phone: ${formData.phone}\n\n${formData.message}`,
    });
    setLoading(false);
    if (result.success) {
      setSent(true);
    } else {
      setSendError(result.error || (lang === "ar" ? "حدث خطأ أثناء الإرسال، حاول مرة أخرى." : "Failed to send. Please try again."));
    }
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="relative isolate overflow-hidden pt-32 md:pt-28 px-6 pb-14 md:pb-16">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="grid-lines grid-pan absolute inset-0 opacity-40" />
          <div className="aurora top-[-15%] right-[20%] h-[500px] w-[500px] bg-primary/25 blur-3xl" />
          <div
            className="aurora top-[20%] left-[10%] h-[400px] w-[400px] bg-accent/20 blur-3xl"
            style={{ animationDelay: "-5s" }}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-10 pt-4 sm:pt-8 lg:grid-cols-12">
          {/* Left Column: Info & Consultation Cards */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{lang === "ar" ? "تواصل مباشر مع المهندسين" : "Direct Technical Contact"}</span>
              </span>

              <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground leading-[1.2] tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                  {t.contactPage.heroTitle}
                </span>
              </h1>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {t.contactPage.heroSubtitle}
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="card-pro mt-8 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-foreground">
                  {t.contactPage.consultCardTitle}
                </h2>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {t.contactPage.consultCardBody}
                </p>
                <a
                  href="mailto:info@devaura.tech?subject=Free%20Consultation%20Request"
                  className={buttonClass("outline", "mt-5 w-full justify-center text-xs py-2.5")}
                >
                  <Clock className="h-3.5 w-3.5 me-2" />
                  {t.contactPage.consultCardButton}
                </a>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-pro mt-5 p-7">
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <img
                    src={getLogoPath(lang, theme)}
                    alt={lang === "ar" ? "ديف أورا تيك" : "DevAura Tech"}
                    className="brand-logo-cropped h-7 w-auto"
                  />
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Mail className="h-4 w-4" />
                  </div>
                </div>
                <h2 className="mt-4 text-base font-bold text-foreground">
                  {t.contactPage.directCardTitle}
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {t.contactPage.directCardBody}
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  {/* Call Button */}
                  <a
                    href="tel:+201062437507"
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-surface-2/60 p-3 text-xs font-bold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-normal text-muted-foreground">
                        {lang === "ar" ? "الاتصال الهاتفي المباشر" : "Direct Phone Line"}
                      </span>
                      <span className="font-mono text-xs">+201062437507</span>
                    </div>
                  </a>

                  {/* WhatsApp Button */}
                  <a
                    href="https://wa.me/201062437507"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-400 transition-all duration-200 hover:bg-emerald-500/20"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-normal text-emerald-300/80">
                        {lang === "ar" ? "محادثات الواتساب الرسمية" : "Official WhatsApp Chat"}
                      </span>
                      <span className="font-mono text-xs">+201062437507</span>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:info@devaura.tech"
                    className="inline-flex items-center gap-2 pt-1 font-mono text-xs font-semibold text-accent hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>info@devaura.tech</span>
                  </a>

                  <div className="flex items-center gap-3 pt-3 border-t border-border/60">
                    <a
                      href="https://www.instagram.com/devaura_tech/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent"
                    >
                      <Instagram className="h-3.5 w-3.5 text-accent" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61594002371543"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent"
                    >
                      <Facebook className="h-3.5 w-3.5 text-accent" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://www.tiktok.com/@devaura8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent"
                    >
                      <TikTokIcon className="h-3.5 w-3.5 text-accent" />
                      <span>TikTok</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <div className="card-pro p-8 md:p-10 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground">{t.contactPage.formTitle}</h2>

                {sent ? (
                  <div className="mt-8 rounded-2xl border border-success/30 bg-success/10 p-8 text-center animate-[fade-up_0.3s_ease-out]">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-success">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-foreground">
                      {lang === "ar" ? "تم إرسال رسالتك بنجاح!" : "Message Sent Successfully!"}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {t.contactPage.formSuccess}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setEmailTouched(false);
                        setFormData({
                          name: "",
                          company: "",
                          email: "",
                          phone: "",
                          service: "",
                          message: "",
                        });
                      }}
                      className={buttonClass("outline", "mt-6 text-xs")}
                    >
                      {lang === "ar" ? "إرسال رسالة أخرى" : "Send Another Inquiry"}
                    </button>
                  </div>
                ) : (
                  <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formNameLabel} *
                        <input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formNamePlaceholder}
                        />
                      </label>

                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formPhoneLabel} *
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formPhonePlaceholder}
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formEmailLabel} *
                        <input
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
                          placeholder={t.contactPage.formEmailPlaceholder}
                        />
                        {emailTouched && formData.email && !isEmailFieldValid && (
                          <span className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-destructive">
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            <span>
                              {lang === "ar"
                                ? "برجاء إدخال صيغة بريد صحيحة (مثال: name@domain.com)"
                                : "Please enter a valid email format (e.g. name@domain.com)"}
                            </span>
                          </span>
                        )}
                      </label>

                      <div className="block text-xs font-medium text-foreground">
                        <label htmlFor="custom-service-select" className="block text-xs font-medium text-foreground mb-2">
                          {t.contactPage.formServiceLabel}
                        </label>
                        <CustomSelect
                          id="custom-service-select"
                          value={formData.service}
                          placeholder={lang === "ar" ? "اختر الخدمة المطلوبة" : "Select Service Type"}
                          options={t.contactPage.serviceOptions}
                          onChange={(val) => setFormData({ ...formData, service: val })}
                        />
                      </div>
                    </div>

                    <label className="block text-xs font-medium text-foreground">
                      {t.contactPage.formCompanyLabel}
                      <input
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={fieldClass}
                        placeholder={t.contactPage.formCompanyPlaceholder}
                      />
                    </label>

                    <label className="block text-xs font-medium text-foreground">
                      {t.contactPage.formMessageLabel} *
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={fieldClass}
                        placeholder={t.contactPage.formMessagePlaceholder}
                      />
                    </label>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className={buttonClass(
                          "primary",
                          `w-full justify-center py-3.5 text-sm transition-all duration-300 ${!isFormValid || loading
                            ? "opacity-40 cursor-not-allowed filter grayscale shadow-none pointer-events-none"
                            : "hover:scale-[1.01] shadow-xl shadow-primary/20"
                          }`
                        )}
                      >
                        {loading ? (
                          <Loader2 className="h-4 w-4 me-2 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4 me-2" />
                        )}
                        <span>
                          {loading
                            ? (lang === "ar" ? "جاري الإرسال..." : "Sending...")
                            : t.contactPage.formSubmit}
                        </span>
                      </button>

                      {sendError && (
                        <p className="mt-2.5 text-center text-[11px] font-medium text-destructive flex items-center justify-center gap-1.5">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{sendError}</span>
                        </p>
                      )}

                      {!isFormValid && !sendError && (
                        <p className="mt-2.5 text-center text-[11px] text-muted-foreground/80 flex items-center justify-center gap-1.5">
                          <AlertCircle className="h-3.5 w-3.5 text-amber-500/90 shrink-0" />
                          <span>
                            {lang === "ar"
                              ? "يرجى استكمال الحقول الإجباريّة (الاسم، البريد الإلكتروني، رقم الهاتف، والرسالة) لتفعيل زر الإرسال."
                              : "Please fill out all required fields (Name, Email, Phone, & Message) to enable send."}
                          </span>
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
