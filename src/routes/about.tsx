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
      { title: "About DevAura Tech - Software House, Mission & Principles | من نحن" },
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
      { property: "og:title", content: "About DevAura Tech - Software House & Digital Innovation" },
      {
        property: "og:description",
        content:
          "We engineer modern, scalable, and reliable software solutions that improve efficiency, automate processes, and support business growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/about" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
    ],
  }),
  component: About,
});

export function About() {
  const { t, dir, lang, theme } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden px-4 pt-8 pb-14 sm:px-6 md:pt-12 md:pb-20">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-40" />
            <div className="aurora top-[-15%] left-[20%] h-[500px] w-[500px] bg-primary/25 blur-3xl" />
            <div
              className="aurora top-[20%] right-[15%] h-[400px] w-[400px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-4s" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Text Column */}
              <div
                className={`lg:col-span-6 text-center ${
                  dir === "rtl" ? "lg:text-right" : "lg:text-left"
                }`}
              >
                <Reveal>
                  <div
                    className={`flex justify-center ${
                      dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      <span>{t.aboutPage.badge}</span>
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl lg:text-5xl text-foreground leading-[1.2] tracking-tight">
                    <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                      {t.aboutPage.heroTitle}
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base font-normal text-muted-foreground leading-relaxed md:text-lg">
                    {t.aboutPage.heroSubtitle}
                  </p>
                </Reveal>

                {/* Quick Highlight Pills */}
                <Reveal delay={300}>
                  <div
                    className={`mt-8 flex flex-wrap gap-2.5 justify-center ${
                      dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-foreground">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span>{lang === "ar" ? "القاهرة، مصر" : "Cairo, Egypt HQ"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-foreground">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span>{lang === "ar" ? "دعم الخليج والسعودية عن بُعد" : "KSA & Gulf Support"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-foreground">
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      <span>{lang === "ar" ? "100% ملكية الكود" : "100% Code Ownership"}</span>
                    </span>
                  </div>
                </Reveal>
              </div>

              {/* Dynamic Image Column */}
              <div className="lg:col-span-6">
                <Reveal delay={250}>
                  <div className="relative group rounded-3xl border border-border/80 bg-surface/90 p-2 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-primary/40">
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/30 to-accent/30 opacity-30 blur-2xl group-hover:opacity-60 transition duration-700 pointer-events-none" />

                    <div className="relative flex items-center justify-between border-b border-border/70 bg-surface-2/90 px-3 sm:px-4 py-2 sm:py-2.5 rounded-t-2xl gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="rounded-md border border-border/60 bg-surface/70 px-2 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-mono text-muted-foreground flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>devaura.tech / engineering-team</span>
                      </div>
                      <div className="hidden sm:block h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                    </div>

                    <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-b-2xl bg-surface-2">
                      <img
                        key={`about-${lang}-${theme}`}
                        src={getAboutImage(lang, theme)}
                        alt={
                          lang === "ar"
                            ? "فريق عمل ديف أورا تيك يناقش أتمتة الأنظمة وبنية البرمجيات"
                            : "DevAura Tech Engineering Team reviewing Architecture & Cloud Systems"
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
