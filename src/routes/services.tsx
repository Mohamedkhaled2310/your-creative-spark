import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { ProjectsShowcase } from "@/components/site/ProjectsShowcase";
import { RegionalComplianceBanner } from "@/components/site/RegionalComplianceBanner";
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
  TrendingUp,
  PenTool,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Software House Services - Web, Mobile, AI & Custom ERP | DevAura Tech" },
      {
        name: "description",
        content:
          "Explore DevAura Tech services: Web & Mobile Application Development, Custom ERP/CRM Business Systems, AI Solutions & LLM Agents, API Integrations, and Cloud Architecture.",
      },
      {
        name: "keywords",
        content:
          "software house services, software company services, custom software, web development services, mobile app development, iOS app, Android app, Flutter development, React Native, custom ERP, CRM system, AI automation, AI agents, API integration, backend engineering, cloud architecture, خدمات برمجة, تصميم تطبيقات, تطوير مواقع, أنظمة إدارية, ذكاء اصطناعي, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar,
      },
      { property: "og:title", content: "Software House Services - DevAura Tech" },
      {
        property: "og:description",
        content:
          "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/services" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
    ],
  }),
  component: Services,
});

import { getServicesImage } from "@/lib/dynamic-images";

const serviceIcons = [Code, Layers, Cpu, Zap, Cloud, Palette, TrendingUp, PenTool, FileText];

export function Services() {
  const { t, dir, lang, theme } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* Hero & Feature Visual Showcase */}
        <section className="relative isolate overflow-hidden px-4 pt-8 pb-14 sm:px-6 md:pt-12 md:pb-20">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-40" />
            <div className="aurora top-[-15%] left-[25%] h-[500px] w-[500px] bg-primary/30 blur-3xl" />
            <div
              className="aurora top-[20%] right-[10%] h-[400px] w-[400px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-3s" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Text Column */}
              <div
                className={`lg:col-span-6 text-center ${dir === "rtl" ? "lg:text-right" : "lg:text-left"
                  }`}
              >
                <Reveal>
                  <div
                    className={`flex justify-center ${dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                      }`}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      <span>{t.servicesPage.heroBadge}</span>
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground leading-[1.2] tracking-tight">
                    <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                      {t.servicesPage.heroTitle}
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base font-normal text-muted-foreground leading-relaxed md:text-lg">
                    {t.servicesPage.heroSubtitle}
                  </p>
                </Reveal>

                {/* Service Domain Badges */}
                <Reveal delay={300}>
                  <div
                    className={`mt-8 flex flex-wrap gap-2 justify-center ${dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                      }`}
                  >
                    <span className="rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      💻 {lang === "ar" ? "تطبيقات الويب" : "Web Applications"}
                    </span>
                    <span className="rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      📱 {lang === "ar" ? "تطبيقات الموبايل" : "Mobile Apps"}
                    </span>
                    <span className="rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      📊 {lang === "ar" ? "أنظمة ERP وإدارة" : "ERP & Business Systems"}
                    </span>
                    <span className="rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      🤖 {lang === "ar" ? "حلول الذكاء الاصطناعي" : "AI Integration"}
                    </span>
                  </div>
                </Reveal>
              </div>

              {/* Dynamic Image Column */}
              <div className="lg:col-span-6">
                <Reveal delay={250}>
                  <div className="relative group rounded-3xl border border-border/80 bg-surface/90 p-2 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-primary/40">
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/30 via-accent/20 to-sky-500/30 opacity-40 blur-2xl group-hover:opacity-70 transition duration-700 pointer-events-none" />

                    <div className="relative flex items-center justify-between border-b border-border/70 bg-surface-2/90 px-3 sm:px-4 py-2 sm:py-2.5 rounded-t-2xl gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="rounded-md border border-border/60 bg-surface/70 px-2 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-mono text-muted-foreground flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>devaura.tech / services-workspace</span>
                      </div>
                      <div className="hidden sm:block h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                    </div>

                    <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-b-2xl bg-surface-2">
                      <img
                        key={`services-${lang}-${theme}`}
                        src={getServicesImage(lang, theme)}
                        alt={
                          lang === "ar"
                            ? "مطورون يعملون على أنظمة إدارية وذكاء اصطناعي وحوسبة سحابية"
                            : "Software developers engineering ERP systems, AI models, and Cloud Infrastructure"
                        }
                        className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.02]"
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

          {/* Regional Compliance & Payment Standards Banner */}
          <div className="mt-14">
            <RegionalComplianceBanner />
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
