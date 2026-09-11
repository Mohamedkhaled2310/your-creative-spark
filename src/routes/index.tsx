import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { buttonClass } from "@/components/site/Button";
import { ProjectsShowcase } from "@/components/site/ProjectsShowcase";
import { useApp } from "@/lib/app-context";
import { techStackList } from "@/lib/translations";
import {
  Code,
  Smartphone,
  Cpu,
  Layers,
  Cloud,
  Palette,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DevAura Tech — Software House & Digital Solutions | بيت برمجيات وتطوير حلول رقمية" },
      {
        name: "description",
        content:
          "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems (ERP/CRM), AI solutions, APIs, and system integrations.",
      },
      {
        name: "keywords",
        content:
          "software house, software company, custom software development, web development, mobile app development, AI solutions, AI agents, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud solutions, DevOps, coding, programming agency, digital solutions, شركة برمجة, بيت برمجيات, تطوير برمجيات, حلول رقمية, تطبيقات ويب وموبايل, أنظمة إدارية, أنظمة ERP, ذكاء اصطناعي, أتمتة الأعمال, ديف أورا, DevAura Tech",
      },
      { property: "og:title", content: "DevAura Tech — Software House & Digital Solutions" },
      {
        property: "og:description",
        content:
          "End-to-end software development: Web & mobile applications, custom business systems, AI solutions, APIs, and system integrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/" },
      { property: "og:image", content: "https://devaura.tech/logo-full.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura Tech — Software House & Digital Solutions" },
      {
        name: "twitter:description",
        content:
          "Modern, scalable, and reliable digital solutions: Web & mobile applications, custom business systems, and AI solutions.",
      },
      { name: "twitter:image", content: "https://devaura.tech/logo-full.png" },
    ],
  }),
  component: Home,
});

const serviceIcons = [Code, Layers, Cpu, Zap, Cloud, Palette];

