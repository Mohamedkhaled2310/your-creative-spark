import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, ogImagePath, type PagePath } from "@/lib/seo";
import { initialLiveProductionProjects, initialPortfolioProjects } from "@/lib/site-content";
import { HERO_IMAGES, ABOUT_IMAGES, SERVICES_IMAGES } from "@/lib/dynamic-images";
import { translations } from "@/lib/translations";
import { localizePath } from "@/lib/i18n-path";

// Generated from the same data the pages render, so new projects and their
// screenshots are submitted to Google automatically (pages + Google Images).

const LAST_MOD = new Date().toISOString().slice(0, 10);

const themed = (set: typeof HERO_IMAGES) => [
  ...new Set(Object.values(set).flatMap((v) => [v.light, v.dark])),
];

const showcase = initialPortfolioProjects.map((p) => p.image);
const live = initialLiveProductionProjects.map((p) => p.image);
const avatars = [
  ...translations.ar.testimonialsSection.items,
  ...translations.en.testimonialsSection.items,
]
  .map((i) => i.avatar)
  .filter(Boolean);

// Per-page share cards (both languages), see pageOgImage() in lib/seo.ts.
const og = (path: PagePath) => [ogImagePath(path, "ar"), ogImagePath(path, "en")];

const PAGES: { path: string; changefreq: string; priority: string; images: string[] }[] = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    images: [
      "/logo.png",
      "/og-image.png",
      ...og("/"),
      ...themed(HERO_IMAGES),
      ...showcase,
      ...avatars,
    ],
  },
  {
    path: "/portfolio",
    changefreq: "weekly",
    priority: "0.9",
    images: [...og("/portfolio"), ...live],
  },
  {
    path: "/services",
    changefreq: "monthly",
    priority: "0.9",
    images: [...og("/services"), ...themed(SERVICES_IMAGES), ...showcase],
  },
  { path: "/pricing", changefreq: "weekly", priority: "0.9", images: og("/pricing") },
  {
    path: "/about",
    changefreq: "monthly",
    priority: "0.8",
    images: [...og("/about"), ...themed(ABOUT_IMAGES)],
  },
  { path: "/contact", changefreq: "monthly", priority: "0.8", images: og("/contact") },
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Every page is listed in both languages (Arabic /path, English /en/path). Each entry
// carries hreflang alternates so Google pairs the translations, plus all page images.
function buildSitemap() {
  const urls = PAGES.flatMap(({ path, changefreq, priority, images }) => {
    const alternates = (
      [
        ["ar", localizePath(path, "ar")],
        ["en", localizePath(path, "en")],
        ["x-default", localizePath(path, "ar")],
      ] as const
    )
      .map(
        ([hl, href]) =>
          `    <xhtml:link rel="alternate" hreflang="${hl}" href="${esc(absoluteUrl(href))}"/>`,
      )
      .join("\n");
    const imgs = [...new Set(images)]
      .map(
        (src) =>
          `    <image:image><image:loc>${esc(absoluteUrl(encodeURI(src)))}</image:loc></image:image>`,
      )
      .join("\n");

    return (["ar", "en"] as const).map(
      (lang) => `  <url>
    <loc>${esc(absoluteUrl(localizePath(path, lang)))}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates}${imgs ? "\n" + imgs : ""}
  </url>`,
    );
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
          },
        }),
    },
  },
});
