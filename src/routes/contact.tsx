import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { useApp } from "@/lib/app-context";
import { getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
import { sendContactEmail } from "@/lib/emailjs";
import {
  Mail,
  Calendar,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact DevAura Tech — Start Your Software Project | تواصل معنا" },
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
      { property: "og:title", content: "Contact DevAura Tech — Software House" },
      {
        property: "og:description",
        content: "Book a free 30-minute discovery session with our software development experts.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/contact" },
      { property: "og:image", content: "https://devaura.tech/logo-full.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/logo-full.png" },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60 disabled:cursor-not-allowed";

export function Contact() {
  const { t, lang, theme } = useApp();
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const res = await sendContactEmail(formData);

    if (res.success) {
      setSent(true);
    } else {
      setErrorMsg(
        res.error ||
          (lang === "ar"
            ? "حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى أو التواصل معنا عبر الواتساب مباشرة."
            : "Failed to send message. Please try again or reach out via WhatsApp directly."),
      );
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="hero-glow relative overflow-hidden px-6 pt-10 pb-14 md:pt-14 md:pb-16">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          {/* Left Column: Info & Consultation Cards */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{lang === "ar" ? "تواصل مع خبرائنا" : "Get In Touch"}</span>
              </span>

              <h1 className="mt-6 text-3xl font-bold sm:text-4xl lg:text-5xl text-foreground leading-tight">
                {t.contactPage.heroTitle}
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
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href="mailto:info@devaura.tech"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>info@devaura.tech</span>
                  </a>

                  <a
                    href="https://wa.me/201062437507"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                      ✆
                    </span>
                    <span>+20 106 243 7507</span>
                  </a>

                  <div className="flex items-center gap-3 pt-2 border-t border-border/60">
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
                        setFormData({
                          name: "",
                          company: "",
                          email: "",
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
                    {errorMsg && (
                      <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive animate-[fade-up_0.2s_ease-out]">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <div className="flex-1 leading-relaxed">{errorMsg}</div>
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formNameLabel} *
                        <input
                          required
                          disabled={isSubmitting}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formNamePlaceholder}
                        />
                      </label>
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formCompanyLabel}
                        <input
                          disabled={isSubmitting}
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formCompanyPlaceholder}
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formEmailLabel} *
                        <input
                          required
                          type="email"
                          disabled={isSubmitting}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formEmailPlaceholder}
                        />
                      </label>
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formServiceLabel}
                        <select
                          disabled={isSubmitting}
                          className={fieldClass}
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        >
                          <option value="">
                            {lang === "ar" ? "اختر الخدمة المطلوبة" : "Select Service Type"}
                          </option>
                          {t.contactPage.serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block text-xs font-medium text-foreground">
                      {t.contactPage.formMessageLabel} *
                      <textarea
                        required
                        disabled={isSubmitting}
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={fieldClass}
                        placeholder={t.contactPage.formMessagePlaceholder}
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={buttonClass("primary", "w-full justify-center py-3.5 text-sm")}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 me-2 animate-spin" />
                          <span>{lang === "ar" ? "جاري الإرسال..." : "Sending..."}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 me-2" />
                          <span>{t.contactPage.formSubmit}</span>
                        </>
                      )}
                    </button>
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
