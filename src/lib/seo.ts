// Central SEO helpers: one place for canonical URLs, Open Graph / Twitter cards,
// and per-page JSON-LD so every route is indexed as its own page.

import { initialLiveProductionProjects, initialPortfolioProjects } from "./site-content";
import type { Language } from "./translations";
import { localizePath } from "./i18n-path";

export const SITE_URL = "https://devaura.tech";
export const SITE_NAME = "DevAura Tech";

/** Social share image (white background, 1200x630). Bump `v` whenever the file changes. */
export const OG_IMAGE = `${SITE_URL}/og-image.png?v=white-2`;
export const OG_IMAGE_ALT = "DevAura Tech (ديڤ أورا تك) - Software House: Web, Mobile, AI & ERP";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

export type PagePath = "/" | "/services" | "/portfolio" | "/about" | "/contact";
export const PAGE_PATHS: PagePath[] = ["/", "/services", "/portfolio", "/about", "/contact"];

const OG_LOCALE: Record<Language, string> = { ar: "ar_AR", en: "en_US" };

/** hreflang alternates for a page (Arabic is the default / x-default). */
export function alternateLinks(path: string) {
  return [
    { rel: "alternate", hrefLang: "ar", href: absoluteUrl(localizePath(path, "ar")) },
    { rel: "alternate", hrefLang: "en", href: absoluteUrl(localizePath(path, "en")) },
    { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(localizePath(path, "ar")) },
  ];
}

const PAGE_NAMES: Record<string, { ar: string; en: string }> = {
  "/": { ar: "الرئيسية", en: "Home" },
  "/services": { ar: "خدماتنا", en: "Services" },
  "/portfolio": { ar: "سابقة الأعمال", en: "Portfolio" },
  "/about": { ar: "من نحن", en: "About" },
  "/contact": { ar: "تواصل معنا", en: "Contact" },
};

type JsonLd = Record<string, unknown>;

interface PageSeo {
  /** Language-neutral page path, e.g. "/services" (the /en prefix is added from `lang`). */
  path: string;
  lang: Language;
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Main image of the page (absolute or site-relative). Defaults to the brand share image. */
  image?: string;
  imageAlt?: string;
  /** Extra JSON-LD nodes specific to the page. */
  jsonLd?: JsonLd[];
}

export function pageHead({
  path,
  lang,
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  image,
  imageAlt,
  jsonLd = [],
}: PageSeo) {
  const url = absoluteUrl(localizePath(path, lang));
  const img = image ? absoluteUrl(image) : OG_IMAGE;
  const alt = imageAlt ?? OG_IMAGE_ALT;
  const isBrandImage = img === OG_IMAGE;

  const crumbs: JsonLd[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "DevAura Tech",
      item: absoluteUrl(localizePath("/", lang)),
    },
  ];
  if (path !== "/") {
    crumbs.push({
      "@type": "ListItem",
      position: 2,
      name: PAGE_NAMES[path]?.[lang] ?? title,
      item: url,
    });
  }

  const graph: JsonLd[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: img, caption: alt },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs },
    ...jsonLd,
  ];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      { property: "og:title", content: ogTitle ?? title },
      { property: "og:description", content: ogDescription ?? description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: OG_LOCALE[lang] },
      { property: "og:locale:alternate", content: OG_LOCALE[lang === "ar" ? "en" : "ar"] },
      { property: "og:image", content: img },
      { property: "og:image:secure_url", content: img },
      ...(isBrandImage
        ? [
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:type", content: "image/png" },
          ]
        : []),
      { property: "og:image:alt", content: alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle ?? title },
      { name: "twitter:description", content: ogDescription ?? description },
      { name: "twitter:image", content: img },
      { name: "twitter:image:alt", content: alt },
    ],
    links: [{ rel: "canonical", href: url }, ...alternateLinks(path)],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Project galleries → ItemList of CreativeWork with ImageObject, so each
// project screenshot is indexed by Google Images with a real title & caption.
// ---------------------------------------------------------------------------

export function liveProjectsItemList(lang: Language = "ar"): JsonLd {
  const other: Language = lang === "ar" ? "en" : "ar";
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(localizePath("/portfolio", lang))}#projects`,
    name:
      lang === "ar"
        ? "سابقة أعمال DevAura Tech - مشاريع حية"
        : "DevAura Tech Portfolio - Live Projects",
    numberOfItems: initialLiveProductionProjects.length,
    itemListElement: initialLiveProductionProjects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title[lang],
        alternateName: p.title[other],
        description: p.description[lang],
        inLanguage: lang,
        url: p.url,
        keywords: p.tags.join(", "),
        locationCreated: p.market[lang],
        creator: { "@id": `${SITE_URL}/#organization` },
        image: {
          "@type": "ImageObject",
          contentUrl: absoluteUrl(p.image),
          url: absoluteUrl(p.image),
          name: p.title[lang],
          caption: `${p.title[lang]} - ${p.title[other]}`,
          creditText: "DevAura Tech",
          creator: { "@id": `${SITE_URL}/#organization` },
          copyrightNotice: "DevAura Tech",
        },
      },
    })),
  };
}

export function showcaseItemList(path: string, lang: Language = "ar"): JsonLd {
  const other: Language = lang === "ar" ? "en" : "ar";
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(localizePath(path, lang))}#showcase`,
    name: "DevAura Tech - Software Solutions Showcase",
    numberOfItems: initialPortfolioProjects.length,
    itemListElement: initialPortfolioProjects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title[lang],
        alternateName: p.title[other],
        description: p.description[lang],
        inLanguage: lang,
        keywords: p.tags.join(", "),
        creator: { "@id": `${SITE_URL}/#organization` },
        image: {
          "@type": "ImageObject",
          contentUrl: absoluteUrl(p.image),
          url: absoluteUrl(p.image),
          name: p.title[lang],
          caption: `${p.title[lang]} - ${p.title[other]}`,
          creditText: "DevAura Tech",
          creator: { "@id": `${SITE_URL}/#organization` },
          copyrightNotice: "DevAura Tech",
        },
      },
    })),
  };
}
