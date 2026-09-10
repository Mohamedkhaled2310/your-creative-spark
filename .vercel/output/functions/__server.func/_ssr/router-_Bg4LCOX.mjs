import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ArrowRight, S as Calendar, _ as Compass, a as Sparkles, b as Clock, c as Palette, d as Mail, f as Layers, g as Cpu, h as Facebook, p as Instagram, r as Target, s as Send, t as Zap, v as Code, w as ArrowLeft, x as CircleCheck, y as Cloud } from "../_libs/lucide-react.mjs";
import { a as SiteFooter, i as SectionHeading, l as useApp, n as Reveal, o as SiteHeader, r as Section, s as buttonClass, t as AppProvider } from "./Section-D_laYPVy.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-_Bg4LCOX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CT9jmPbY.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found / الصفحة غير موجودة"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home / الصفحة الرئيسية"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load / تعذر تحميل الصفحة"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$4 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "ديف أورا — بيت برمجيات وتطوير حلول رقمية حديثة" },
			{
				name: "description",
				content: "بيت برمجيات متخصص في بناء وتطوير الحلول الرقمية الحديثة: تطبيقات الويب والموبايل، الأنظمة الإدارية المخصصة ERP، حلول الذكاء الاصطناعي، وواجهات الربط البرمجي APIs."
			},
			{
				name: "keywords",
				content: "software house, software company, custom software development, web development, mobile app development, AI solutions, AI agents, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud solutions, DevOps, coding, programming agency, digital solutions, شركة برمجة, بيت برمجيات, تطوير برمجيات, حلول رقمية, تطبيقات ويب وموبايل, أنظمة إدارية, أنظمة ERP, ذكاء اصطناعي, أتمتة الأعمال, ديف أورا, DevAura Tech"
			},
			{
				name: "author",
				content: "DevAura Tech"
			},
			{
				name: "robots",
				content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
			},
			{
				property: "og:site_name",
				content: "DevAura Tech"
			},
			{
				property: "og:title",
				content: "DevAura Tech — Software House & Digital Solutions"
			},
			{
				property: "og:description",
				content: "End-to-end software development: Web & mobile applications, custom business systems, AI solutions, APIs, and system integrations."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: "https://devaura.pro/"
			},
			{
				property: "og:image",
				content: "https://devaura.pro/logo-full.png"
			},
			{
				property: "og:image:alt",
				content: "DevAura Tech — Ideas to Code to Real Solutions"
			},
			{
				property: "og:locale",
				content: "ar_AR"
			},
			{
				property: "og:locale:alternate",
				content: "en_US"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "DevAura Tech — Software House & Digital Solutions"
			},
			{
				name: "twitter:description",
				content: "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions."
			},
			{
				name: "twitter:image",
				content: "https://devaura.pro/logo-full.png"
			}
		],
		links: [
			{
				rel: "canonical",
				href: "https://devaura.pro/"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&family=Cairo:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "icon",
				href: "/favicon-32x32.png",
				type: "image/png",
				sizes: "32x32"
			},
			{
				rel: "icon",
				href: "/favicon-16x16.png",
				type: "image/png",
				sizes: "16x16"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "any"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ar",
		dir: "rtl",
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Organization",
					"name": "DevAura Tech",
					"alternateName": ["DevAura", "ديف أورا"],
					"url": "https://devaura.pro",
					"logo": "https://devaura.pro/logo-full.png",
					"image": "https://devaura.pro/logo-full.png",
					"description": "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions, APIs, and system integrations.",
					"sameAs": ["https://www.instagram.com/devaura_tech/", "https://www.facebook.com/profile.php?id=61594002371543"],
					"contactPoint": {
						"@type": "ContactPoint",
						"email": "contact@devaura.pro",
						"contactType": "customer service",
						"availableLanguage": ["Arabic", "English"]
					},
					"knowsAbout": [
						"Software Development",
						"Web Application Development",
						"Mobile App Development",
						"AI Solutions",
						"Custom Business Systems",
						"ERP Software",
						"Cloud Architecture",
						"API Integrations"
					]
				}) }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `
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
            ` } })
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$4.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var $$splitComponentImporter = () => import("./routes-CcxF6IWn.mjs");
var Route$3 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "ديف أورا — بيت برمجيات وتطوير حلول رقمية حديثة" },
		{
			name: "description",
			content: "بيت برمجيات متخصص في بناء وتطوير الحلول الرقمية الحديثة: تطبيقات الويب والموبايل، الأنظمة الإدارية المخصصة ERP، حلول الذكاء الاصطناعي، والربط بين الأنظمة."
		},
		{
			name: "keywords",
			content: "software house, software company, custom software development, web development, mobile app development, AI solutions, AI agents, ERP systems, CRM software, business automation, custom business systems, API integrations, cloud solutions, DevOps, coding, programming agency, digital solutions, شركة برمجة, بيت برمجيات, تطوير برمجيات, حلول رقمية, تطبيقات ويب وموبايل, أنظمة إدارية, أنظمة ERP, ذكاء اصطناعي, أتمتة الأعمال, ديف أورا, DevAura Tech"
		},
		{
			property: "og:title",
			content: "DevAura Tech — Software House & Digital Solutions"
		},
		{
			property: "og:description",
			content: "End-to-end software development: Web & mobile applications, custom business systems, AI solutions, APIs, and system integrations."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://devaura.pro/"
		},
		{
			property: "og:image",
			content: "https://devaura.pro/logo-full.png"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "DevAura Tech — Software House & Digital Solutions"
		},
		{
			name: "twitter:description",
			content: "Modern, scalable, and reliable digital solutions: Web & mobile applications, custom business systems, and AI solutions."
		},
		{
			name: "twitter:image",
			content: "https://devaura.pro/logo-full.png"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$2 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About DevAura Tech — Software House, Mission & Principles | من نحن" },
		{
			name: "description",
			content: "Learn about DevAura Tech: We transform client needs into modern, high-quality software solutions, web & mobile applications, AI solutions, and enterprise systems."
		},
		{
			name: "keywords",
			content: "about DevAura Tech, software company profile, software engineering team, digital agency, custom coding, software developers, عن ديف أورا, فريق برمجة, شركة برمجيات, تطوير حلول رقمية"
		},
		{
			property: "og:title",
			content: "About DevAura Tech — Software House & Digital Innovation"
		},
		{
			property: "og:description",
			content: "We engineer modern, scalable, and reliable software solutions that improve efficiency, automate processes, and support business growth."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://devaura.pro/about"
		},
		{
			property: "og:image",
			content: "https://devaura.pro/logo-full.png"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: About
});
function About() {
	const { t, dir, lang } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero-glow relative overflow-hidden px-6 pt-20 pb-20 md:pt-24 md:pb-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines pointer-events-none absolute inset-0 opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-3xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.aboutPage.badge })]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-foreground",
									children: t.aboutPage.heroTitle
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 150,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto my-7 flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "card-pro inline-flex items-center justify-center p-6 bg-surface/80 backdrop-blur",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/logo-full.png",
											alt: "DevAura Tech — Ideas to Code to Real Solutions",
											className: "brand-logo-full h-28 md:h-36 w-auto"
										})
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 200,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg",
									children: t.aboutPage.heroSubtitle
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					className: "py-14 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "card-pro flex h-full flex-col justify-between p-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-6 text-2xl font-bold text-foreground",
										children: t.aboutPage.missionTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 text-sm text-muted-foreground leading-relaxed",
										children: t.aboutPage.missionBody
									})
								] })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 200,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "card-pro flex h-full flex-col justify-between p-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-6 text-2xl font-bold text-foreground",
										children: t.aboutPage.visionTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 text-sm text-muted-foreground leading-relaxed",
										children: t.aboutPage.visionBody
									})
								] })
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-14 md:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						title: t.aboutPage.principlesTitle,
						subtitle: t.aboutPage.principlesSubtitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-2",
						children: t.aboutPage.principles.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 120,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-pro h-full p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold text-accent",
										children: [String(i + 1).padStart(2, "0"), "."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-3 text-lg font-bold text-foreground",
										children: p.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: p.body
									})
								]
							})
						}, p.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					className: "pb-24 md:pb-32",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cta-panel card-pro relative overflow-hidden px-8 py-14 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto max-w-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-bold sm:text-3xl text-foreground",
									children: t.cta.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-4 text-sm text-muted-foreground leading-relaxed",
									children: t.cta.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/contact",
										className: buttonClass("primary", "px-8 py-3.5"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.cta.primary }), dir === "rtl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									})
								})
							]
						})]
					}) })
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var Route$1 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact DevAura Tech — Start Your Software Project | تواصل معنا" },
		{
			name: "description",
			content: "Get in touch with DevAura Tech software house. Book a free project consultation or discuss your custom software requirements with our expert team."
		},
		{
			name: "keywords",
			content: "contact software house, hire developers, book software consultation, software project quote, custom software developers, تواصل مع شركة برمجة, طلب استشارة برمجية, طلب عرض سعر برمجيات"
		},
		{
			property: "og:title",
			content: "Contact DevAura Tech — Software House"
		},
		{
			property: "og:description",
			content: "Book a free 30-minute discovery session with our software development experts."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://devaura.pro/contact"
		},
		{
			property: "og:image",
			content: "https://devaura.pro/logo-full.png"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: Contact
});
var fieldClass = "mt-2 w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20";
function Contact() {
	const { t, lang } = useApp();
	const [sent, setSent] = (0, import_react.useState)(false);
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		company: "",
		email: "",
		service: "",
		message: ""
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		setSent(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "hero-glow relative overflow-hidden px-6 pt-20 pb-24 md:pt-24 md:pb-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines pointer-events-none absolute inset-0 opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "تواصل مع خبرائنا" : "Get In Touch" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-6 text-3xl font-bold sm:text-4xl lg:text-5xl text-foreground leading-tight",
									children: t.contactPage.heroTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm text-muted-foreground leading-relaxed",
									children: t.contactPage.heroSubtitle
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 120,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-pro mt-8 p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 text-lg font-bold text-foreground",
											children: t.contactPage.consultCardTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-muted-foreground leading-relaxed",
											children: t.contactPage.consultCardBody
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "mailto:contact@devaura.pro?subject=Free%20Consultation%20Request",
											className: buttonClass("outline", "mt-5 w-full justify-center text-xs py-2.5"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 me-2" }), t.contactPage.consultCardButton]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 200,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-pro mt-5 p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-border/70 pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: "/logo-cropped.png",
												alt: "DevAura Tech",
												className: "brand-logo-cropped h-7 w-auto"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-4 text-base font-bold text-foreground",
											children: t.contactPage.directCardTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-xs text-muted-foreground leading-relaxed",
											children: t.contactPage.directCardBody
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-col gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "mailto:contact@devaura.pro",
												className: "inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent hover:underline",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "contact@devaura.pro" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 pt-2 border-t border-border/60",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "https://www.instagram.com/devaura_tech/",
													target: "_blank",
													rel: "noopener noreferrer",
													className: "flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Instagram" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "https://www.facebook.com/profile.php?id=61594002371543",
													target: "_blank",
													rel: "noopener noreferrer",
													className: "flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Facebook" })]
												})]
											})]
										})
									]
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 150,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-pro p-8 md:p-10 shadow-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-bold text-foreground",
									children: t.contactPage.formTitle
								}), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 rounded-2xl border border-success/30 bg-success/10 p-8 text-center animate-[fade-up_0.3s_ease-out]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-success",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 text-lg font-bold text-foreground",
											children: lang === "ar" ? "تم إرسال رسالتك بنجاح!" : "Message Sent Successfully!"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted-foreground leading-relaxed",
											children: t.contactPage.formSuccess
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setSent(false);
												setFormData({
													name: "",
													company: "",
													email: "",
													service: "",
													message: ""
												});
											},
											className: buttonClass("outline", "mt-6 text-xs"),
											children: lang === "ar" ? "إرسال رسالة أخرى" : "Send Another Inquiry"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "mt-8 space-y-5",
									onSubmit: handleSubmit,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-5 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-medium text-foreground",
												children: [
													t.contactPage.formNameLabel,
													" *",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														required: true,
														value: formData.name,
														onChange: (e) => setFormData({
															...formData,
															name: e.target.value
														}),
														className: fieldClass,
														placeholder: t.contactPage.formNamePlaceholder
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-medium text-foreground",
												children: [t.contactPage.formCompanyLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: formData.company,
													onChange: (e) => setFormData({
														...formData,
														company: e.target.value
													}),
													className: fieldClass,
													placeholder: t.contactPage.formCompanyPlaceholder
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-5 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-medium text-foreground",
												children: [
													t.contactPage.formEmailLabel,
													" *",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														required: true,
														type: "email",
														value: formData.email,
														onChange: (e) => setFormData({
															...formData,
															email: e.target.value
														}),
														className: fieldClass,
														placeholder: t.contactPage.formEmailPlaceholder
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-xs font-medium text-foreground",
												children: [t.contactPage.formServiceLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													className: fieldClass,
													value: formData.service,
													onChange: (e) => setFormData({
														...formData,
														service: e.target.value
													}),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: lang === "ar" ? "اختر الخدمة المطلوبة" : "Select Service Type"
													}), t.contactPage.serviceOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: opt,
														children: opt
													}, opt))]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-medium text-foreground",
											children: [
												t.contactPage.formMessageLabel,
												" *",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													required: true,
													rows: 5,
													value: formData.message,
													onChange: (e) => setFormData({
														...formData,
														message: e.target.value
													}),
													className: fieldClass,
													placeholder: t.contactPage.formMessagePlaceholder
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											className: buttonClass("primary", "w-full justify-center py-3.5 text-sm"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4 me-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.contactPage.formSubmit })]
										})
									]
								})]
							})
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var Route = createFileRoute("/services")({
	head: () => ({ meta: [
		{ title: "Software Services — Web, Mobile, AI & Custom Systems | DevAura Tech" },
		{
			name: "description",
			content: "Explore DevAura Tech services: Web & Mobile Application Development, Custom ERP/CRM Business Systems, AI Solutions & LLM Agents, API Integrations, and Cloud Architecture."
		},
		{
			name: "keywords",
			content: "web development services, mobile app development, iOS app, Android app, Flutter development, React Native, custom ERP, CRM system, AI automation, AI agents, API integration, backend engineering, cloud architecture, خدمات برمجة, تصميم تطبيقات, تطوير مواقع, أنظمة إدارية, ذكاء اصطناعي"
		},
		{
			property: "og:title",
			content: "Software Services — DevAura Tech"
		},
		{
			property: "og:description",
			content: "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://devaura.pro/services"
		},
		{
			property: "og:image",
			content: "https://devaura.pro/logo-full.png"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: Services
});
var serviceIcons = [
	Code,
	Layers,
	Cpu,
	Zap,
	Cloud,
	Palette
];
function Services() {
	const { t, dir, lang } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero-glow relative overflow-hidden px-6 pt-20 pb-20 md:pt-24 md:pb-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines pointer-events-none absolute inset-0 opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-3xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "خدماتنا الهندسية" : "Engineering Capabilities" })]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-foreground",
									children: t.servicesPage.heroTitle
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 200,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg",
									children: t.servicesPage.heroSubtitle
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					className: "py-14 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
						children: t.servicesSection.cards.map((s, i) => {
							const IconComp = serviceIcons[i % serviceIcons.length] ?? Code;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i % 3 * 110,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "card-pro flex h-full flex-col justify-between p-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComp, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-6 text-xl font-bold text-foreground",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm text-muted-foreground leading-relaxed",
											children: s.body
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-6 space-y-2.5 border-t border-border/80 pt-5 text-xs text-muted-foreground",
										children: s.features.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p })]
										}, p))
									})]
								})
							}, s.title);
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-14 md:py-20",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
							eyebrow: t.process.eyebrow,
							title: t.process.title,
							subtitle: t.process.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
							children: t.process.steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i * 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "card-pro h-full p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-xs font-bold text-accent",
											children: [s.step, "."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 text-base font-bold text-foreground",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-muted-foreground leading-relaxed",
											children: s.body
										})
									]
								})
							}, s.title))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 200,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cta-panel card-pro mt-16 px-8 py-14 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-2xl font-bold sm:text-3xl text-foreground",
										children: t.servicesPage.ctaTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mx-auto mt-4 max-w-lg text-sm text-muted-foreground leading-relaxed",
										children: t.servicesPage.ctaSubtitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-8",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/contact",
											className: buttonClass("primary", "px-8 py-3.5"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.servicesPage.ctaButton }), dir === "rtl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
										})
									})
								]
							})
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	AboutRoute: Route$2.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$4
	}),
	ContactRoute: Route$1.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$4
	}),
	ServicesRoute: Route.update({
		id: "/services",
		path: "/services",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
