import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { ConsultationModal } from "@/components/site/ConsultationModal";
import { useApp } from "@/lib/app-context";
import { SEO_KEYWORDS } from "@/lib/translations";
import {
  initialLiveProductionProjects,
  type LiveDeploymentItem,
} from "@/lib/site-content";
import {
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  Code,
  ArrowRight,
  ArrowLeft,
  Search,
  Filter,
  Globe,
  Database,
  Lock,
  Zap,
  Building2,
  Activity,
  MessageSquare,
  Eye,
  X,
  TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      {
        title:
          "Portfolio & Live Client Case Studies - DevAura Tech | سابقة أعمالنا ومشاريعنا الحية",
      },
      {
        name: "description",
        content:
          "Explore DevAura Tech's live software portfolio: Custom ERPs, web & mobile applications, AI solutions, security tools, and verified live client platforms across Egypt, UAE, and KSA.",
      },
      {
        name: "keywords",
        content:
          "software portfolio, custom ERP systems, live client projects, software case studies, web development showcase, AI solutions portfolio, سابقة أعمال برمجة, مشاريع برمجية حية, أنظمة ERP مخصصة, تطبيقات ويب وموبايل, ديف أورا تيك, " +
          SEO_KEYWORDS.ar +
          ", " +
          SEO_KEYWORDS.en,
      },
      { property: "og:title", content: "DevAura Tech - Live Portfolio & Software Case Studies" },
      {
        property: "og:description",
        content:
          "Discover our production-ready ERPs, corporate web portals, AI platforms, and direct live client deployments.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/portfolio" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "DevAura Tech - Software House & Digital Solutions" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura Tech - Live Portfolio & Software Case Studies" },
      {
        name: "twitter:description",
        content:
          "Discover our production-ready ERPs, corporate web portals, AI platforms, and direct live client deployments.",
      },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
    ],
  }),
  component: PortfolioPage,
});

