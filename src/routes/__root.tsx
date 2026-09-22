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
        title: "DevAura Tech - Software House & Digital Solutions | بيت برمجيات وتطوير حلول رقمية",
      },
      {
        name: "description",
        content:
          "DevAura Tech is a specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems (ERP/CRM), AI solutions, APIs, and system integrations for businesses worldwide.",
      },
      {
        name: "keywords",
        content:
          "software house, software company, custom software development, web development, mobile app development, AI solutions, AI agents, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud solutions, DevOps, coding, programming agency, digital solutions, " +
          SEO_KEYWORDS.en +
          ", " +
          SEO_KEYWORDS.ar +
          ", تيك توك, تسويق تيك توك, مؤثر تيك توك, TikTok, TikTok marketing, TikTok content, TikTok video, برمجة, مطور برمجيات",
      },
      { name: "author", content: "DevAura Tech" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: "DevAura Tech" },
      { property: "og:title", content: "DevAura Tech - Software House & Digital Solutions" },
      {
        property: "og:description",
        content:
          "End-to-end software development: Web & mobile applications, custom business systems, AI solutions, APIs, and system integrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://devaura.tech/" },
      { property: "og:image", content: "https://devaura.tech/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:alt", content: "DevAura Tech — Custom Software House & Digital Solutions" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:locale:alternate", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DevAura Tech — Software House & Digital Solutions" },
      {
        name: "twitter:description",
        content:
          "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions.",
      },
      { name: "twitter:image", content: "https://devaura.tech/og-image.png" },
      { name: "twitter:image:alt", content: "DevAura Tech — Custom Software House & Digital Solutions" },
    ],
    links: [
      { rel: "canonical", href: "https://devaura.tech/" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "icon", href: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { rel: "icon", href: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Alexandria:wght@600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@500;600;700&family=Inter:wght@500;600;700;800;900&family=Space+Grotesk:wght@600;700&display=swap",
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
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DevAura Tech",
              alternateName: ["DevAura", "ديف أورا"],
              url: "https://devaura.tech",
              logo: "https://devaura.tech/og-image.png",
              image: "https://devaura.tech/og-image.png",
              description:
                "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions, APIs, and system integrations.",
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
              },
              knowsAbout: [
                "Software Development",
                "Web Application Development",
                "Mobile App Development",
                "AI Solutions",
                "Custom Business Systems",
                "ERP Software",
                "Cloud Architecture",
                "API Integrations",
              ],
            }),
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
