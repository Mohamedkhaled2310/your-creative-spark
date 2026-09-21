import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { useApp } from "@/lib/app-context";
import { getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
import { Target, Compass, Sparkles, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

import { getAboutImage } from "@/lib/dynamic-images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About DevAura Tech — Software House, Mission & Principles | من نحن" },
      {
        name: "description",
        content:
          "Learn about DevAura Tech: We transform client needs into modern, high-quality software solutions, web & mobile applications, AI solutions, and enterprise systems.",
      },
      {
        name: "keywords",
        content:
          "about DevAura Tech, software company profile, software engineering team, digital agency, custom coding, software developers, عن ديف أورا, فريق برمجة, شركة برمجيات, تطوير حلول رقمية, " +
          SEO_KEYWORDS.ar +
          ", " +
          SEO_KEYWORDS.en,
      },
      { property: "og:title", content: "About DevAura Tech — Software House & Digital Innovation" },
      {
        property: "og:description",
        content:
          "We engineer modern, scalable, and reliable software solutions that improve efficiency, automate processes, and support business growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/about" },
      { property: "og:image", content: "https://devaura.tech/logo-full.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

export function About() {
  const { t, dir, lang, theme } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero Section */}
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
                      <span>{t.aboutPage.badge}</span>
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl text-foreground">
                    {t.aboutPage.heroTitle}
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg font-medium text-foreground/90 leading-relaxed md:text-xl">
                    {t.aboutPage.heroSubtitle}
                  </p>
                </Reveal>
              </div>

              {/* Dynamic Image Column */}
              <div className="lg:col-span-6">
                <Reveal delay={300}>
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
                        key={`about-${lang}-${theme}`}
                        src={getAboutImage(lang, theme)}
                        alt={
                          lang === "ar"
                            ? "فريق عمل ديف أورا تيك يناقش أتمتة الأنظمة وبنية البرمجيات"
                            : "DevAura Tech Engineering Team reviewing Architecture & Cloud Systems"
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

        {/* Mission & Vision Cards */}
        <Section className="py-10 md:py-14">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal delay={100}>
              <div className="card-pro flex h-full flex-col justify-between p-8">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <Target className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-foreground">
                    {t.aboutPage.missionTitle}
                  </h2>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {t.aboutPage.missionBody}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="card-pro flex h-full flex-col justify-between p-8">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Compass className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-foreground">
                    {t.aboutPage.visionTitle}
                  </h2>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {t.aboutPage.visionBody}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* Core Principles */}
        <Section className="py-10 md:py-14">
          <SectionHeading
            title={t.aboutPage.principlesTitle}
            subtitle={t.aboutPage.principlesSubtitle}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.aboutPage.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="card-pro h-full p-8">
                  <span className="font-mono text-xs font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section className="pb-12 md:pb-16">
          <Reveal>
            <div className="cta-panel card-pro relative overflow-hidden px-8 py-14 text-center">
              <div className="grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative mx-auto max-w-xl">
                <h2 className="text-2xl font-bold sm:text-3xl text-foreground">{t.cta.title}</h2>
                <p className="mx-auto mt-4 text-sm text-muted-foreground leading-relaxed">
                  {t.cta.subtitle}
                </p>
                <div className="mt-8 flex justify-center">
                  <Link to="/contact" className={buttonClass("primary", "px-8 py-3.5")}>
                    <span>{t.cta.primary}</span>
                    {dir === "rtl" ? (
                      <ArrowLeft className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
