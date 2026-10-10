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
        title: "شركة برمجيات | Software House - DevAura Tech | تطوير تطبيقات ويب وموبايل",
      },
      {
        name: "description",
        content:
          "DevAura Tech - شركة برمجيات متخصصة في تطوير تطبيقات الويب والجوال، أنظمة ERP وCRM، حلول الذكاء الاصطناعي، وتكامل الأنظمة. Software house delivering modern, scalable digital solutions for businesses in Egypt, Saudi Arabia & the Arab world.",
      },
      {
        name: "keywords",
        content:
          "شركة برمجيات, بيت برمجيات, software house, software company, شركة برمجة, شركات برمجة, افضل شركة برمجيات, شركة تطوير تطبيقات, تطوير برمجيات مخصصة, برمجة مواقع, تصميم مواقع, تطوير تطبيقات موبايل, custom software development, web development, mobile app development, تطبيقات ويب, تطبيقات جوال, AI solutions, ذكاء اصطناعي, ERP systems, انظمة ERP, CRM software, business automation, اتمتة اعمال, API integrations, cloud solutions, DevOps, programming agency, digital solutions, Egypt software company, Saudi Arabia software house, مصر, السعودية, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar +
          ", برمجة, مطور برمجيات, مبرمج",
      },
      { name: "author", content: "DevAura Tech" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: "DevAura Tech" },
      { property: "og:title", content: "DevAura Tech - شركة برمجيات | Software House & Digital Solutions" },
      {
        property: "og:description",
        content:
          "End-to-end software development: Web & mobile applications, custom business systems, AI solutions, APIs, and system integrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/" },
      { property: "og:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { property: "og:image:secure_url", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: "DevAura Tech - Custom Software House & Digital Solutions" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura Tech - Software House & Digital Solutions" },
      {
        name: "twitter:description",
        content:
          "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions.",
      },
      { name: "twitter:image", content: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { name: "twitter:image:alt", content: "DevAura Tech - Custom Software House & Digital Solutions" },
    ],
    links: [
      { rel: "canonical", href: "https://devaura.tech/" },
      { rel: "image_src", href: "https://devaura.tech/og-preview.png?v=biglogo-v3" },
      { rel: "icon", href: "/favicon.png?v=circle-v2", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.png?v=circle-v2", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=circle-v2" },
      { rel: "icon", href: "/favicon-32x32.png?v=circle-v2", sizes: "32x32", type: "image/png" },
      { rel: "icon", href: "/favicon-16x16.png?v=circle-v2", sizes: "16x16", type: "image/png" },
      { rel: "icon", href: "/favicon.ico?v=circle-v2", sizes: "any" },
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
                "@type": ["Organization", "ProfessionalService", "SoftwareApplication"],
                name: "DevAura Tech",
                alternateName: ["DevAura", "ديف أورا", "بيت برمجيات ديف أورا", "شركة ديف أورا للبرمجيات"],
                url: "https://devaura.tech",
                logo: { "@type": "ImageObject", url: "https://devaura.tech/logo-cropped-en.png", width: 900, height: 160 },
                image: "https://devaura.tech/logo-cropped-en.png",
                description: "DevAura Tech - شركة برمجيات متخصصة في تطوير تطبيقات الويب والجوال، أنظمة ERP وCRM، حلول الذكاء الاصطناعي. Software house delivering modern, scalable digital solutions: web & mobile apps, AI & ERP systems.",
                slogan: "Software House & Digital Solutions | شركة برمجيات وحلول رقمية",
                foundingDate: "2024",
                areaServed: ["EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "LY", "MA", "TN", "Worldwide"],
                serviceType: ["Software Development", "Web Development", "Mobile App Development", "AI Solutions", "ERP Systems", "Custom Business Software"],
                sameAs: [
                  "https://www.instagram.com/devaura_tech/",
                  "https://www.facebook.com/profile.php?id=61594002371543",
                ],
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
                  name: "Software Development Services",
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
                url: "https://devaura.tech",
                description: "شركة برمجيات متخصصة - Software house specializing in web, mobile, AI & ERP solutions",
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
