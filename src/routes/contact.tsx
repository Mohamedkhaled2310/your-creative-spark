import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { useApp } from "@/lib/app-context";
import {
  Mail,
  Calendar,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Devaura — Start Your Project & Book Consultation" },
      {
        name: "description",
        content:
          "Get in touch with Devaura software house. Book a free project consultation or discuss your software requirements with our expert team.",
      },
      { property: "og:title", content: "Contact Devaura — Software House" },
      {
        property: "og:description",
        content:
          "Book a free 30-minute discovery session with our software development experts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20";

export function Contact() {
  const { t, lang } = useApp();
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="hero-glow relative overflow-hidden px-6 pt-20 pb-24 md:pt-24 md:pb-32">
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
                  href="mailto:contact@devaura.pro?subject=Free%20Consultation%20Request"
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
                    src="/logo-cropped.png"
                    alt="DevAura Tech"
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
                <a
                  href="mailto:contact@devaura.pro"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent hover:underline"
                >
                  <span>contact@devaura.pro</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <div className="card-pro p-8 md:p-10 shadow-xl">
                <h2 className="text-2xl font-bold text-foreground">
                  {t.contactPage.formTitle}
                </h2>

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
                        {t.contactPage.formCompanyLabel}
                        <input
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
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={fieldClass}
                          placeholder={t.contactPage.formEmailPlaceholder}
                        />
                      </label>
                      <label className="block text-xs font-medium text-foreground">
                        {t.contactPage.formServiceLabel}
                        <select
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
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={fieldClass}
                        placeholder={t.contactPage.formMessagePlaceholder}
                      />
                    </label>

                    <button type="submit" className={buttonClass("primary", "w-full justify-center py-3.5 text-sm")}>
                      <Send className="h-4 w-4 me-2" />
                      <span>{t.contactPage.formSubmit}</span>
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