function Home() {
  const { t, dir, lang } = useApp();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden px-6 pt-20 pb-28 md:pt-24 md:pb-32">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-60" />
            <div className="aurora top-[-16%] left-[10%] h-[450px] w-[450px] bg-primary/35" />
            <div
              className="aurora top-[10%] right-[10%] h-[380px] w-[380px] bg-accent/25"
              style={{ animationDelay: "-6s" }}
            />
            <div className="scanline absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            {/* Top Badge */}
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                <span className="live-dot h-2 w-2 rounded-full bg-success" />
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>{t.hero.badge}</span>
              </span>
            </Reveal>

            {/* Main Headline */}
            <Reveal delay={100}>
              <h1 className="mt-8 text-4xl leading-[1.12] font-bold text-balance sm:text-5xl md:text-6xl lg:text-[4.2rem]">
                <span>{t.hero.titleLine1}</span>
                <br />
                <span className="text-gradient">{t.hero.titleLine2}</span>
              </h1>
            </Reveal>

            {/* Description */}
            <Reveal delay={200}>
              <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
                {t.hero.description}
              </p>
            </Reveal>

            {/* CTA Buttons */}
            <Reveal delay={300}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className={buttonClass("primary", "px-7 py-3.5 text-sm")}>
                  <span>{t.hero.ctaPrimary}</span>
                  {dir === "rtl" ? (
                    <ArrowLeft className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Link>
                <Link to="/services" className={buttonClass("outline", "px-7 py-3.5 text-sm")}>
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </Reveal>

            {/* Stats Counter Bar */}
            <Reveal delay={400}>
              <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border/60 shadow-xl sm:grid-cols-3">
                {t.hero.stats.map((s) => (
                  <div key={s.label} className="bg-surface/85 px-6 py-7 backdrop-blur">
                    <div className="font-display text-3xl font-bold text-accent md:text-4xl">
                      {s.value}
                    </div>
                    <div className="mt-1.5 eyebrow text-[10px] font-medium text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Tech Marquee */}
        <div className="border-y border-border bg-surface/30 py-7">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-5 text-center text-xs font-semibold">
              {t.techMarquee.label}
            </p>
            <Marquee items={techStackList} />
          </div>
        </div>

        {/* Intro Mission Statement */}
        <Section className="py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <div className="relative">
                <span className="eyebrow mb-2 block">{t.meta.siteName}</span>
                <h2 className="text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-[2.6rem]">
                  {t.intro.title}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card-pro p-7 md:p-8 flex flex-col justify-between">
                <div className="mb-6 flex items-center justify-between border-b border-border/80 pb-5">
                  <img
                    src="/logo-full.png"
                    alt="DevAura Tech — Ideas to Code to Real Solutions"
                    className="brand-logo-full h-16 w-auto"
                  />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[11px] font-semibold text-success">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-success" />
                    {lang === "ar" ? "نحول الأفكار إلى واقع" : "Ideas → Code → Solutions"}
                  </span>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {t.intro.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-accent">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-success" />
                    {lang === "ar" ? "أمان عالي وموثوقية" : "Enterprise Security"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-warning" />
                    {lang === "ar" ? "أداء فائق وتوسع مرن" : "High Performance"}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* Who We Serve / Audiences */}
        <Section className="py-16 md:py-20">
          <SectionHeading
            eyebrow={t.audiences.eyebrow}
            title={t.audiences.title}
            subtitle={t.audiences.subtitle}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.audiences.cards.map((a, i) => (
              <Reveal key={a.title} delay={i * 110}>
                <article className="card-pro hairline-top flex h-full flex-col justify-between p-7">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${a.tagClass}`}
                    >
                      {a.tag}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-foreground">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {a.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Services & Capabilities */}
        <Section className="py-16 md:py-24">
          <SectionHeading
            eyebrow={t.servicesSection.eyebrow}
            title={t.servicesSection.title}
            subtitle={t.servicesSection.subtitle}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.servicesSection.cards.map((s, i) => {
              const IconComp = serviceIcons[i % serviceIcons.length] ?? Code;
              return (
                <Reveal key={s.title} delay={(i % 3) * 110}>
                  <article className="card-pro flex h-full flex-col justify-between p-7">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {s.body}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-border/80 pt-5 text-xs text-muted-foreground">
                      {s.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className={buttonClass("outline", "px-7 py-3")}>
              <span>{lang === "ar" ? "عرض كافة الخدمات والتفاصيل" : "View All Services & Details"}</span>
              {dir === "rtl" ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Link>
          </div>
        </Section>

        {/* Real Projects & Services Showcase */}
        <Section className="py-16 md:py-24 border-t border-border/70 bg-surface/20">
          <ProjectsShowcase />
        </Section>

        {/* Why Choose Us */}
        <Section className="py-16 md:py-20">
          <SectionHeading
            eyebrow={t.whyUs.eyebrow}
            title={t.whyUs.title}
            subtitle={t.whyUs.subtitle}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.whyUs.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 140}>
                <div className="card-pro h-full p-8">
                  <span className="font-mono text-sm font-bold text-primary">{c.number}</span>
                  <h3 className="mt-3 text-xl font-bold text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {c.body}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Development Lifecycle Process */}
        <Section className="py-16 md:py-20">
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            subtitle={t.process.subtitle}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((st, i) => (
              <Reveal key={st.step} delay={i * 100}>
                <div className="card-pro h-full p-6">
                  <span className="font-mono text-xs font-bold text-accent">
                    {st.step}.
                  </span>
                  <h3 className="mt-3 text-base font-bold text-foreground">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {st.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Client Testimonial */}
        <Section className="py-16 md:py-20">
          <SectionHeading eyebrow={t.testimonial.eyebrow} title={t.testimonial.title} />
          <Reveal delay={120}>
            <figure className="card-pro mx-auto mt-12 max-w-2xl p-8 md:p-10">
              <span className="font-display text-5xl leading-none text-primary/40">
                &ldquo;
              </span>
              <blockquote className="mt-3 text-base font-medium text-foreground leading-relaxed">
                {t.testimonial.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-5">
                <div className="text-sm font-bold text-accent">
                  {t.testimonial.author}
                </div>
                <div className="text-xs text-muted-foreground">
                  {t.testimonial.role}
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </Section>

        {/* Bottom CTA Banner */}
        <Section className="pb-24 md:pb-32">
          <Reveal>
            <div className="cta-panel card-pro relative overflow-hidden px-8 py-16 text-center">
              <div className="grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-3xl font-bold text-balance sm:text-4xl text-foreground">
                  {t.cta.title}
                </h2>
                <p className="mx-auto mt-4 text-sm text-muted-foreground leading-relaxed">
                  {t.cta.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link to="/contact" className={buttonClass("primary", "px-7 py-3.5")}>
                    {t.cta.primary}
                  </Link>
                  <Link to="/contact" className={buttonClass("outline", "px-7 py-3.5")}>
                    {t.cta.secondary}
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
