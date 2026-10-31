import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { buttonClass } from "@/components/site/Button";
import { ProjectsShowcase } from "@/components/site/ProjectsShowcase";
import { FreeConsultationSection } from "@/components/site/FreeConsultationSection";
import { FaqSection } from "@/components/site/FaqSection";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { EngineeringGuaranteesSection } from "@/components/site/EngineeringGuaranteesSection";
import { ConsultationModal } from "@/components/site/ConsultationModal";
import { ClientTrustMarquee } from "@/components/site/ClientTrustMarquee";
import { ProjectCostEstimator } from "@/components/site/ProjectCostEstimator";
import { MobileBottomBar } from "@/components/site/MobileBottomBar";
import { BeforeAfterSection } from "@/components/site/BeforeAfterSection";
import { ComparisonMatrix } from "@/components/site/ComparisonMatrix";
import { RegionalComplianceBanner } from "@/components/site/RegionalComplianceBanner";
import { CountUp } from "@/components/site/CountUp";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { BorderBeam } from "@/components/site/BorderBeam";
import { Magnetic } from "@/components/site/Magnetic";
import { useApp } from "@/lib/app-context";
import { techStackList, getLogoPath, SEO_KEYWORDS } from "@/lib/translations";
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
  Calendar,
  Shield,
  TrendingUp,
  PenTool,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "DevAura (ديف أورا) | شركة برمجيات وتطوير تطبيقات وأنظمة ERP - DevAura Tech",
      },
      {
        name: "description",
        content:
          "DevAura Tech (ديف أورا) - شركة برمجيات و Software House رائد متخصص في تطوير تطبيقات الويب والجوال (iOS & Android)، أنظمة ERP وCRM المتكاملة، حلول الذكاء الاصطناعي، وتكامل الأنظمة للشركات في مصر والشرق الأوسط والخليج العربي.",
      },
      {
        name: "keywords",
        content:
          "devaura, devaura tech, ديف أورا, ديف اورا, software house, software house in egypt, software house egypt, software company, best software house, custom software development company, web development, mobile app development, شركة برمجة, شركة برمجيات, بيت برمجيات, افضل شركة برمجيات, شركات برمجة في مصر, تطوير تطبيقات, انظمة ERP, ذكاء اصطناعي, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar,
      },
      { name: "geo.region", content: "EG-C" },
      { name: "geo.placename", content: "Cairo, Egypt" },
      { name: "geo.position", content: "30.0444;31.2357" },
      { name: "ICBM", content: "30.0444, 31.2357" },
      { property: "og:site_name", content: "DevAura" },
      { property: "og:title", content: "DevAura (ديف أورا) | بيت البرمجيات وتطوير الأنظمة والتطبيقات" },
      {
        property: "og:description",
        content:
          "DevAura Tech (ديف أورا) - بيت برمجيات رائد يبني تطبيقات الويب والموبايل والأنظمة الإدارية ERP وحلول الذكاء الاصطناعي مع ملكية كاملة للكود.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura | Leading Software House & Digital Solutions" },
      {
        name: "twitter:description",
        content:
          "DevAura Tech - Modern, scalable, and reliable digital solutions: Web & mobile applications, custom business systems, and AI solutions.",
      },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
    ],
  }),
  component: Home,
});

const serviceIcons = [Code, Layers, Cpu, Zap, Cloud, Palette, TrendingUp, PenTool, FileText];
const processStepIcons = [ShieldCheck, Layers, Zap, Cloud];

import { getHeroImage } from "@/lib/dynamic-images";

