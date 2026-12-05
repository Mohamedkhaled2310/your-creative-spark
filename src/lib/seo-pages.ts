// Per-page SEO copy for both languages. Arabic lives at /path, English at /en/path;
// routeHead() wires titles, canonical + hreflang alternates and page JSON-LD.
import { SEO_KEYWORDS, type Language } from "./translations";
import { pageHead, showcaseItemList, liveProjectsItemList, type PagePath } from "./seo";

type PageCopy = { title: string; description: string; ogTitle: string; keywords: string };

const COPY: Record<PagePath, Record<Language, PageCopy>> = {
  "/": {
    ar: {
      title: "ديڤ أورا تك DevAura | شركة برمجيات وتطوير تطبيقات وأنظمة ERP",
      description:
        "DevAura Tech (ديڤ أورا) شركة برمجيات تطوّر مواقع وتطبيقات الويب والجوال، أنظمة ERP وCRM، وحلول الذكاء الاصطناعي للشركات في مصر والسعودية والخليج مع ملكية كاملة للكود.",
      ogTitle: "DevAura Tech (ديڤ أورا) | شركة برمجيات وحلول رقمية متكاملة",
      keywords:
        "devaura, devaura tech, ديڤ أورا, ديڤ اورا, ديف أورا, ديف اورا, software house, software house in egypt, software house egypt, software company, best software house, custom software development company, web development, mobile app development, شركة برمجة, شركة برمجيات, بيت برمجيات, افضل شركة برمجيات, شركات برمجة في مصر, تطوير تطبيقات, انظمة ERP, ذكاء اصطناعي, " +
        SEO_KEYWORDS.ar,
    },
    en: {
      title: "DevAura Tech | Software House for Web, Mobile, AI & ERP Development",
      description:
        "DevAura Tech is a software house building custom web and mobile apps, ERP and CRM systems, and AI solutions for businesses in Egypt, Saudi Arabia and the Gulf — with 100% code ownership.",
      ogTitle: "DevAura Tech | Custom Software Built for Real Business Problems",
      keywords:
        "devaura, devaura tech, software house, software company, software house egypt, software company saudi arabia, custom software development, web development company, mobile app development, ERP development, CRM systems, AI solutions, business automation" +
        ", " +
        SEO_KEYWORDS.en,
    },
  },
  "/services": {
    ar: {
      title: "خدماتنا: تطوير المواقع والتطبيقات وأنظمة ERP والذكاء الاصطناعي | DevAura Tech",
      description:
        "خدمات DevAura Tech البرمجية: تطوير مواقع وتطبيقات ويب وجوال (iOS وAndroid)، أنظمة ERP وCRM مخصصة، حلول ووكلاء ذكاء اصطناعي، ربط APIs وبنية سحابية للشركات.",
      ogTitle: "خدمات DevAura Tech | Web, Mobile, AI & Custom ERP",
      keywords:
        "software house services, software company services, custom software, web development services, mobile app development, iOS app, Android app, Flutter development, React Native, custom ERP, CRM system, AI automation, AI agents, API integration, backend engineering, cloud architecture, خدمات برمجة, تصميم تطبيقات, تطوير مواقع, أنظمة إدارية, ذكاء اصطناعي, " +
        SEO_KEYWORDS.ar,
    },
    en: {
      title: "Software Development Services: Web, Mobile, AI & Custom ERP | DevAura Tech",
      description:
        "DevAura Tech services: web and mobile app development (iOS & Android), custom ERP and CRM systems, AI agents and automation, API & payment integrations, and cloud architecture.",
      ogTitle: "DevAura Tech Services | Web, Mobile, AI & Custom ERP",
      keywords:
        "software development services, web development services, mobile app development, iOS app development, Android app development, Flutter, React Native, custom ERP, CRM development, AI automation, AI agents, API integration, cloud architecture" +
        ", " +
        SEO_KEYWORDS.en,
    },
  },
  "/portfolio": {
    ar: {
      title: "سابقة أعمال ديڤ أورا تك | مشاريع ومواقع حية في السعودية ومصر والكويت",
      description:
        "تصفح سابقة أعمال DevAura Tech: أنظمة ERP، مواقع مؤسسية، منصات تعليمية، تطبيقات وحلول ذكاء اصطناعي، ومشاريع حية لعملاء في السعودية ومصر والكويت.",
      ogTitle: "سابقة أعمال DevAura Tech | Live Portfolio & Case Studies",
      keywords:
        "software portfolio, custom ERP systems, live client projects, software case studies, web development showcase, AI solutions portfolio, سابقة أعمال برمجة, مشاريع برمجية حية, أنظمة ERP مخصصة, تطبيقات ويب وموبايل, ديڤ أورا تك, ديف أورا تك, " +
        SEO_KEYWORDS.ar,
    },
    en: {
      title: "DevAura Tech Portfolio | Live Projects in Saudi Arabia, Egypt & Kuwait",
      description:
        "Explore the DevAura Tech portfolio: ERP systems, corporate websites, education platforms, apps and AI solutions — live projects delivered for clients in Saudi Arabia, Egypt and Kuwait.",
      ogTitle: "DevAura Tech Portfolio | Live Projects & Case Studies",
      keywords:
        "software portfolio, software case studies, live client projects, custom ERP systems, web development portfolio, AI solutions portfolio, saudi arabia web development, devaura tech projects" +
        ", " +
        SEO_KEYWORDS.en,
    },
  },
  "/about": {
    ar: {
      title: "من نحن | ديڤ أورا تك DevAura - فريق تطوير برمجيات محترف",
      description:
        "تعرّف على DevAura Tech (ديڤ أورا): فريق هندسي يحوّل احتياجات الشركات إلى برمجيات حديثة وموثوقة؛ مواقع وتطبيقات وأنظمة إدارية وحلول ذكاء اصطناعي بجودة عالمية.",
      ogTitle: "من نحن | DevAura Tech - Software House & Digital Innovation",
      keywords:
        "about DevAura Tech, software company profile, software engineering team, digital agency, custom coding, software developers, عن ديڤ أورا, ديڤ أورا, فريق برمجة, شركة برمجيات, تطوير حلول رقمية, " +
        SEO_KEYWORDS.ar,
    },
    en: {
      title: "About DevAura Tech | Professional Software Engineering Team",
      description:
        "Meet DevAura Tech: an engineering team that turns business needs into modern, reliable software — websites, apps, business systems and AI solutions built to world-class standards.",
      ogTitle: "About DevAura Tech | Software House & Digital Innovation",
      keywords:
        "about devaura tech, software company profile, software engineering team, custom software developers, software house egypt, software house saudi arabia" +
        ", " +
        SEO_KEYWORDS.en,
    },
  },
  "/contact": {
    ar: {
      title: "تواصل معنا | اطلب استشارة برمجية مجانية - DevAura Tech",
      description:
        "تواصل مع DevAura Tech (ديڤ أورا) عبر الواتساب أو النموذج، واحجز جلسة استشارة مجانية لمناقشة مشروعك البرمجي واستلام عرض سعر واضح خلال 24 ساعة.",
      ogTitle: "تواصل مع DevAura Tech | استشارة برمجية مجانية",
      keywords:
        "contact software house, hire developers, book software consultation, software project quote, custom software developers, تواصل مع شركة برمو, طلب استشارة برمجية, طلب عرض سعر برمجيات, " +
        SEO_KEYWORDS.ar,
    },
    en: {
      title: "Contact DevAura Tech | Book a Free Software Consultation",
      description:
        "Contact DevAura Tech via WhatsApp or our form and book a free consultation to discuss your software project — receive a clear quote within 24 hours.",
      ogTitle: "Contact DevAura Tech | Free Software Consultation",
      keywords:
        "contact software house, hire software developers, software consultation, software project quote, custom software development company" +
        ", " +
        SEO_KEYWORDS.en,
    },
  },
};

export function routeHead(path: PagePath, lang: Language) {
  const c = COPY[path][lang];
  const jsonLd =
    path === "/" || path === "/services"
      ? [showcaseItemList(path, lang)]
      : path === "/portfolio"
        ? [liveProjectsItemList(lang)]
        : [];
  return pageHead({ path, lang, ...c, jsonLd });
}