export function PortfolioPage() {
  const { lang, dir } = useApp();
  const [activeCategory, setActiveCategory] = useState<"all" | "erp" | "portal" | "ai" | "commerce">("all");
  const [activeMarket, setActiveMarket] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<LiveDeploymentItem | null>(null);
  const [selectedRoiProject, setSelectedRoiProject] = useState<LiveDeploymentItem | null>(null);

  const categories: Array<{ id: "all" | "erp" | "portal" | "ai" | "commerce"; label: { en: string; ar: string } }> = [
    { id: "all", label: { en: "All Projects", ar: "كافة المشاريع" } },
    { id: "erp", label: { en: "Custom ERPs & Systems", ar: "أنظمة أعمال و ERP" } },
    { id: "portal", label: { en: "Corporate Portals & Web", ar: "بوابات ومواقع شركات" } },
    { id: "ai", label: { en: "AI, Security & Tools", ar: "ذكاء اصطناعي وأمان وأدوات" } },
    { id: "commerce", label: { en: "Commerce & Catalogs", ar: "تجارة ومعارض رقمية" } },
  ];

  const markets = [
    { id: "all", label: { en: "All Markets", ar: "كافة الأسواق" }, flag: "🌐" },
    { id: "sa", label: { en: "Saudi Arabia", ar: "السعودية" }, flag: "🇸🇦" },
    { id: "eg", label: { en: "Egypt", ar: "مصر" }, flag: "🇪🇬" },
    { id: "kw", label: { en: "Kuwait", ar: "الكويت" }, flag: "🇰🇼" },
    { id: "ae", label: { en: "UAE", ar: "الإمارات" }, flag: "🇦🇪" },
  ];

  const filteredLiveProjects = useMemo(() => {
    return initialLiveProductionProjects.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesMarket =
        activeMarket === "all" ||
        (activeMarket === "sa" && (item.market.ar.includes("السعودية") || item.market.en.includes("Saudi"))) ||
        (activeMarket === "eg" && (item.market.ar.includes("مصر") || item.market.en.includes("Egypt"))) ||
        (activeMarket === "kw" && (item.market.ar.includes("الكويت") || item.market.en.includes("Kuwait"))) ||
        (activeMarket === "ae" && (item.market.ar.includes("الإمارات") || item.market.en.includes("Emirates")));

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory && matchesMarket;

      const titleMatch =
        item.title.ar.toLowerCase().includes(query) ||
        item.title.en.toLowerCase().includes(query);
      const descMatch =
        item.description.ar.toLowerCase().includes(query) ||
        item.description.en.toLowerCase().includes(query);
      const tagMatch = item.tags.some((t) => t.toLowerCase().includes(query));
      const urlMatch = item.displayUrl.toLowerCase().includes(query);

      return matchesCategory && matchesMarket && (titleMatch || descMatch || tagMatch || urlMatch);
    });
  }, [activeCategory, activeMarket, searchQuery]);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden px-4 pt-6 pb-14 sm:px-6 md:pt-10 md:pb-16 border-b border-border/40">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-35" />
            <div className="aurora top-[-20%] left-[25%] h-[550px] w-[550px] bg-primary/25 blur-3xl" />
            <div
              className="aurora top-[25%] right-[10%] h-[450px] w-[450px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-3s" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-6xl text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-surface/90 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-xl shadow-lg shadow-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>
                  {lang === "ar"
                    ? "سابقة أعمال مثبتة ومشاريع حية في السوق"
                    : "Verified Track Record & Live Production Platforms"}
                </span>
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl lg:text-[3.2rem] text-foreground leading-[1.18] tracking-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                  {lang === "ar"
                    ? "أنظمة برمجية وحلول حقيقية قمنا بتنفيذها بنجاح"
                    : "Real-World Software Systems We Built & Deployed"}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mx-auto mt-5 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                {lang === "ar"
                  ? "نستعرض هنا نماذج من أنظمة الـ ERP المخصصة، منصات الويب السحابية، أدوات الذكاء الاصطناعي، ومشاريع عملائنا الحية في مصر والخليج العربي. كود مخصص 100%، أداء عالي، ودعم تشغيلي متكامل."
                  : "A showcase of custom enterprise ERPs, cloud web portals, AI systems, and live deployed client platforms across Egypt, UAE, and KSA. 100% custom codebase, maximum reliability, and full technical ownership."}
              </p>
            </Reveal>

            {/* Quick Metrics & Badges */}
            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Building2 className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "+100 نظام ومنصة مسلمة" : "100+ Systems Delivered"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "عملاء في مصر والسعودية والإمارات" : "Clients in Egypt, KSA & UAE"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "100% ملكية الكود المصادر" : "100% Code Ownership"}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-3.5 py-2 text-xs font-medium text-foreground backdrop-blur shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                    <Zap className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === "ar" ? "جاهزية وسرعة استجابة 99.9%" : "99.9% Uptime & Speed"}</span>
                </div>
              </div>
            </Reveal>

            {/* Quick Action Buttons */}
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setConsultModalOpen(true)}
                  className={buttonClass("primary", "px-6 py-3 text-xs sm:text-sm font-bold shadow-xl shadow-primary/20")}
                >
                  <Sparkles className="h-4 w-4 me-2" />
                  <span>{lang === "ar" ? "احجز استشارة لمشروعك مجاناً" : "Book Free Project Consultation"}</span>
                </button>

                <a
                  href="https://wa.me/201062437507?text=مرحباً%20ديف%20أورا،%20اطلعت%20على%20سابقة%20أعمالكم%20وأرغب%20في%20مناقشة%20مشروع%20برمجي"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-xs sm:text-sm font-bold text-emerald-400 transition-all duration-200 hover:bg-emerald-500/20 hover:scale-[1.02]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{lang === "ar" ? "تحدث مع مهندسينا على واتساب" : "Chat on WhatsApp Direct"}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS GRID SECTION WITH VISUAL SCREENSHOTS */}
        <section className="relative isolate overflow-hidden bg-surface-2/30 py-14 sm:py-20 border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Filter Pills and Search Bar */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${isActive
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-[1.02]"
                            : "border border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                          }`}
                      >
                        {cat.label[lang]}
                      </button>
                    );
                  })}
                </div>

                {/* Search Box */}
                <div className="relative w-full md:w-72">
                  <Search className="absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === "ar" ? "ابحث باسم المشروع أو التقنية..." : "Search project or tech..."}
                    className="w-full rounded-full border border-border bg-surface ps-10 pe-4 py-2 text-xs text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Country / Market Filter Pills */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2 border-t border-border/40">
                <span className="text-[11px] font-bold text-muted-foreground me-1 flex items-center gap-1">
                  <Globe className="h-3 w-3 text-accent" />
                  <span>{lang === "ar" ? "السوق المستهدف:" : "Target Market:"}</span>
                </span>
                {markets.map((m) => {
                  const isActive = activeMarket === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMarket(m.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-accent/20 border border-accent/40 text-accent shadow-sm"
                          : "border border-border/70 bg-surface/70 text-muted-foreground hover:text-foreground hover:border-border"
                      }`}
                    >
                      <span>{m.flag}</span>
                      <span>{m.label[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Projects Grid with Screenshots */}
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLiveProjects.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 80}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1.5">
                    {/* Top Ambient Glow */}
                    <div
                      className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${item.gradient} blur-3xl opacity-50 transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div>
                      {/* 1. Device Mockup Frame Header */}
                      <div className="relative border-b border-border/70 bg-surface-2/80 px-4 py-2.5 backdrop-blur flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 inline-block" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80 inline-block" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-background/80 px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground max-w-[170px] truncate">
                          <span className="text-emerald-400">https://</span>
                          <span className="truncate">{item.displayUrl}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedImage(item)}
                          title={lang === "ar" ? "تكبير الصورة" : "Zoom preview"}
                          className="flex h-6 w-6 items-center justify-center rounded-md border border-border/70 bg-surface text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                        >
                          <Eye className="h-3 w-3" />
                        </button>
                      </div>

                      {/* 2. Visual Project Screenshot Image */}
                      <div
                        className="relative aspect-[16/9] w-full overflow-hidden bg-surface-2 cursor-pointer border-b border-border/60"
                        onClick={() => setSelectedImage(item)}
                      >
                        <img
                          src={item.image}
                          alt={item.title[lang]}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        {/* Zoom Overlay on Hover */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur shadow-xl">
                            <Eye className="h-3.5 w-3.5 text-accent" />
                            <span>{lang === "ar" ? "اضغط للتكبير" : "Click to view full"}</span>
                          </span>
                        </div>
                      </div>

                      {/* 3. Card Content Details */}
                      <div className="p-6">
                        {/* Status & Market Row */}
                        <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                            </span>
                            <span>{lang === "ar" ? "نظام حي مباشر" : "Live Production"}</span>
                          </div>

                          <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-surface-2/80 px-2 py-0.5 text-[11px] font-medium text-foreground">
                            <span>{item.market.flag}</span>
                            <span>{item.market[lang]}</span>
                          </span>
                        </div>

                        {/* Category Badge */}
                        <div className="mt-3.5">
                          <span className="inline-block rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[10px] font-bold text-accent">
                            {item.categoryLabel[lang]}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="mt-2 text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                          {item.title[lang]}
                        </h3>

                        {/* Client Subtitle */}
                        <p className="mt-1 text-xs font-semibold text-muted-foreground">
                          {item.clientType[lang]}
                        </p>

                        {/* Description */}
                        <p className="mt-3 text-xs text-muted-foreground/90 leading-relaxed">
                          {item.description[lang]}
                        </p>

                        {/* NEW: Dedicated Business Benefits & ROI Block */}
                        {item.benefits && item.benefits[lang]?.length > 0 && (
                          <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-surface-2/70 to-emerald-950/10 p-3.5 shadow-sm">
                            <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-2">
                              <div className="flex items-center gap-1.5 text-emerald-400">
                                <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                                <span className="text-[11px] font-bold uppercase tracking-wider">
                                  {lang === "ar" ? "الفوائد والأثر التشغيلي" : "Verified Impact & Benefits"}
                                </span>
                              </div>

                              {item.impactMetric && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-300">
                                  <span>{item.impactMetric.value[lang]}</span>
                                </span>
                              )}
                            </div>

                            {item.impactMetric && (
                              <div className="mt-2 text-[10px] font-semibold text-emerald-400/90 flex items-center gap-1">
                                <Zap className="h-2.5 w-2.5 shrink-0" />
                                <span>{item.impactMetric.label[lang]}</span>
                              </div>
                            )}

                            <div className="mt-2.5 space-y-1.5">
                              {item.benefits[lang].map((b, i) => (
                                <div key={i} className="flex items-start gap-1.5 text-[11px] text-foreground/90 leading-snug">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                  <span>{b}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Key Features */}
                        <div className="mt-4 space-y-1.5 border-t border-border/50 pt-3">
                          <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                            {lang === "ar" ? "المميزات الفنية والتقنية:" : "Technical Capabilities:"}
                          </div>
                          {item.features[lang].map((f, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-foreground/80">
                              <span className="h-1.5 w-1.5 rounded-full bg-primary/60 shrink-0" />
                              <span className="truncate">{f}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech Badges */}
                        <div className="mt-4 flex flex-wrap gap-1">
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-border/70 bg-surface-2 px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="p-6 pt-0 border-t border-border/60 mt-3 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRoiProject(item)}
                          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/25 hover:border-emerald-500/50 transition-all duration-200"
                        >
                          <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                          <span>{lang === "ar" ? "دراسة الفوائد" : "ROI Dossier"}</span>
                        </button>

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 rounded-xl bg-primary/10 border border-primary/30 px-3 py-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 shadow-sm"
                        >
                          <span>{lang === "ar" ? "فتح النظام" : "Live System"}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>

                      <a
                        href={`https://wa.me/201062437507?text=${encodeURIComponent(
                          lang === "ar"
                            ? `مرحباً ديف أورا، اطلعت على مشروعكم الحي (${item.title.ar}) والفوائد المذكورة فيه، وأرغب في طلب نظام مشابه لشركتي يحقق نفس النتائج.`
                            : `Hello DevAura, I reviewed your live project (${item.title.en}) and the business benefits delivered, and I would like to request a similar solution for my company.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 text-[11px] font-semibold text-muted-foreground hover:text-accent transition-colors py-1"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>{lang === "ar" ? "طلب نظام مماثل مع نفس الفوائد" : "Request Similar Solution"}</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {filteredLiveProjects.length === 0 && (
              <div className="mt-12 rounded-2xl border border-dashed border-border p-12 text-center">
                <Search className="mx-auto h-8 w-8 text-muted-foreground/60" />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {lang === "ar" ? "لم يتم العثور على مشاريع تطابق بحثك" : "No projects match your search"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 text-xs text-primary underline"
                >
                  {lang === "ar" ? "إعادة ضبط الفلاتر" : "Reset Filters"}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: ENGINEERING STANDARDS & CLIENT GUARANTEES */}
        <Section className="py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "ضمانات هندسية لا نساوم عليها" : "Engineering Guarantees"}</span>
                </span>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl lg:text-4xl text-foreground leading-tight">
                  {lang === "ar"
                    ? "لماذا تثق بنا الشركات لتنفيذ أنظمتها الحساسة؟"
                    : "Why Growing Enterprises Trust Our Software Architecture"}
                </h2>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {lang === "ar"
                    ? "لا نستخدم القوالب الجاهزة أو الحلول الهشة. نبني برمجيات نظيفة وموثقة تستمر لسنوات، مع تسليم كامل لكل ملفات الكود وقواعد البيانات بدون أي ارتباط قسري."
                    : "We build custom, modular code designed for multi-year operations. Full source code ownership, zero vendor lock-in, and strict enterprise confidentiality."}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary shrink-0">
                      <Lock className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">
                        {lang === "ar" ? "توقيع اتفاقية سرية NDA رسمية" : "Official Non-Disclosure Agreement"}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar"
                          ? "بيانات شركتك وفكرتك محمية قانونياً قبل بدء أي مناقشة تقنية."
                          : "Your intellectual property is legally secured before any technical discovery."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-border/80 bg-surface p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent shrink-0">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">
                        {lang === "ar" ? "ملكية 100% للكود وقواعد البيانات" : "100% Code & Database Ownership"}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lang === "ar"
                          ? "تسليم مستودع Git كامل، التوثيق البرمجي، وبيانات الاستضافة بالكامل لك."
                          : "Full Git repository, technical documentation, and credentials handed over."}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              <Reveal delay={100}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">01.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "هيكل برمجي معياري (Modular)" : "Modular Architecture"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "النظام قابل للتوسع وإضافة مزايا جديدة في أي وقت بدون الحاجة لإعادة بنائه من الصفر."
                        : "Designed to scale horizontally. Add modules and workflows cleanly as your business grows."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-primary">
                    React · Node · Python · Cloud
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">02.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "حماية وتشفير عالي الأمان" : "Enterprise Security"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "صلاحيات مستخدمين دقيقة (RBAC)، تشفير كلمات المرور، وحماية واجهات الـ APIs من الثغرات."
                        : "Role-based access controls, token encryption, sanitized inputs, and secure cloud policies."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-emerald-400">
                    OWASP Audited · Encrypted
                  </div>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">03.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "دعم فني وضمان مجاني" : "Post-Launch Warranty"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "فترة دعم فني مجانية وضمان كامل لإصلاح أي ملاحظات بعد إطلاق النظام وتشغيله المباشر."
                        : "Included post-launch SLA covering stability, bug fixes, and operational guidance."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-accent">
                    30–90 Days Free Warranty
                  </div>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="card-pro p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-accent">04.</span>
                    <h3 className="mt-2 text-base font-bold text-foreground">
                      {lang === "ar" ? "تواصل هندسي مباشر بدون وسطاء" : "Direct Lead Engineer Contact"}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {lang === "ar"
                        ? "تتحدث وتنسق مباشرة مع المهندس المسؤول عن كود نظامك، لسرعة اتخاذ القرارات وحل التحديات."
                        : "Work directly with engineering leads who know your codebase line-by-line."}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-semibold text-amber-400">
                    Zero Account Manager Delay
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Section>

        {/* SECTION 4: HIGH-CONVERSION CTA PANEL */}
        <Section className="pb-16 sm:pb-20">
          <Reveal>
            <div className="cta-panel card-pro relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center">
              <div className="grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "جاهز لتحويل فكرتك لنظام برمجي حقيقي؟" : "Ready to Build Your Custom Software?"}</span>
                </span>

                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl lg:text-4xl text-foreground">
                  {lang === "ar"
                    ? "احصل على استشارة تقنية مجانية وخطة عمل لنظامك"
                    : "Get a Free Technical Consultation & Delivery Roadmap"}
                </h2>

                <p className="mx-auto mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {lang === "ar"
                    ? "احجز جلسة نقاش 30 دقيقة مع فريقنا الهندسي. سنراجع متطلباتك، نقترح البنية المثالية، ونزودك بعرض فني ومالي واضح بدون أي التزام."
                    : "Schedule a 30-minute discovery session with our engineering team. We'll analyze your requirements, propose the optimal stack, and provide a clear timeline."}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link to="/contact" className={buttonClass("primary", "px-8 py-3.5 text-xs sm:text-sm font-bold")}>
                    <span>{lang === "ar" ? "طلب عرض سعر واستشارة" : "Request Quote & Consultation"}</span>
                    {dir === "rtl" ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </Link>

                  <a
                    href="https://wa.me/201062437507?text=مرحباً%20ديف%20أورا،%20أريد%20استشارة%20بخصوص%20تطوير%20نظام%20جديد"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-xs sm:text-sm font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{lang === "ar" ? "محادثة فورية على واتساب" : "Instant WhatsApp Chat"}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />

      {/* Lightbox Modal for Full-Size Screenshot View */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out]"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl w-full overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            dir={dir}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 end-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur hover:bg-background transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[75vh] w-full flex items-center justify-center overflow-hidden rounded-2xl bg-background/60">
              <img
                src={selectedImage.image}
                alt={selectedImage.title[lang]}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            <div className="p-4 border-t border-border bg-surface/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-foreground">
                  {selectedImage.title[lang]}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {selectedImage.clientType[lang]} · {selectedImage.market.flag} {selectedImage.market[lang]}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedImage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90"
                >
                  <span>{lang === "ar" ? "زيارة النظام المباشر" : "Visit Live Platform"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive ROI & Business Benefits Dossier Modal */}
      {selectedRoiProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-md animate-[fade-up_0.2s_ease-out] overflow-y-auto"
          onClick={() => setSelectedRoiProject(null)}
        >
          <div
            className="relative my-8 max-h-[92vh] max-w-3xl w-full overflow-y-auto rounded-3xl border border-border bg-surface p-5 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            dir={dir}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedRoiProject(null)}
              className="absolute top-4 end-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-foreground hover:bg-surface-3 transition-colors border border-border"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? "دراسة الفوائد والأثر التشغيلي" : "Verified ROI & Impact Dossier"}</span>
              </span>
              <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-foreground">
                {selectedRoiProject.market.flag} {selectedRoiProject.market[lang]}
              </span>
            </div>

            <h3 className="mt-3 text-xl sm:text-2xl font-bold text-foreground">
              {selectedRoiProject.title[lang]}
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-muted-foreground">
              {selectedRoiProject.clientType[lang]} · {selectedRoiProject.displayUrl}
            </p>

            {/* Impact Metric Banner */}
            {selectedRoiProject.impactMetric && (
              <div className="mt-5 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/20 via-emerald-500/10 to-transparent p-4 sm:p-5 flex items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {lang === "ar" ? "مؤشر النتيجة الرئيسي (Key Impact Metric)" : "Primary Business Metric"}
                  </span>
                  <div className="mt-1 text-sm sm:text-base font-semibold text-foreground">
                    {selectedRoiProject.impactMetric.label[lang]}
                  </div>
                </div>
                <div className="text-end shrink-0">
                  <div className="text-2xl sm:text-4xl font-extrabold font-mono text-emerald-400 drop-shadow-sm">
                    {selectedRoiProject.impactMetric.value[lang]}
                  </div>
                </div>
              </div>
            )}

            {/* Benefits List */}
            {selectedRoiProject.benefits && selectedRoiProject.benefits[lang]?.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-bold text-foreground uppercase tracking-wide flex items-center gap-2 border-b border-border/70 pb-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>{lang === "ar" ? "الفوائد والقيمة المضافة التي حققها النظام للعميل:" : "Business Benefits & Value Delivered:"}</span>
                </h4>
                <div className="mt-3 space-y-2.5">
                  {selectedRoiProject.benefits[lang].map((benefit, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface-2/60 p-3 sm:p-3.5 text-xs sm:text-sm text-foreground/90 leading-relaxed shadow-sm"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs mt-0.5">
                        ✓
                      </span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Capabilities */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wide flex items-center gap-2 border-b border-border/70 pb-2">
                <Zap className="h-4 w-4 text-accent" />
                <span>{lang === "ar" ? "المواصفات الهندسية والتقنية للنظام:" : "System Capabilities & Architecture:"}</span>
              </h4>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {selectedRoiProject.features[lang].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg bg-surface-2/40 px-3 py-2 text-xs text-foreground/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedRoiProject.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border/70 bg-surface-2 px-2.5 py-1 text-[11px] font-mono text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions inside ROI Modal */}
            <div className="mt-8 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={selectedRoiProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
              >
                <span>{lang === "ar" ? "فتح المنصة الحية مباشرة" : "Open Live Platform"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={`https://wa.me/201062437507?text=${encodeURIComponent(
                  lang === "ar"
                    ? `مرحباً ديف أورا، اطلعت على دراسة فوائد مشروع (${selectedRoiProject.title.ar}) والنتائج المحققة، وأرغب في مناقشة نظام مماثل لشركتي.`
                    : `Hello DevAura, I reviewed the ROI dossier for (${selectedRoiProject.title.en}) and would like to discuss building a similar system for my company.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? "طلب نظام مماثل مع نفس الفوائد" : "Request System With Similar ROI"}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Free Consultation Modal */}
      <ConsultationModal
        isOpen={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  );
}
