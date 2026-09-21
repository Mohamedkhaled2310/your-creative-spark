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

import { getServicesImage } from "@/lib/dynamic-images";

const serviceIcons = [Code, Layers, Cpu, Zap, Cloud, Palette];

export function Services() {
  const { t, dir, lang, theme } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero & Feature Visual Showcase */}
        <section className="hero-glow relative overflow-hidden px-4 pt-10 pb-12 sm:px-6 md:pt-14 md:pb-16">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Text Column */}
              <div
                className={`lg:col-span-6 text-center ${
                  dir === "rtl" ? "lg:text-right" : "lg:text-left"
                }`}
              >
                 <Reveal>
                  <div className="flex justify-center lg:justify-start">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      <span>{t.servicesPage.heroBadge}</span>
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-foreground">
                    {t.servicesPage.heroTitle}
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg font-medium text-foreground/90 leading-relaxed md:text-xl">
                    {t.servicesPage.heroSubtitle}
                  </p>
                </Reveal>
              </div>

              {/* Dynamic Image Column */}
              <div className="lg:col-span-6">
                <Reveal delay={250}>
                  <div className="card-pro group overflow-hidden border border-border bg-surface/85 backdrop-blur-md rounded-3xl shadow-2xl transition-all duration-300">
                    <div className="flex items-center gap-2 border-b border-border/80 bg-surface-2/80 px-4 py-3">
                      <span className="h-3 w-3 rounded-full bg-destructive/70" />
                      <span className="h-3 w-3 rounded-full bg-warning/70" />
                      <span className="h-3 w-3 rounded-full bg-success/70" />
                      <span className="ms-2 font-mono text-[11px] text-muted-foreground">
                        DevAura Engineering Workspace
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-surface">
                      <img
                        key={`services-${lang}-${theme}`}
                        src={getServicesImage(lang, theme)}
                        alt={
                          lang === "ar"
                            ? "مطورون يعملون على أنظمة إدارية وذكاء اصطناعي وحوسبة سحابية"
                            : "Software developers engineering ERP systems, AI models, and Cloud Infrastructure"
                        }
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Services Grid */}
        <Section className="py-10 md:py-14">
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
        <Section className="py-10 md:py-14">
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
          <div className="mt-12 border-t border-border/70 pt-10">
            <ProjectsShowcase />
          </div>

          {/* Inquiry Banner */}
          <Reveal delay={200}>
            <div className="cta-panel card-pro mt-12 px-8 py-10 text-center">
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
