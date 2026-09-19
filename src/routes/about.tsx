import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { useApp } from "@/lib/app-context";
import { getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
import { Target, Compass, Sparkles, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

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
      { property: "og:image", content: "https://devaura.tech/logo-en-light.webp" },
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
        <section className="hero-glow relative overflow-hidden px-6 pt-20 pb-20 md:pt-24 md:pb-24">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{t.aboutPage.badge}</span>
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-foreground">
                {t.aboutPage.heroTitle}
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <div className="mx-auto my-7 flex justify-center">
                <div className="card-pro inline-flex items-center justify-center p-6 bg-surface/80 backdrop-blur">
                  <img
                    src={getLogoPath(lang, theme, "full")}
                    alt="DevAura Tech — Ideas to Code to Real Solutions"
                    className="brand-logo-full h-28 md:h-36 w-auto"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <p className="mx-auto max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
                {t.aboutPage.heroSubtitle}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mx-auto mt-10 grid gap-6 md:grid-cols-2">
                <img
                  src="/about-1.webp"
                  alt={
                    lang === "ar"
                      ? "ديف أورا تيك — حلول برمجية"
                      : "DevAura Tech — Software Solutions"
                  }
                  className="rounded-xl border border-border shadow-xl"
                />
                <img
                  src="/about-2.webp"
                  alt={
                    lang === "ar"
                      ? "ديف أورا تيك — تطوير برامج"
                      : "DevAura Tech — Software Development"
                  }
                  className="rounded-xl border border-border shadow-xl"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <Section className="py-14 md:py-20">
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
        <Section className="py-14 md:py-20">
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
        <Section className="pb-24 md:pb-32">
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
