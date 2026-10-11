import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppProvider } from "../lib/app-context";
import { SEO_KEYWORDS } from "../lib/translations";
import { WhatsAppButton } from "../components/site/WhatsAppButton";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found / الصفحة غير موجودة
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home / الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load / تعذر تحميل الصفحة
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Software House | DevAura Tech - شركة برمجيات وتطوير تطبيقات وحلول رقمية",
      },
      {
        name: "description",
        content:
          "DevAura Tech - شركة برمجيات و Software House رائد متخصص في تطوير تطبيقات الويب والجوال (iOS & Android)، أنظمة ERP وCRM المتكاملة، حلول الذكاء الاصطناعي، وتكامل الأنظمة للشركات في مصر والشرق الأوسط والخليج العربي.",
      },
      {
        name: "keywords",
        content:
          "software house, software house in egypt, software company, بيت برمجيات, شركة برمجيات, افضل software house, شركات برمجة في مصر, شركة برمجة, شركة تطوير تطبيقات, custom software development, web development company, mobile app development, تطوير تطبيقات جوال, ERP systems, أنظمة ERP, CRM software, business automation, ذكاء اصطناعي, AI solutions, ديف أورا, DevAura Tech, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar,
      },
      { name: "author", content: "DevAura Tech" },
      { name: "geo.region", content: "EG-C" },
      { name: "geo.placename", content: "Cairo, Egypt" },
      { name: "geo.position", content: "30.0444;31.2357" },
      { name: "ICBM", content: "30.0444, 31.2357" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: "DevAura Tech - Software House" },
      { property: "og:title", content: "DevAura Tech | Leading Software House & Custom Digital Solutions" },
      {
        property: "og:description",
        content:
          "DevAura Tech is a full-cycle software house building high-performance web platforms, mobile applications, custom ERP/CRM systems, and AI automation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { property: "og:image:secure_url", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: "DevAura Tech - Software House & Digital Solutions" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura Tech | Leading Software House & Digital Solutions" },
      {
        name: "twitter:description",
        content:
          "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions.",
      },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:image:alt", content: "DevAura Tech - Software House & Digital Solutions" },
    ],
    links: [
      { rel: "canonical", href: "https://devaura.tech/" },
      { rel: "image_src", href: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "icon", href: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { rel: "icon", href: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { rel: "icon", href: "/favicon-144x144.png", sizes: "144x144", type: "image/png" },
      { rel: "icon", href: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", href: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preload", href: "/logo-cropped-en.png", as: "image" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Alexandria:wght@600;700;800&family=Inter:wght@500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": ["Organization", "ProfessionalService", "Corporation"],
                name: "DevAura Tech",
                alternateName: [
                  "DevAura",
                  "ديف أورا",
                  "DevAura Software House",
                  "Software House Egypt",
                  "بيت برمجيات ديف أورا",
                  "شركة ديف أورا للبرمجيات",
                  "شركة برمجيات ديف أورا",
                ],
                url: "https://devaura.tech",
                logo: { "@type": "ImageObject", url: "https://devaura.tech/logo-cropped-en.png", width: 900, height: 160 },
                image: "https://devaura.tech/og-preview.png",
                description:
                  "DevAura Tech - Leading Software House specializing in custom web applications, mobile apps (iOS & Android), custom ERP/CRM systems, and AI automation. بيت برمجيات وشركة تطوير برمجيات متكاملة.",
                slogan: "Leading Software House & Digital Solutions | بيت برمجيات وحلول رقمية رائدة",
                foundingDate: "2024",
                areaServed: [
                  { "@type": "Country", name: "Egypt" },
                  { "@type": "Country", name: "Saudi Arabia" },
                  { "@type": "Country", name: "United Arab Emirates" },
                  { "@type": "Country", name: "Kuwait" },
                  { "@type": "Country", name: "Qatar" },
                  { "@type": "Country", name: "Oman" },
                  { "@type": "Country", name: "Bahrain" },
                  { "@type": "AdministrativeArea", name: "Middle East" },
                  { "@type": "AdministrativeArea", name: "Worldwide" },
                ],
                knowsAbout: [
                  "Software House",
                  "Custom Software Development",
                  "Web Application Development",
                  "Mobile App Development",
                  "iOS & Android Development",
                  "Enterprise Resource Planning (ERP)",
                  "Customer Relationship Management (CRM)",
                  "Artificial Intelligence (AI)",
                  "Cloud Infrastructure",
                ],
                serviceType: [
                  "Software House",
                  "Custom Software Development",
                  "Web Development",
                  "Mobile App Development",
                  "AI Solutions",
                  "ERP Systems",
                  "Custom Business Software",
                ],
                sameAs: [
                  "https://www.instagram.com/devaura_tech/",
                  "https://www.facebook.com/profile.php?id=61594002371543",
                ],
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Cairo, Egypt",
                  addressLocality: "Cairo",
                  addressRegion: "Cairo Governorate",
                  addressCountry: "EG",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: 30.0444,
                  longitude: 31.2357,
                },
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+201062437507",
                  email: "info@devaura.tech",
                  contactType: "customer service",
                  availableLanguage: ["Arabic", "English"],
                  areaServed: "Worldwide",
                },
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "Software House Services",
                  itemListElement: [
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Application Development", description: "Custom web apps using React, Next.js, Node.js" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development", description: "iOS & Android apps using Flutter & React Native" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom ERP & Business Systems", description: "Tailored ERP, CRM, and business automation software" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI-Powered Solutions", description: "AI agents, LLM integration, and intelligent automation" } },
                    { "@type": "Offer", itemOffered: { "@type": "Service", name: "API & System Integration", description: "REST APIs, payment gateways, and third-party integrations" } },
                  ],
                },
                aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "50", bestRating: "5" },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "DevAura Tech - Software House",
                alternateName: ["DevAura", "ديف أورا"],
                url: "https://devaura.tech",
                description: "DevAura Tech - Leading Software House for Web, Mobile, AI, and ERP solutions",
                inLanguage: ["ar", "en"],
                potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://devaura.tech/?q={search_term_string}" }, "query-input": "required name=search_term_string" },
              },
            ]),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedLang = localStorage.getItem('devaura_lang') || (navigator.language && navigator.language.startsWith('en') ? 'en' : 'ar');
                const storedTheme = localStorage.getItem('devaura_theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                document.documentElement.setAttribute('lang', storedLang);
                document.documentElement.setAttribute('dir', storedLang === 'ar' ? 'rtl' : 'ltr');
                document.documentElement.setAttribute('data-theme', storedTheme);
                if (storedTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Outlet />
        <WhatsAppButton />
      </AppProvider>
    </QueryClientProvider>
  );
}
