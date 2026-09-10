import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ArrowRight, a as Sparkles, c as Palette, f as Layers, g as Cpu, o as ShieldCheck, t as Zap, v as Code, w as ArrowLeft, x as CircleCheck, y as Cloud } from "../_libs/lucide-react.mjs";
import { a as SiteFooter, c as techStackList, i as SectionHeading, l as useApp, n as Reveal, o as SiteHeader, r as Section, s as buttonClass } from "./Section-D_laYPVy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CcxF6IWn.js
var import_jsx_runtime = require_jsx_runtime();
function Marquee({ items }) {
	const doubled = [...items, ...items];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mask-fade-x group relative overflow-hidden py-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "marquee-track flex w-max gap-3 group-hover:[animation-play-state:paused]",
			children: doubled.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/70" }), item]
			}, `${item}-${i}`))
		})
	});
}
var serviceIcons = [
	Code,
	Layers,
	Cpu,
	Zap,
	Cloud,
	Palette
];
function Home() {
	const { t, dir, lang } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative isolate overflow-hidden px-6 pt-20 pb-28 md:pt-24 md:pb-32",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines grid-pan absolute inset-0 opacity-60" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aurora top-[-16%] left-[10%] h-[450px] w-[450px] bg-primary/35" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aurora top-[10%] right-[10%] h-[380px] w-[380px] bg-accent/25",
								style: { animationDelay: "-6s" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scanline absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-accent/10 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-4xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur shadow-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot h-2 w-2 rounded-full bg-success" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-accent" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.hero.badge })
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-8 text-4xl leading-[1.12] font-bold text-balance sm:text-5xl md:text-6xl lg:text-[4.2rem]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.hero.titleLine1 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gradient",
											children: t.hero.titleLine2
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 200,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-6 max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg",
									children: t.hero.description
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 300,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 flex flex-wrap items-center justify-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/contact",
										className: buttonClass("primary", "px-7 py-3.5 text-sm"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.hero.ctaPrimary }), dir === "rtl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/services",
										className: buttonClass("outline", "px-7 py-3.5 text-sm"),
										children: t.hero.ctaSecondary
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: 400,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border/60 shadow-xl sm:grid-cols-3",
									children: t.hero.stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-surface/85 px-6 py-7 backdrop-blur",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-3xl font-bold text-accent md:text-4xl",
											children: s.value
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1.5 eyebrow text-[10px] font-medium text-muted-foreground",
											children: s.label
										})]
									}, s.label))
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-y border-border bg-surface/30 py-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-5 text-center text-xs font-semibold",
							children: t.techMarquee.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, { items: techStackList })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					className: "py-20 md:py-28",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid items-center gap-10 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow mb-2 block",
								children: t.meta.siteName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-[2.6rem]",
								children: t.intro.title
							})]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: 120,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-pro p-7 md:p-8 flex flex-col justify-between",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-6 flex items-center justify-between border-b border-border/80 pb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/logo-full.png",
											alt: "DevAura Tech — Ideas to Code to Real Solutions",
											className: "brand-logo-full h-16 w-auto"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[11px] font-semibold text-success",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot h-1.5 w-1.5 rounded-full bg-success" }), lang === "ar" ? "نحول الأفكار إلى واقع" : "Ideas → Code → Solutions"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base text-muted-foreground leading-relaxed",
										children: t.intro.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-accent",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-success" }), lang === "ar" ? "أمان عالي وموثوقية" : "Enterprise Security"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-warning" }), lang === "ar" ? "أداء فائق وتوسع مرن" : "High Performance"]
										})]
									})
								]
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-16 md:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: t.audiences.eyebrow,
						title: t.audiences.title,
						subtitle: t.audiences.subtitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-3",
						children: t.audiences.cards.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 110,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: "card-pro hairline-top flex h-full flex-col justify-between p-7",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `inline-block rounded-full px-3 py-1 text-xs font-semibold ${a.tagClass}`,
										children: a.tag
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-5 text-lg font-bold text-foreground",
										children: a.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: a.body
									})
								] })
							})
						}, a.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-16 md:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
							eyebrow: t.servicesSection.eyebrow,
							title: t.servicesSection.title,
							subtitle: t.servicesSection.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
							children: t.servicesSection.cards.map((s, i) => {
								const IconComp = serviceIcons[i % serviceIcons.length] ?? Code;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
									delay: i % 3 * 110,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "card-pro flex h-full flex-col justify-between p-7",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComp, { className: "h-6 w-6" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-5 text-lg font-bold text-foreground",
												children: s.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-sm text-muted-foreground leading-relaxed",
												children: s.body
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-6 space-y-2 border-t border-border/80 pt-5 text-xs text-muted-foreground",
											children: s.features.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 shrink-0 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feat })]
											}, feat))
										})]
									})
								}, s.title);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/services",
								className: buttonClass("outline", "px-7 py-3"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "عرض كافة الخدمات والتفاصيل" : "View All Services & Details" }), dir === "rtl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-16 md:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: t.whyUs.eyebrow,
						title: t.whyUs.title,
						subtitle: t.whyUs.subtitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-2",
						children: t.whyUs.cards.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 140,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-pro h-full p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-sm font-bold text-primary",
										children: c.number
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-3 text-xl font-bold text-foreground",
										children: c.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: c.body
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-6 space-y-2.5 text-sm text-muted-foreground",
										children: c.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p })]
										}, p))
									})
								]
							})
						}, c.title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-16 md:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: t.process.eyebrow,
						title: t.process.title,
						subtitle: t.process.subtitle
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
						children: t.process.steps.map((st, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 100,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-pro h-full p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold text-accent",
										children: [st.step, "."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-3 text-base font-bold text-foreground",
										children: st.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-xs text-muted-foreground leading-relaxed",
										children: st.body
									})
								]
							})
						}, st.step))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					className: "py-16 md:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						eyebrow: t.testimonial.eyebrow,
						title: t.testimonial.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 120,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "card-pro mx-auto mt-12 max-w-2xl p-8 md:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-5xl leading-none text-primary/40",
									children: "“"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
									className: "mt-3 text-base font-medium text-foreground leading-relaxed",
									children: t.testimonial.quote
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
									className: "mt-8 border-t border-border pt-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-bold text-accent",
										children: t.testimonial.author
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground",
										children: t.testimonial.role
									})]
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					className: "pb-24 md:pb-32",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cta-panel card-pro relative overflow-hidden px-8 py-16 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-lines grid-pan pointer-events-none absolute inset-0 opacity-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto max-w-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-3xl font-bold text-balance sm:text-4xl text-foreground",
									children: t.cta.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-4 text-sm text-muted-foreground leading-relaxed",
									children: t.cta.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-wrap items-center justify-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: buttonClass("primary", "px-7 py-3.5"),
										children: t.cta.primary
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: buttonClass("outline", "px-7 py-3.5"),
										children: t.cta.secondary
									})]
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
//#endregion
export { Home as component };