function Home() {
  const { t, dir, lang, theme } = useApp();
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  return (
    <div className="min-h-screen pb-14 md:pb-0">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden px-4 pt-8 pb-14 sm:px-6 md:pt-12 md:pb-20">
          {/* Ambient Glows & Grid */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-40" />
            <div className="aurora top-[-20%] left-[15%] h-[550px] w-[550px] bg-primary/30 blur-3xl" />
            <div
              className="aurora top-[15%] right-[10%] h-[480px] w-[480px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-5s" }}
            />
            <div className="scanline absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/10 via-accent/5 to-transparent" />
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
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/90 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10 max-w-full text-center whitespace-nowrap">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                      </span>
                      <Sparkles className="h-3.5 w-3.5 text-accent shrink-0" />
                      <span>{t.hero.badge}</span>
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className="mt-6 text-3xl font-extrabold text-balance sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.18] tracking-tight">
                    <span className="text-foreground">{t.hero.titleLine1}</span>
                    <br />
                    <span className="bg-gradient-to-r from-primary via-accent to-sky-400 bg-clip-text text-transparent drop-shadow-sm text-shimmer-subtle">
                      {t.hero.titleLine2}
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={200}>
                  <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base text-muted-foreground leading-relaxed md:text-lg">
                    {t.hero.description}
                  </p>
                </Reveal>

                <Reveal delay={300}>
                  <div
                    className={`mt-8 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 ${
                      dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                    }`}
                  >
                    <Magnetic>
                      <button
                        type="button"
                        onClick={() => setIsConsultModalOpen(true)}
                        className={buttonClass(
                          "primary",
                          "px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-transform duration-200"
                        )}
                      >
                        <Sparkles className="h-4 w-4 me-2 animate-pulse" />
                        <span>{t.hero.ctaPrimary}</span>
                        {dir === "rtl" ? (
                          <ArrowLeft className="h-4 w-4 ms-2" />
                        ) : (
                          <ArrowRight className="h-4 w-4 ms-2" />
                        )}
                      </button>
                    </Magnetic>
                    <Link
                      to="/services"
                      className={buttonClass(
                        "outline",
                        "px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold hover:border-primary/50"
                      )}
                    >
                      {t.hero.ctaSecondary}
                    </Link>
                    <a
                      href={`https://wa.me/201062437507?text=${encodeURIComponent(
                        lang === "ar"
                          ? "مرحباً ديف أورا تيك 👋\nأود الحصول على بروفايل الشركة (Company Profile PDF) للاطلاع على سابقة الأعمال والخدمات."
                          : "Hello DevAura Tech 👋\nI would like to receive the official Company Profile PDF to review your portfolio and services."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-surface/80 px-5 sm:px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all shadow-sm"
                    >
                      <FileText className="h-4 w-4 text-accent" />
                      <span>{lang === "ar" ? "بروفايل الشركة PDF" : "Company Profile PDF"}</span>
                    </a>
                  </div>
                </Reveal>

                {/* Trust guarantee micro-pills */}
                <Reveal delay={350}>
                  <div
                    className={`mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium text-muted-foreground ${
                      dir === "rtl" ? "lg:justify-start" : "lg:justify-start"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="text-success">✓</span>
                      <span>{lang === "ar" ? "استشارة فنية مجانية" : "Free Discovery Call"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="text-success">✓</span>
                      <span>{lang === "ar" ? "اتفاقية NDA لحماية فكرتك" : "Signed NDA Guarantee"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="text-success">✓</span>
                      <span>{lang === "ar" ? "ملكية 100% للكود" : "100% Code Ownership"}</span>
                    </span>
                  </div>
                </Reveal>
              </div>

              {/* Dynamic Image Column with IDE/Browser Chrome */}
              <div className="lg:col-span-6">
                <Reveal delay={250}>
                  <div className="relative group rounded-3xl border border-border/80 bg-surface/90 p-2 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-primary/40">
                    <BorderBeam duration={14} />
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary/30 via-accent/20 to-sky-500/30 opacity-40 blur-2xl group-hover:opacity-70 transition duration-700 pointer-events-none" />

                    {/* Window Controls Bar */}
                    <div className="relative flex items-center justify-between border-b border-border/70 bg-surface-2/90 px-3 sm:px-4 py-2 sm:py-2.5 rounded-t-2xl gap-2">
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80" />
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="rounded-md border border-border/60 bg-surface/70 px-2 sm:px-3 py-0.5 text-[9px] sm:text-[10px] font-mono text-muted-foreground flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>devaura.tech / live-production</span>
                      </div>
                      <div className="hidden sm:block text-[10px] font-mono text-accent font-semibold truncate shrink-0">
                        DevAura Workspace
                      </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-b-2xl bg-surface-2">
                      <img
                        key={`hero-${lang}-${theme}`}
                        src={getHeroImage(lang, theme)}
                        alt={
                          lang === "ar"
                            ? "فريق عمل ديف أورا تيك لتطوير البرمجيات والكود"
                            : "DevAura Tech Software Engineering Team & Live Code"
                        }
                        loading="eager"
                        className="h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Floating Overlay Badge */}
                    <div className="absolute -bottom-4 -right-2 sm:bottom-4 sm:right-4 rounded-xl border border-border/80 bg-surface/95 p-3.5 shadow-2xl backdrop-blur-xl hidden sm:flex items-center gap-3 animate-float">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                        <Shield className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">
                          {lang === "ar" ? "كود نظيف 100%" : "Clean & Scalable Code"}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {lang === "ar" ? "مع توثيق ومعايير أمان" : "Documented & Security Checked"}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Stats Counter Bar with CountUp and Spotlight */}
            <Reveal delay={400}>
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border/60 shadow-2xl sm:grid-cols-3">
                {t.hero.stats.map((s, idx) => (
                  <SpotlightCard
                    key={s.label}
                    spotlightColor="rgba(56, 189, 248, 0.16)"
                    className="rounded-none border-0 bg-surface/90 px-6 py-6 backdrop-blur-xl text-center group hover:bg-surface transition-colors"
                  >
                    <div className="font-display text-3xl font-extrabold text-accent md:text-4xl group-hover:scale-105 transition-transform duration-200">
                      <CountUp value={s.value} />
                    </div>
                    <div className="mt-1 eyebrow text-[11px] font-semibold text-muted-foreground">
                      {s.label}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Tech Marquee */}
        <div className="border-y border-border bg-surface/30 py-5">
          <div className="mx-auto max-w-6xl px-6">
            <p className="eyebrow mb-5 text-center text-xs font-semibold">{t.techMarquee.label}</p>
            <Marquee items={techStackList} />
          </div>
        </div>

        {/* Client Trust Marquee */}
        <ClientTrustMarquee />

        {/* Intro Mission Statement */}
        <Section className="py-10 md:py-14">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <div className={`relative text-center ${dir === "rtl" ? "md:text-right" : "md:text-left"}`}>
                <span className="eyebrow mb-2 block">{t.meta.siteName}</span>
                <h2 className="text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-[2.6rem]">
                  {t.intro.title}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card-pro p-7 md:p-8 flex flex-col justify-between">
                <div className="mb-6 flex items-center justify-between border-b border-border/80 pb-5">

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
        <Section className="py-10 md:py-14">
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
                    <h3 className="mt-5 text-lg font-bold text-foreground">{a.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Services & Capabilities */}
        <Section className="py-10 md:py-14">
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
                  <SpotlightCard
                    spotlightColor="rgba(56, 189, 248, 0.12)"
                    className="card-pro flex h-full flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-foreground">{s.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-border/80 pt-5 text-xs text-muted-foreground">
                      {s.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className={buttonClass("outline", "px-7 py-3")}>
              <span>
                {lang === "ar" ? "عرض كافة الخدمات والتفاصيل" : "View All Services & Details"}
              </span>
              {dir === "rtl" ? (
                <ArrowLeft className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </Link>
          </div>
        </Section>

        {/* Real Projects & Services Showcase */}
        <Section className="py-10 md:py-14 border-t border-border/70 bg-surface/20">
          <ProjectsShowcase onConsultClick={() => setIsConsultModalOpen(true)} />
          <div className="mt-12">
            <RegionalComplianceBanner />
          </div>
        </Section>

        {/* Free 24-Hour Consultation & NDA Guarantee Section */}
        <Section className="py-10 md:py-14">
          <FreeConsultationSection onOpenModal={() => setIsConsultModalOpen(true)} />
        </Section>

        {/* Interactive Scope & Timeline Estimator */}
        <Section className="py-10 md:py-14 border-t border-border/60 bg-surface/15">
          <ProjectCostEstimator onOpenConsultModal={() => setIsConsultModalOpen(true)} />
        </Section>

        {/* Before vs After Digital Transformation Section */}
        <Section className="py-12 md:py-16 border-t border-border/60 bg-surface/20">
          <BeforeAfterSection onOpenConsultModal={() => setIsConsultModalOpen(true)} />
        </Section>

        {/* The Decisive Comparison Matrix: DevAura vs Freelancers vs Traditional Agencies */}
        <Section className="py-12 md:py-16 border-t border-border/60 bg-surface/25">
          <ComparisonMatrix />
        </Section>

        {/* Why Choose Us */}
        <Section className="py-10 md:py-14">
          <SectionHeading
            eyebrow={t.whyUs.eyebrow}
            title={t.whyUs.title}
            subtitle={t.whyUs.subtitle}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.whyUs.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 140}>
                <SpotlightCard
                  spotlightColor="rgba(56, 189, 248, 0.12)"
                  className="card-pro h-full p-8"
                >
                  <span className="font-mono text-sm font-bold text-primary">{c.number}</span>
                  <h3 className="mt-3 text-xl font-bold text-foreground">{c.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Engineering Standards & Commitments */}
        <Section className="py-10 md:py-14 border-t border-border/60 bg-surface/30">
          <EngineeringGuaranteesSection />
        </Section>
        <Section className="py-10 md:py-14">
          <SectionHeading
            eyebrow={t.process.eyebrow}
            title={t.process.title}
            subtitle={t.process.subtitle}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((st, i) => {
              const StepIcon = processStepIcons[i % processStepIcons.length] ?? ShieldCheck;
              return (
                <Reveal key={st.step} delay={i * 100}>
                  <div className="card-pro h-full p-6 flex flex-col justify-between group hover:border-primary/40 transition-all duration-200">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                          {st.step}
                        </span>
                        <StepIcon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-foreground group-hover:text-primary transition-colors">{st.title}</h3>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{st.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Section>

        {/* 4-Client Testimonial Showcase */}
        <Section className="py-10 md:py-14">
          <TestimonialsSection />
        </Section>

        {/* FAQ Section */}
        <Section className="py-10 md:py-14 border-t border-border/60">
          <FaqSection />
        </Section>

        {/* Bottom CTA Banner */}
        <Section className="pb-12 md:pb-16">
          <Reveal>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-gradient-to-b from-surface/95 via-surface/90 to-surface-2/95 p-8 sm:p-14 lg:p-16 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] backdrop-blur-2xl group">
              <BorderBeam duration={16} />
              <div className="absolute -top-24 -end-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/15 transition-all duration-500" />
              <div className="grid-lines grid-pan pointer-events-none absolute inset-0 opacity-30" />
              <div className="relative mx-auto max-w-2xl z-10">
                <h2 className="text-2xl sm:text-4xl text-balance font-bold text-foreground tracking-tight leading-tight">
                  {t.cta.title}
                </h2>
                <p className="mx-auto mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.cta.subtitle}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => setIsConsultModalOpen(true)}
                      className={buttonClass("primary", "px-7 py-3.5 text-sm")}
                    >
                      <Sparkles className="h-4 w-4 me-2 text-accent" />
                      <span>{t.cta.primary}</span>
                    </button>
                  </Magnetic>
                  <Link to="/contact" className={buttonClass("outline", "px-7 py-3.5 text-sm")}>
                    {t.cta.secondary}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />

      {/* Consultation & NDA Modal */}
      <ConsultationModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
      />

      {/* Sticky Quick Action Mobile Bottom Bar */}
      <MobileBottomBar onOpenConsultModal={() => setIsConsultModalOpen(true)} />
    </div>
  );
}
