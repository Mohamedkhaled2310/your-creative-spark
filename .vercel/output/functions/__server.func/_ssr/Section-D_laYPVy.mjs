import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { C as ArrowRight, h as Facebook, i as Sun, l as Moon, m as Globe, n as X, p as Instagram, u as Menu, w as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Section-D_laYPVy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var translations = {
	en: {
		meta: {
			siteName: "Devaura",
			companySuffix: "Software House & Digital Solutions",
			homeTitle: "Devaura — Modern, Scalable & Reliable Digital Solutions",
			homeDescription: "Specialized software house building modern, scalable, and reliable digital solutions: web & mobile apps, custom business systems, AI solutions, and system integrations.",
			aboutTitle: "About Devaura — Software House & Digital Innovation",
			aboutDescription: "Learn about Devaura: We transform business needs into practical, high-quality software solutions that improve efficiency and drive growth.",
			servicesTitle: "Services — Web, Mobile, AI & Custom Systems | Devaura",
			servicesDescription: "End-to-end software development: Web & Mobile Apps, Custom ERP & CRM, AI-powered solutions, APIs and System Integrations.",
			contactTitle: "Contact Devaura — Start Your Project",
			contactDescription: "Get in touch with Devaura. Book a free project consultation or discuss your software requirements with our expert team."
		},
		ticker: "Building Next-Gen Software · Web & Mobile · AI · Custom Business Systems",
		nav: {
			home: "Home",
			about: "About Us",
			services: "Services",
			contact: "Contact Us",
			cta: "Book Consultation",
			langSwitch: "العربية",
			themeToggle: "Toggle theme"
		},
		hero: {
			badge: "Software House & Modern Digital Solutions",
			titleLine1: "Modern, Scalable &",
			titleLine2: "Reliable Digital Solutions",
			description: "We are a software house specialized in building modern, scalable, and reliable digital solutions for businesses of all sizes. From idea to deployment, we deliver secure, high-quality products that accelerate your growth.",
			ctaPrimary: "Start Your Project",
			ctaSecondary: "Explore Services ↓",
			stats: [
				{
					value: "50+",
					label: "Projects Delivered"
				},
				{
					value: "99.9%",
					label: "System Reliability"
				},
				{
					value: "100%",
					label: "Client Satisfaction"
				}
			]
		},
		techMarquee: { label: "Technologies & Frameworks We Master" },
		intro: {
			title: "Transforming your business vision into high-impact software.",
			description: "Our team focuses on understanding each client's unique business needs and transforming them into practical, high-quality software solutions. We build software that improves efficiency, automates complex workflows, and supports sustainable business growth."
		},
		audiences: {
			eyebrow: "Who We Work With",
			title: "Built for Businesses at Any Scale",
			subtitle: "Whether you're starting fresh or scaling an enterprise, we engineer solutions tailored to your stage.",
			cards: [
				{
					tag: "Startups & MVPs",
					tagClass: "bg-primary/15 text-accent",
					title: "From Idea to Launch",
					body: "Fast-track your product launch with scalable MVPs, modern architecture, and rapid prototyping ready for user adoption."
				},
				{
					tag: "Growing Businesses",
					tagClass: "bg-success/15 text-success",
					title: "Scale Without Bottlenecks",
					body: "Upgrade your legacy systems, automate internal workflows, and handle exponential growth without operational friction."
				},
				{
					tag: "Enterprises & Organizations",
					tagClass: "bg-warning/15 text-warning",
					title: "Custom Systems & Integration",
					body: "End-to-end custom business software, ERP/CRM solutions, secure API integrations, and robust cloud infrastructure."
				}
			]
		},
		servicesSection: {
			eyebrow: "Our Core Capabilities",
			title: "End-to-End Software Services",
			subtitle: "Full-cycle digital engineering designed to elevate your business operations.",
			cards: [
				{
					title: "Web & Mobile Applications",
					body: "High-performance web apps, responsive platforms, and native/cross-platform iOS & Android mobile applications crafted with modern UI/UX.",
					features: [
						"Next.js & React Web Apps",
						"iOS & Android (Flutter/React Native)",
						"High performance & SEO ready"
					]
				},
				{
					title: "Custom Business Systems & ERP",
					body: "Tailor-made software to manage your operations, including ERP, CRM, inventory management, and automated business workflows.",
					features: [
						"Custom workflow automation",
						"Role-based dashboards & analytics",
						"Scalable database architecture"
					]
				},
				{
					title: "AI-Powered Solutions",
					body: "Intelligent automation, custom AI agent integrations, LLM models, and predictive data solutions that give your business a competitive edge.",
					features: [
						"AI workflow automation",
						"Smart chatbots & virtual assistants",
						"Data analytics & insights"
					]
				},
				{
					title: "APIs & System Integrations",
					body: "Seamless connectivity between your existing tools, payment gateways, ERPs, and third-party software with robust, secure APIs.",
					features: [
						"REST & GraphQL API design",
						"Payment & SMS gateways",
						"Legacy system modernization"
					]
				},
				{
					title: "Cloud Architecture & DevOps",
					body: "Secure, reliable, and auto-scaling cloud infrastructure on AWS, GCP, or Azure with CI/CD automation and 24/7 monitoring.",
					features: [
						"Cloud migration & security",
						"Docker & Kubernetes setup",
						"Continuous delivery pipelines"
					]
				},
				{
					title: "UI/UX & Product Design",
					body: "Intuitive, aesthetic, and user-centered interface designs that drive engagement, boost user retention, and ensure effortless usability.",
					features: [
						"User research & wireframing",
						"Interactive design systems",
						"Conversion-focused interfaces"
					]
				}
			]
		},
		whyUs: {
			eyebrow: "Why Choose Us",
			title: "From Idea to Deployment, Done Right",
			subtitle: "We combine engineering rigor with deep business understanding.",
			cards: [{
				number: "01.",
				title: "Business-Centric Approach",
				body: "We don't just write code; we deeply analyze your business model to build solutions that generate measurable ROI and streamline operations.",
				points: [
					"In-depth discovery & scoping",
					"Process automation & efficiency",
					"Transparent project roadmaps"
				]
			}, {
				number: "02.",
				title: "Modern Tech & Uncompromising Quality",
				body: "We use state-of-the-art tech stacks, rigorous automated testing, and security best practices so your software is fast, safe, and future-proof.",
				points: [
					"Modern, maintainable codebases",
					"Enterprise-grade security",
					"High scalability & low latency"
				]
			}]
		},
		process: {
			eyebrow: "How We Deliver",
			title: "Our Development Lifecycle",
			subtitle: "A proven, transparent process from initial concept to live release.",
			steps: [
				{
					step: "01",
					title: "Discovery & Strategy",
					body: "We explore your goals, user requirements, and system scope to define the optimal roadmap."
				},
				{
					step: "02",
					title: "Design & Prototyping",
					body: "We craft clickable prototypes and architectural blueprints for validation before coding."
				},
				{
					step: "03",
					title: "Agile Development",
					body: "Iterative sprints with regular demos, clean code practices, and continuous integration."
				},
				{
					step: "04",
					title: "Deployment & Support",
					body: "Smooth production launch, comprehensive handover, and proactive ongoing maintenance."
				}
			]
		},
		testimonial: {
			eyebrow: "Client Success",
			title: "What Our Partners Say",
			quote: "Devaura transformed our business operations with a custom enterprise system that cut manual processing time by over 60%. Their ability to understand business requirements and translate them into intuitive, reliable software is unmatched.",
			author: "Aymen Ellouze",
			role: "Tech Entrepreneur & Product Director"
		},
		cta: {
			title: "Ready to Build Something Extraordinary?",
			subtitle: "Let's discuss your project requirements and explore how our custom software solutions can drive your business forward.",
			primary: "Book a Free Consultation →",
			secondary: "Send a Message"
		},
		aboutPage: {
			badge: "About Devaura",
			heroTitle: "We Engineer High-Impact Software Solutions",
			heroSubtitle: "We are a software house passionate about solving real-world business challenges with modern technology, sleek design, and scalable architecture.",
			missionTitle: "Our Mission",
			missionBody: "To empower businesses with custom, intelligent, and scalable digital solutions that automate operations, enhance customer experience, and accelerate long-term growth.",
			visionTitle: "Our Vision",
			visionBody: "To be the premier digital engineering partner for visionary companies, delivering world-class software that sets industry standards for quality and performance.",
			principlesTitle: "Our Core Principles",
			principlesSubtitle: "The foundational standards guiding everything we build.",
			principles: [
				{
					title: "Client-First Problem Solving",
					body: "We listen, investigate, and align technology precisely with your business goals rather than applying cookie-cutter templates."
				},
				{
					title: "Clean Architecture & Scalability",
					body: "Every product is built with robust architectural foundations ready to scale to millions of users without rewrites."
				},
				{
					title: "Security & Reliability by Design",
					body: "Data encryption, zero-trust security, and high-availability engineering are embedded into every layer from day one."
				},
				{
					title: "Transparency & Total Ownership",
					body: "Clear communication, timely milestones, comprehensive documentation, and complete ownership of code and assets."
				}
			]
		},
		servicesPage: {
			heroTitle: "End-to-End Software Services",
			heroSubtitle: "Comprehensive engineering capabilities to take your business from vision to market leadership.",
			ctaTitle: "Need a Custom Solution for Your Business?",
			ctaSubtitle: "Schedule a free 30-minute discovery session with our technical leads to discuss your scope and budget.",
			ctaButton: "Get Free Consultation →"
		},
		contactPage: {
			heroTitle: "Let's Build Your Vision Together",
			heroSubtitle: "Have a project in mind, need technical consultation, or want to modernize your current systems? Our engineering team is ready to assist.",
			consultCardTitle: "Schedule a Free Consultation",
			consultCardBody: "Book a direct 30-minute consultation with our software architects to review your technical requirements and timeline.",
			consultCardButton: "Schedule Call Now",
			directCardTitle: "Direct Inquiries",
			directCardBody: "Reach out directly via email or connect with our team.",
			formTitle: "Send Us a Project Inquiry",
			formNameLabel: "Full Name",
			formNamePlaceholder: "Your full name",
			formCompanyLabel: "Company / Organization",
			formCompanyPlaceholder: "Your company name",
			formEmailLabel: "Work Email",
			formEmailPlaceholder: "name@company.com",
			formServiceLabel: "Project Type",
			serviceOptions: [
				"Web & Mobile Application",
				"Custom Business System / ERP",
				"AI-Powered Solution",
				"API & System Integration",
				"Cloud & DevOps Architecture",
				"Other / General Inquiry"
			],
			formMessageLabel: "Project Details & Goals",
			formMessagePlaceholder: "Tell us about your project, timeline, and key requirements...",
			formSubmit: "Send Project Inquiry",
			formSuccess: "Thank you! Your message has been received. Our engineering team will review your inquiry and get back to you within 24 hours."
		},
		footer: {
			tagline: "Specialized software house building modern, scalable, and reliable digital solutions for businesses of all sizes.",
			companyHeading: "Company",
			servicesHeading: "Services",
			contactHeading: "Contact",
			rights: "All rights reserved.",
			locations: "Dubai · Riyadh · Cairo · Tunis"
		}
	},
	ar: {
		meta: {
			siteName: "ديف أورا",
			companySuffix: "بيت برمجيات وحلول رقمية متكاملة",
			homeTitle: "ديف أورا — حلول برمجية ورقمية حديثة وموثوقة",
			homeDescription: "بيت برمجيات متخصص في بناء حلول رقمية حديثة، قابلة للتوسع وموثوقة: تطبيقات الويب والموبايل، الأنظمة الإدارية، حلول الذكاء الاصطناعي والربط بين الأنظمة.",
			aboutTitle: "عن ديف أورا — بيت برمجيات وابتكار رقمي",
			aboutDescription: "تعرف على ديف أورا: نحول احتياجات الشركات إلى حلول برمجية عملية وعالية الجودة تزيد من الكفاءة وتدعم نمو الأعمال.",
			servicesTitle: "خدماتنا — تطبيقات، ذكاء اصطناعي وأنظمة أعمال متخصصة | ديف أورا",
			servicesDescription: "تطوير برمجيات متكامل وشامل: تطبيقات الويب والموبايل، أنظمة ERP و CRM، حلول الذكاء الاصطناعي، وواجهات الربط البرمجي APIs.",
			contactTitle: "تواصل مع ديف أورا — ابدأ مشروعك البرمجي",
			contactDescription: "تواصل مع فريق ديف أورا. احصل على استشارة مجانية لمشروعك وناقش متطلباتك التقنية مع خبرائنا الهندسيين."
		},
		ticker: "نبتكر حلول المستقبل البرمجية · ويب وموبايل · ذكاء اصطناعي · أنظمة أعمال متكاملة",
		nav: {
			home: "الرئيسية",
			about: "من نحن",
			services: "خدماتنا",
			contact: "تواصل معنا",
			cta: "احجز استشارة",
			langSwitch: "English",
			themeToggle: "تبديل المظهر"
		},
		hero: {
			badge: "بيت برمجيات وحلول رقمية متكاملة",
			titleLine1: "حلول رقمية حديثة،",
			titleLine2: "قابلة للتوسع وموثوقة لكافة الأعمال",
			description: "نحن بيت برمجيات متخصص في بناء حلول رقمية حديثة وموثوقة للشركات من مختلف الأحجام. من الفكرة وحتى الإطلاق، نقدم منتجات برمجية آمنة وعالية الجودة تدعم نمو أعمالك وأتمتة عملياتك.",
			ctaPrimary: "ابدأ مشروعك الآن",
			ctaSecondary: "استكشف خدماتنا ↓",
			stats: [
				{
					value: "+50",
					label: "مشروعاً تم تسليمه بنجاح"
				},
				{
					value: "99.9%",
					label: "معدل استقرار وموثوقية الأنظمة"
				},
				{
					value: "100%",
					label: "رضا العملاء والشركاء"
				}
			]
		},
		techMarquee: { label: "التقنيات والأطر البرمجية التي نتقنها" },
		intro: {
			title: "نحوّل رؤية أعمالك إلى حلول برمجية عملية ومؤثرة.",
			description: "يركز فريقنا على الفهم العميق للاحتياجات الدقيقة لكل عميل وتحويلها إلى حلول برمجية عملية وعالية الجودة ترفع الكفاءة التشغيلية، تؤتمت العمليات وتدعم استدامة النمو التجاري."
		},
		audiences: {
			eyebrow: "الفئات التي نخدمها",
			title: "حلول مصممة لمختلف أحجام الأعمال",
			subtitle: "سواء كنت تطلق فكرة جديدة أو تطور نظاماً قائماً لشركة كبرى، فلدينا مسار مخصص لنجاحك.",
			cards: [
				{
					tag: "الشركات الناشئة و MVPs",
					tagClass: "bg-primary/15 text-accent",
					title: "من الفكرة إلى الإطلاق السريع",
					body: "تسريع إطلاق منتجك بنماذج أولية قوية (MVP)، وهندسة برمجية حديثة قابلة للتوسع لاستقبال أولى شرائح المستخدمين."
				},
				{
					tag: "الشركات سريعة النمو",
					tagClass: "bg-success/15 text-success",
					title: "التوسع دون اختناقات تشغيلية",
					body: "تحديث الأنظمة القديمة، أتمتة الإجراءات الداخلية، والتعامل مع النمو المتسارع في حركة البيانات دون انقطاع."
				},
				{
					tag: "المؤسسات والشركات الكبرى",
					tagClass: "bg-warning/15 text-warning",
					title: "أنظمة مخصصة وربط شامل",
					body: "برمجيات مخصصة بالكامل لإدارة الأعمال (ERP/CRM)، ربط آمن بين الأنظمة عبر APIs وبنية تحتية سحابية متقدمة."
				}
			]
		},
		servicesSection: {
			eyebrow: "قدراتنا البرمجية",
			title: "خدمات برمجية شاملة ومتكاملة",
			subtitle: "دورة تطوير متكاملة من التخطيط والتصميم وحتى الإطلاق والصيانة.",
			cards: [
				{
					title: "تطبيقات الويب والموبايل",
					body: "تطبيقات ويب متطورة وفائقة السرعة، وتطبيقات هواتف ذكية (iOS و Android) بتجربة مستخدم متميزة وأداء استثنائي.",
					features: [
						"تطبيقات ويب Next.js و React",
						"تطبيقات هواتف (Flutter / React Native)",
						"سرعة فائقة وتهيئة كاملة لمحركات البحث"
					]
				},
				{
					title: "الأنظمة الإدارية المخصصة و ERP",
					body: "برمجيات مخصصة لإدارة العمليات التشغيلية، تشمل أنظمة ERP، إدارة علاقات العملاء (CRM)، المخازن وأتمتة المهام اليومية.",
					features: [
						"أتمتة مخصصة لمسارات العمل",
						"لوحات تحكم وتقارير متقدمة",
						"قواعد بيانات قابلة للتوسع والأمان"
					]
				},
				{
					title: "حلول الذكاء الاصطناعي والأتمتة",
					body: "دمج الذكاء الاصطناعي التوليدي، الوكلاء الأذكياء (AI Agents)، وأدوات معالجة البيانات التي تمنح أعمالك ميزة تنافسية حقيقية.",
					features: [
						"أتمتة ذكية للمهام المتكررة",
						"مساعدين ومحادثات ذكية متطورة",
						"تحليلات تنبؤية للبيانات والقرارات"
					]
				},
				{
					title: "واجهات APIs والربط بين الأنظمة",
					body: "ربط سلس وموثوق بين مختلف منصاتك وأدواتك، بوابات الدفع الإلكتروني، وأنظمة الجهات الخارجية عبر واجهات برمجية آمنة.",
					features: [
						"تصميم واجهات REST و GraphQL",
						"بوابات الدفع والرسائل النصية",
						"تحديث وربط الأنظمة القديمة"
					]
				},
				{
					title: "الحوسبة السحابية والبنية التحتية",
					body: "هندسة سحابية عالية الاستقرار على AWS و GCP و Azure مع أتمتة عمليات النشر (CI/CD) ومراقبة مستمرة للأداء.",
					features: [
						"ترحيل وتأمين الأنظمة السحابية",
						"تهيئة Docker و Kubernetes",
						"خطوط نشر مستمر بدون توقف"
					]
				},
				{
					title: "تصميم تجربة وواجهة المستخدم UI/UX",
					body: "تصميم واجهات رقمية جذابة وبديهية تركز على راحة المستخدم وتضمن تحويل الزوار إلى عملاء دائمين.",
					features: [
						"دراسة سلوك المستخدم وبناء النماذج",
						"أنظمة تصميم رقمية موحدة",
						"واجهات تركز على معدلات التحويل"
					]
				}
			]
		},
		whyUs: {
			eyebrow: "لماذا تختارنا؟",
			title: "من الفكرة إلى الإطلاق، بأعلى معايير الإتقان",
			subtitle: "نجمع بين القوة الهندسية والفهم التجاري العميق لأهدافك.",
			cards: [{
				number: "01.",
				title: "منهجية تركز على نتائج الأعمال",
				body: "لا نكتفي بكتابة الأكواد، بل نحلل نموذج عملك بدقة لبناء برمجيات تحقق عائداً حقيقياً على الاستثمار وتختصر الوقت والجهد.",
				points: [
					"تحليل تفصيلي للمتطلبات",
					"أتمتة العمليات ورفع الإنتاجية",
					"خطط تنفيذ واضحة وشفافة"
				]
			}, {
				number: "02.",
				title: "تقنيات حديثة وجودة لا تقبل المساومة",
				body: "نعتمد أحدث الأطر البرمجية، واختبارات الجودة المؤتمتة، وأفضل ممارسات الأمان السيبراني لضمان برمجيات آمنة وسريعة ومستدامة.",
				points: [
					"أكواد نظيفة وقابلة للتطوير المستقبلي",
					"أمان وحماية بمستويات مؤسسية",
					"أداء فائق واستجابة لحظية"
				]
			}]
		},
		process: {
			eyebrow: "منهجية العمل",
			title: "مسار تطوير واضح ومنظم",
			subtitle: "خطوات مدروسة من الفكرة الأولى وحتى تشغيل النظام في بيئة الإنتاج.",
			steps: [
				{
					step: "01",
					title: "الاستكشاف والتحليل",
					body: "ندرس أهدافك ونحدد نطاق العمل والمتطلبات التقنية بدقة لوضع خارطة طريق مثالية."
				},
				{
					step: "02",
					title: "التصميم وهندسة النظام",
					body: "نصمم واجهات تفاعلية وهيكلية برمجية متينة قبل البدء في مرحلة البرمجة الفعلية."
				},
				{
					step: "03",
					title: "التطوير البرمجي الرشيق",
					body: "تطوير سريع على مراحل مع عروض تجريبية دورية والتزام بأعلى معايير جودة الكود."
				},
				{
					step: "04",
					title: "الإطلاق السحابي والدعم",
					body: "إطلاق سلس، تسليم كامل للوثائق، وتوفير دعم فني وصيانة استباقية مستمرة."
				}
			]
		},
		testimonial: {
			eyebrow: "قصص النجاح",
			title: "ماذا يقول شركاؤنا",
			quote: "نجحت ديف أورا في تطوير نظام إداري مخصص لشركتنا ساهم في تقليص وقت معالجة المعاملات بنسبة تجاوزت 60%. قدرتهم على فهم متطلبات العمل وتحويلها إلى برمجيات سهلة وموثوقة هي سر تميزهم الحقيقي.",
			author: "أيمن اللوز",
			role: "رائد أعمال ومدير منتجات رقمية"
		},
		cta: {
			title: "جاهز لبناء حل رقمي متميز لأعمالك؟",
			subtitle: "دعنا نناقش متطلبات مشروعك وكيف يمكن لحلولنا البرمجية المخصصة أن تدفع أعمالك إلى آفاق أوسع.",
			primary: "احجز استشارة مجانية لمشروعك ←",
			secondary: "أرسل لنا رسالة"
		},
		aboutPage: {
			badge: "عن ديف أورا",
			heroTitle: "نهندس حلولاً برمجية تصنع الفارق الحقيقي",
			heroSubtitle: "نحن بيت برمجيات شغوف بحل تحديات الأعمال المعاصرة باستخدام أحدث التقنيات والتصاميم العصرية والبنى البرمجية القابلة للتوسع.",
			missionTitle: "رسالتنا",
			missionBody: "تمكين الشركات والمؤسسات من خلال حلول رقمية مخصصة وذكية تؤتمت العمليات، ترتقي بتجربة العملاء وتسرع وتيرة النمو المستدام.",
			visionTitle: "رؤيتنا",
			visionBody: "أن نكون الشريك التقني الرائد للشركات الطموحة في المنطقة، عبر تقديم برمجيات عالمية المستوى تضع معايير جديدة للجودة والأداء.",
			principlesTitle: "مبادئنا الهندسية",
			principlesSubtitle: "المعايير الراسخة التي تحكم كل قرار تقني نتخذه.",
			principles: [
				{
					title: "التركيز على القيمة الفعلية للعميل",
					body: "نستمع بعناية ونبتكر حلولاً مفصلة خصيصاً لتحقيق أهدافك بدلاً من تقديم حلول جاهزة غير ملائمة."
				},
				{
					title: "بنية برمجية نظيفة وقابلة للنمو",
					body: "نبني كل منتج على أسس برمجية متينة ومستقرة تتيح التوسع لملايين المستخدمين بسلاسة تامة."
				},
				{
					title: "الأمان والموثوقية كأولوية قصوى",
					body: "تشفير البيانات، سياسات الأمان المتقدمة، والاستقرار العالي مدمجة في صميم كل طبقة برمجية."
				},
				{
					title: "الشفافية والمسؤولية الكاملة",
					body: "تواصل مستمر، مواعيد تسليم دقيقة، توثيق شامل وملكية كاملة لجميع الأكواد والبرمجيات."
				}
			]
		},
		servicesPage: {
			heroTitle: "خدمات برمجية شاملة ومتكاملة",
			heroSubtitle: "إمكانيات تقنية متقدمة تقود فكرة مشروعك إلى الريادة في السوق.",
			ctaTitle: "هل تبحث عن نظام برمجي مخصص لشركتك؟",
			ctaSubtitle: "احجز جلسة استشارية مجانية لمدة 30 دقيقة مع مستشارينا التقنيين لمناقشة المتطلبات والميزانية.",
			ctaButton: "احصل على استشارتك المجانية ←"
		},
		contactPage: {
			heroTitle: "لنبدأ في بناء مشروعك الرقمي",
			heroSubtitle: "سواء كان لديك فكرة لمشروع جديد، أو ترغب في استشارة تقنية، أو تطوير أنظمتك القائمة، فريقنا الهندسي جاهز للمساعدة.",
			consultCardTitle: "حجز جلسة استشارة مجانية",
			consultCardBody: "احجز مكالمة مباشرة لمدة 30 دقيقة مع مهندسينا لمناقشة متطلبات مشروعك التقنية والجدول الزمني.",
			consultCardButton: "احجز الموعد الآن",
			directCardTitle: "تواصل مباشر",
			directCardBody: "يمكنك مراسلتنا مباشرة عبر البريد الإلكتروني أو متابعتنا على وسائل التواصل.",
			formTitle: "أرسل تفاصيل مشروعك",
			formNameLabel: "الاسم الكامل",
			formNamePlaceholder: "اكتب اسمك الكامل",
			formCompanyLabel: "اسم الشركة / المؤسسة",
			formCompanyPlaceholder: "اكتب اسم شركتك",
			formEmailLabel: "البريد الإلكتروني للعمل",
			formEmailPlaceholder: "name@company.com",
			formServiceLabel: "نوع الخدمة المطلوبة",
			serviceOptions: [
				"تطبيق ويب أو تطبيق موبايل",
				"نظام إداري مخصص / ERP",
				"حلول الذكاء الاصطناعي والأتمتة",
				"واجهات APIs والربط بين الأنظمة",
				"البنية التحتية والحوسبة السحابية",
				"أخرى / استفسار عام"
			],
			formMessageLabel: "تفاصيل المشروع وأهدافه",
			formMessagePlaceholder: "حدثنا عن فكرة المشروع، المتطلبات الرئيسية والجدول الزمني المتوقع...",
			formSubmit: "إرسال تفاصيل المشروع",
			formSuccess: "شكراً لك! تم استلام رسالتك بنجاح. سيقوم فريقنا الهندسي بدراسة المتطلبات والتواصل معك خلال 24 ساعة."
		},
		footer: {
			tagline: "بيت برمجيات متخصص في بناء وتطوير الحلول الرقمية الحديثة، القابلة للتوسع والموثوقة لكافة أحجام الأعمال.",
			companyHeading: "الشركة",
			servicesHeading: "الخدمات",
			contactHeading: "تواصل معنا",
			rights: "جميع الحقوق محفوظة.",
			locations: "دبي · الرياض · القاهرة · تونس"
		}
	}
};
var techStackList = [
	"React",
	"Next.js",
	"TypeScript",
	"Node.js",
	"Python",
	"FastAPI",
	"Flutter",
	"React Native",
	"OpenAI & LLMs",
	"PostgreSQL",
	"MongoDB",
	"Docker",
	"Kubernetes",
	"AWS",
	"Google Cloud",
	"GraphQL",
	"Redis",
	"Tailwind CSS"
];
var AppContext = (0, import_react.createContext)(void 0);
var LANG_STORAGE_KEY = "devaura_lang";
var THEME_STORAGE_KEY = "devaura_theme";
/**
* Read initial values synchronously from the DOM attributes that were already
* set by the inline <script> in __root.tsx (runs before React hydration).
* This guarantees the first React render matches the server HTML and avoids
* hydration mismatches.
*/
function getInitialLang() {
	if (typeof document === "undefined") return "ar";
	const attr = document.documentElement.getAttribute("lang");
	if (attr === "en" || attr === "ar") return attr;
	return "ar";
}
function getInitialTheme() {
	if (typeof document === "undefined") return "dark";
	const attr = document.documentElement.getAttribute("data-theme");
	if (attr === "light" || attr === "dark") return attr;
	return "dark";
}
function AppProvider({ children }) {
	const [lang, setLangState] = (0, import_react.useState)(getInitialLang);
	const [theme, setThemeState] = (0, import_react.useState)(getInitialTheme);
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		const root = document.documentElement;
		root.setAttribute("lang", lang);
		root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
		try {
			localStorage.setItem(LANG_STORAGE_KEY, lang);
		} catch {}
	}, [lang]);
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		const root = document.documentElement;
		if (theme === "dark") {
			root.classList.add("dark");
			root.classList.remove("light");
		} else {
			root.classList.add("light");
			root.classList.remove("dark");
		}
		root.setAttribute("data-theme", theme);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {}
	}, [theme]);
	const setLang = (newLang) => setLangState(newLang);
	const toggleLang = () => setLangState((prev) => prev === "ar" ? "en" : "ar");
	const setTheme = (newTheme) => setThemeState(newTheme);
	const toggleTheme = () => setThemeState((prev) => prev === "dark" ? "light" : "dark");
	const dir = lang === "ar" ? "rtl" : "ltr";
	const t = translations[lang];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContext.Provider, {
		value: {
			lang,
			dir,
			theme,
			t,
			setLang,
			toggleLang,
			setTheme,
			toggleTheme
		},
		children
	});
}
function useApp() {
	const context = (0, import_react.useContext)(AppContext);
	if (!context) throw new Error("useApp must be used within an AppProvider");
	return context;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var base = "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]";
var variants = {
	primary: "bg-primary text-primary-foreground glow-ring hover:-translate-y-0.5 hover:brightness-110",
	outline: "border border-border bg-surface/60 text-foreground hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface-2",
	ghost: "text-muted-foreground hover:text-foreground after:absolute after:bottom-1.5 after:left-6 after:h-px after:w-[calc(100%-3rem)] after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
};
function buttonClass(variant = "primary", className) {
	return cn(base, variants[variant], className);
}
function SiteHeader() {
	const { lang, dir, theme, t, toggleLang, toggleTheme } = useApp();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	const navItems = [
		{
			label: t.nav.home,
			to: "/"
		},
		{
			label: t.nav.about,
			to: "/about"
		},
		{
			label: t.nav.services,
			to: "/services"
		},
		{
			label: t.nav.contact,
			to: "/contact"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mask-fade-x w-full overflow-hidden border-b border-border bg-surface-2/70 py-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "eyebrow text-center text-[11px] font-medium text-muted-foreground px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-1.5 w-1.5 rounded-full bg-success me-2 align-middle" }), t.ticker]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 px-4 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("mx-auto flex items-center justify-between rounded-full border border-border px-5 backdrop-blur-xl transition-all duration-300", scrolled ? "max-w-4xl bg-surface/90 py-2.5 shadow-xl" : "max-w-6xl bg-surface/65 py-3.5"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "group flex items-center gap-2.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/logo-cropped.png",
						alt: "DevAura Tech",
						className: "brand-logo-cropped h-8 md:h-9 w-auto"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-7 md:flex",
					children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100",
						activeProps: { className: "text-foreground font-semibold after:scale-x-100" },
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 sm:gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: toggleLang,
							"aria-label": "Switch Language",
							className: "flex items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-semibold text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2",
							title: lang === "ar" ? "Switch to English" : "التحويل إلى العربية",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-3.5 w-3.5 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "EN" : "عربي" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: toggleTheme,
							"aria-label": "Toggle theme",
							className: "flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/70 text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2",
							title: theme === "dark" ? "Light Mode" : "Dark Mode",
							children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-warning" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4 text-primary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							className: buttonClass("primary", "hidden px-5 py-2 text-xs sm:inline-flex"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.nav.cta }), dir === "rtl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Toggle menu",
							onClick: () => setOpen((v) => !v),
							className: "flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/70 p-1.5 text-foreground transition-colors hover:bg-surface-2 md:hidden",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
						})
					]
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mt-2 max-w-4xl animate-[fade-up_0.25s_ease-out] rounded-2xl border border-border bg-surface/95 p-5 shadow-2xl backdrop-blur-xl md:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex flex-col space-y-3",
				children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					onClick: () => setOpen(false),
					className: "rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground",
					activeProps: { className: "bg-surface-2 text-foreground font-semibold" },
					children: item.label
				}, item.to))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-3 border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: toggleLang,
						className: "flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4 text-accent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "English" : "العربية" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: toggleTheme,
						className: "flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-2",
						children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "الوضع المضيء" : "Light Mode" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ar" ? "الوضع الليلي" : "Dark Mode" })] })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					onClick: () => setOpen(false),
					className: buttonClass("primary", "w-full justify-center py-2.5 text-xs"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.nav.cta })
				})]
			})]
		}) : null]
	})] });
}
function SiteFooter() {
	const { t, lang } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-border bg-surface/50 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/logo-full.png",
							alt: "DevAura Tech",
							className: "brand-logo-full h-24 w-auto object-contain"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed",
						children: t.footer.tagline
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-semibold text-foreground",
					children: t.footer.companyHeading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2.5 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "transition-colors hover:text-foreground",
							children: t.nav.home
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "transition-colors hover:text-foreground",
							children: t.nav.about
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							className: "transition-colors hover:text-foreground",
							children: t.nav.services
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "transition-colors hover:text-foreground",
							children: t.nav.contact
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-semibold text-foreground",
						children: t.footer.contactHeading
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2.5 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:contact@devaura.pro",
							className: "transition-colors hover:text-foreground",
							children: "contact@devaura.pro"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-xs text-muted-foreground",
							children: t.footer.locations
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.instagram.com/devaura_tech/",
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-label": "DevAura Instagram",
							className: "flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent hover:scale-110",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://www.facebook.com/profile.php?id=61594002371543",
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-label": "DevAura Facebook",
							className: "flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent hover:scale-110",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" })
						})]
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-border py-6 text-center text-xs text-muted-foreground",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				t.meta.siteName,
				". ",
				t.footer.rights
			]
		})]
	});
}
function Reveal({ children, delay = 0, className, as: Tag = "div" }) {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setShown(true);
				io.disconnect();
			}
		}, {
			threshold: .08,
			rootMargin: "0px 0px -6% 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		ref,
		style: {
			opacity: shown ? 1 : 0,
			transform: shown ? "none" : "translateY(28px)",
			transition: "opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1)",
			transitionDelay: `${delay}ms`,
			willChange: "opacity, transform"
		},
		className: cn(className),
		children
	});
}
function Section({ children, className, id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: cn("px-6 py-24", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl",
			children
		})
	});
}
function SectionHeading({ title, subtitle, eyebrow }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl text-center",
		children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: eyebrow
			}) }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 60,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 text-3xl font-bold text-balance sm:text-[2.6rem] sm:leading-[1.1]",
					children: title
				})
			}),
			subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 140,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground sm:text-base",
					children: subtitle
				})
			}) : null
		]
	});
}
//#endregion
export { SiteFooter as a, techStackList as c, SectionHeading as i, useApp as l, Reveal as n, SiteHeader as o, Section as r, buttonClass as s, AppProvider as t };
