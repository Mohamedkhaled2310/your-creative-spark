import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { ProjectsShowcase } from "@/components/site/ProjectsShowcase";
import { useApp } from "@/lib/app-context";
import { getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
import {
  Code,
  Layers,
  Cpu,
  Zap,
  Cloud,
  Palette,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Software Services — Web, Mobile, AI & Custom Systems | DevAura Tech" },
      {
        name: "description",
        content:
          "Explore DevAura Tech services: Web & Mobile Application Development, Custom ERP/CRM Business Systems, AI Solutions & LLM Agents, API Integrations, and Cloud Architecture.",
      },
      {
        name: "keywords",
        content:
          "web development services, mobile app development, iOS app, Android app, Flutter development, React Native, custom ERP, CRM system, AI automation, AI agents, API integration, backend engineering, cloud architecture, خدمات برمجة, تصميم تطبيقات, تطوير مواقع, أنظمة إدارية, ذكاء اصطناعي, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar,
      },
      { property: "og:title", content: "Software Services — DevAura Tech" },
      {
        property: "og:description",
        content:
          "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/services" },
      { property: "og:image", content: "https://devaura.tech/logo-full.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/logo-full.png" },
    ],
  }),
  component: Services,
});

const serviceIcons = [Code, Layers, Cpu, Zap, Cloud, Palette];

export function Services() {
  const { t, dir, lang } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="hero-glow relative overflow-hidden px-6 pt-20 pb-20 md:pt-24 md:pb-24">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{lang === "ar" ? "خدماتنا الهندسية" : "Engineering Capabilities"}</span>
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                {t.servicesPage.heroTitle}
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
                {t.servicesPage.heroSubtitle}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Detailed Services Grid */}
        <Section className="py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.servicesSection.cards.map((s, i) => {
              const IconComp = serviceIcons[i % serviceIcons.length] ?? Code;
              return (
                <Reveal key={s.title} delay={(i % 3) * 110}>
                  <article className="card-pro flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h2 className="mt-6 text-xl font-bold text-foreground">{s.title}</h2>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-border/80 pt-5 text-xs text-muted-foreground">
                      {s.features.map((p) => (
                        <li key={p} className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Section>

        {/* Development Lifecycle Steps */}
        <Section className="py-14 md:py-20">
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            subtitle={t.process.subtitle}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="card-pro h-full p-6">
                  <span className="font-mono text-xs font-bold text-accent">{s.step}.</span>
                  <h3 className="mt-3 text-base font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Real Work & Past Deliveries */}
          <div className="mt-20 border-t border-border/70 pt-16">
            <ProjectsShowcase />
          </div>

          {/* Inquiry Banner */}
          <Reveal delay={200}>
            <div className="cta-panel card-pro mt-16 px-8 py-14 text-center">
              <h2 className="text-2xl font-bold sm:text-3xl text-foreground">
                {t.servicesPage.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground leading-relaxed">
                {t.servicesPage.ctaSubtitle}
              </p>
              <div className="mt-8">
                <Link to="/contact" className={buttonClass("primary", "px-8 py-3.5")}>
                  <span>{t.servicesPage.ctaButton}</span>
                  {dir === "rtl" ? (
                    <ArrowLeft className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Link>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
