import { createFileRoute } from "@tanstack/react-router";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import { useEffect, useState, type ComponentType, type FormEvent } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Section, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { buttonClass } from "@/components/site/Button";
import { WHATSAPP_PHONE } from "@/components/site/WhatsAppButton";
import { useApp } from "@/lib/app-context";
import { routeHead } from "@/lib/seo-pages";
import { cn } from "@/lib/utils";
import { isValidPhone, submitLead } from "@/lib/leads";
import {
  ShieldCheck,
  Server,
  Megaphone,
  Crown,
  Rocket,
  Wrench,
  Check,
  Minus,
  Clock,
  Flame,
  Plus,
  ChevronDown,
  Camera,
  PenTool,
  Share2,
  ClipboardCheck,
  BarChart3,
  Sparkles,
  X,
  Loader2,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => routeHead("/pricing", "ar"),
  component: Pricing,
});

/* ------------------------------------------------------------------ */
/* Offer configuration                                                 */
/* ------------------------------------------------------------------ */

// 20% launch offer — ends Dec 22, 2026 at 23:59 Cairo time (UTC+2).
const OFFER_ENDS_AT = new Date("2026-12-22T23:59:59+02:00").getTime();
const OFFER_PERCENT = 20;

type L = { ar: string; en: string };
type Lang = "ar" | "en";

interface Plan {
  id: "basic" | "growth" | "full";
  icon: ComponentType<{ className?: string }>;
  name: L;
  tagline: L;
  price: number;
  regularPrice: number;
  badge?: L;
  inherits?: L;
  groups: { title: L; items: L[] }[];
}

const PLANS: Plan[] = [
  {
    id: "basic",
    icon: ShieldCheck,
    name: { ar: "الباقة الأساسية", en: "Essential Care" },
    tagline: {
      ar: "لموقعك يفضل شغال، سريع، ومحمي من غير ما تشيل همّه",
      en: "Keep your website online, fast and protected — worry-free",
    },
    price: 850,
    regularPrice: 1060,
    groups: [
      {
        title: { ar: "صيانة وحماية الموقع", en: "Website maintenance & security" },
        items: [
          { ar: "مراقبة الموقع 24/7 وتنبيه فوري عند أي توقف", en: "24/7 uptime monitoring with instant alerts" },
          { ar: "تحديثات دورية وإصلاح الأعطال", en: "Routine updates and bug fixes" },
          { ar: "نسخ احتياطي أسبوعي", en: "Weekly backups" },
          { ar: "شهادة SSL وجدار حماية أساسي", en: "SSL certificate and basic firewall" },
          { ar: "ساعتين تعديلات محتوى بسيطة شهرياً", en: "2 hours of small content edits / month" },
          { ar: "تقرير شهري مختصر", en: "Short monthly report" },
        ],
      },
    ],
  },
  {
    id: "growth",
    icon: Rocket,
    name: { ar: "باقة النمو", en: "Growth" },
    tagline: {
      ar: "موقعك وسيرفرك وصفحاتك في إيد فريق واحد — وتبدأ تظهر لعملائك",
      en: "Website, server and social pages handled by one team — start getting seen",
    },
    price: 1850,
    regularPrice: 2310,
    badge: { ar: "الأكثر طلباً", en: "Most popular" },
    inherits: { ar: "كل مميزات الأساسية، بالإضافة إلى:", en: "Everything in Essential, plus:" },
    groups: [
      {
        title: { ar: "السيرفر والأداء", en: "Server & performance" },
        items: [
          { ar: "إدارة وصيانة السيرفر والاستضافة والدومين", en: "Server, hosting and domain management" },
          { ar: "نسخ احتياطي يومي بدل الأسبوعي", en: "Daily backups instead of weekly" },
          { ar: "فحص ثغرات شهري وحماية متقدمة", en: "Monthly vulnerability scan and advanced protection" },
          { ar: "تحسين السرعة و SEO أساسي", en: "Speed optimization and basic SEO" },
          { ar: "5 ساعات تعديلات شهرياً", en: "5 hours of edits / month" },
        ],
      },
      {
        title: { ar: "السوشيال ميديا", en: "Social media" },
        items: [
          { ar: "إدارة منصتين (فيسبوك + إنستجرام مثلاً)", en: "2 platforms managed (e.g. Facebook + Instagram)" },
          { ar: "12 تصميم بوست شهرياً بهوية براندك", en: "12 branded post designs / month" },
          { ar: "كتابة المحتوى وجدولة النشر", en: "Copywriting and scheduled publishing" },
          { ar: "الرد على رسائل وتعليقات العملاء في مواعيد العمل", en: "Replying to customer messages & comments in business hours" },
        ],
      },
    ],
  },
  {
    id: "full",
    icon: Crown,
    name: { ar: "الباقة الشاملة", en: "All-in Premium" },
    tagline: {
      ar: "إحنا قسم الديجيتال بتاعك بالكامل — إنت ركّز في شغلك وبس",
      en: "We become your entire digital department — you focus on your business",
    },
    price: 3450,
    regularPrice: 4310,
    badge: { ar: "أعلى قيمة", en: "Best value" },
    inherits: { ar: "كل مميزات النمو، بالإضافة إلى:", en: "Everything in Growth, plus:" },
    groups: [
      {
        title: { ar: "سيرفر وحماية بأولوية قصوى", en: "Priority server & security" },
        items: [
          { ar: "استجابة طوارئ خلال ساعتين على مدار الأسبوع", en: "2-hour emergency response, 7 days a week" },
          { ar: "10 ساعات تطوير وتعديلات شهرياً", en: "10 hours of development & edits / month" },
          { ar: "حماية DDoS ومراقبة أمنية مستمرة", en: "DDoS protection and continuous security monitoring" },
        ],
      },
      {
        title: { ar: "سوشيال ميديا بالكامل", en: "Full social media management" },
        items: [
          { ar: "إدارة حتى 4 منصات (+ تيك توك ولينكدإن)", en: "Up to 4 platforms (+ TikTok & LinkedIn)" },
          { ar: "20 تصميم + 4 فيديو ريلز شهرياً", en: "20 designs + 4 Reels videos / month" },
          { ar: "خطة محتوى شهرية وتقويم نشر", en: "Monthly content strategy & calendar" },
          { ar: "رد على العملاء 7 أيام في الأسبوع", en: "Customer replies 7 days a week" },
          { ar: "إدارة الإعلانات الممولة وتحسينها*", en: "Paid ads management & optimization*" },
        ],
      },
      {
        title: { ar: "متابعة ونتائج", en: "Reporting & results" },
        items: [
          { ar: "مدير حساب مخصص ليك", en: "Dedicated account manager" },
          { ar: "تقرير أداء شهري تفصيلي + اجتماع مراجعة", en: "Detailed monthly performance report + review call" },
        ],
      },
    ],
  },
];

type Cell = boolean | L;

const COMPARISON: { section: L; rows: { label: L; values: [Cell, Cell, Cell] }[] }[] = [
  {
    section: { ar: "الموقع والحماية", en: "Website & security" },
    rows: [
      { label: { ar: "مراقبة 24/7", en: "24/7 monitoring" }, values: [true, true, true] },
      { label: { ar: "شهادة SSL وجدار حماية", en: "SSL & firewall" }, values: [true, true, true] },
      {
        label: { ar: "النسخ الاحتياطي", en: "Backups" },
        values: [
          { ar: "أسبوعي", en: "Weekly" },
          { ar: "يومي", en: "Daily" },
          { ar: "يومي", en: "Daily" },
        ],
      },
      { label: { ar: "فحص ثغرات وحماية متقدمة", en: "Vulnerability scans" }, values: [false, true, true] },
      { label: { ar: "حماية DDoS", en: "DDoS protection" }, values: [false, false, true] },
      {
        label: { ar: "ساعات التعديلات شهرياً", en: "Edit hours / month" },
        values: [
          { ar: "2", en: "2" },
          { ar: "5", en: "5" },
          { ar: "10", en: "10" },
        ],
      },
    ],
  },
  {
    section: { ar: "السيرفر", en: "Server" },
    rows: [
      { label: { ar: "إدارة السيرفر والاستضافة", en: "Server & hosting management" }, values: [false, true, true] },
      { label: { ar: "تحسين السرعة و SEO", en: "Speed & SEO" }, values: [false, true, true] },
      {
        label: { ar: "زمن الاستجابة للطوارئ", en: "Emergency response" },
        values: [
          { ar: "24 ساعة", en: "24 hours" },
          { ar: "8 ساعات", en: "8 hours" },
          { ar: "ساعتين", en: "2 hours" },
        ],
      },
    ],
  },
  {
    section: { ar: "السوشيال ميديا", en: "Social media" },
    rows: [
      {
        label: { ar: "عدد المنصات", en: "Platforms" },
        values: [false, { ar: "2", en: "2" }, { ar: "حتى 4", en: "Up to 4" }],
      },
      {
        label: { ar: "تصميمات شهرياً", en: "Designs / month" },
        values: [false, { ar: "12", en: "12" }, { ar: "20 + 4 ريلز", en: "20 + 4 Reels" }],
      },
      { label: { ar: "كتابة المحتوى والجدولة", en: "Copywriting & scheduling" }, values: [false, true, true] },
      {
        label: { ar: "الرد على العملاء", en: "Customer replies" },
        values: [false, { ar: "مواعيد العمل", en: "Business hours" }, { ar: "7 أيام", en: "7 days" }],
      },
      { label: { ar: "خطة محتوى شهرية", en: "Monthly content plan" }, values: [false, false, true] },
      { label: { ar: "إدارة الإعلانات الممولة", en: "Paid ads management" }, values: [false, false, true] },
    ],
  },
  {
    section: { ar: "المتابعة", en: "Reporting" },
    rows: [
      {
        label: { ar: "التقارير", en: "Reports" },
        values: [
          { ar: "شهري مختصر", en: "Short monthly" },
          { ar: "شهري", en: "Monthly" },
          { ar: "تفصيلي + اجتماع", en: "Detailed + call" },
        ],
      },
      { label: { ar: "مدير حساب مخصص", en: "Dedicated account manager" }, values: [false, false, true] },
    ],
  },
];

const ADDONS: { icon: ComponentType<{ className?: string }>; title: L; price: L }[] = [
  { icon: Share2, title: { ar: "منصة سوشيال إضافية", en: "Extra social platform" }, price: { ar: "350 ج.م / شهر", en: "350 EGP / mo" } },
  { icon: PenTool, title: { ar: "باكدج 10 تصميمات إضافية", en: "10 extra designs pack" }, price: { ar: "450 ج.م", en: "450 EGP" } },
  { icon: Camera, title: { ar: "جلسة تصوير منتجات", en: "Product photo session" }, price: { ar: "حسب العدد", en: "Quoted per session" } },
  { icon: Wrench, title: { ar: "ساعات تطوير إضافية", en: "Extra development hours" }, price: { ar: "200 ج.م / ساعة", en: "200 EGP / hr" } },
];

const STEPS: { icon: ComponentType<{ className?: string }>; title: L; desc: L }[] = [
  {
    icon: ClipboardCheck,
    title: { ar: "اختار باقتك", en: "Pick your plan" },
    desc: { ar: "كلمنا على واتساب بالباقة اللي تناسبك", en: "Message us on WhatsApp with the plan you want" },
  },
  {
    icon: ShieldCheck,
    title: { ar: "فحص شامل", en: "Full audit" },
    desc: { ar: "نراجع موقعك وسيرفرك وصفحاتك ونحدد الأولويات", en: "We audit your site, server and pages and set priorities" },
  },
  {
    icon: Server,
    title: { ar: "نستلم الشغل", en: "We take over" },
    desc: { ar: "نأمّن كل حاجة ونبدأ خطة المحتوى والصيانة", en: "We secure everything and start maintenance and content" },
  },
  {
    icon: BarChart3,
    title: { ar: "تقرير كل شهر", en: "Monthly report" },
    desc: { ar: "تعرف بالظبط إيه اللي اتعمل والنتايج", en: "You see exactly what was done and the results" },
  },
];

const FAQ: { q: L; a: L }[] = [
  {
    q: { ar: "هل فيه عقد طويل أو التزام؟", en: "Is there a long-term contract?" },
    a: {
      ar: "لا، الاشتراك شهري وتقدر تلغي أو تغيّر باقتك في أي وقت بإشعار قبلها بأسبوع.",
      en: "No. Plans are monthly and you can cancel or switch with one week's notice.",
    },
  },
  {
    q: { ar: "مين بيدفع ميزانية الإعلانات الممولة؟", en: "Who pays the ad budget?" },
    a: {
      ar: "سعر الباقة الشاملة بيشمل إدارة الإعلانات وتحسينها، أما ميزانية الإعلان نفسها فبتدفعها إنت مباشرة للمنصة.",
      en: "The All-in plan covers managing and optimizing ads; the ad spend itself is paid by you directly to the platform.",
    },
  },
  {
    q: { ar: "موقعي مش معمول عندكم، ينفع أشترك؟", en: "My site wasn't built by you — can I subscribe?" },
    a: {
      ar: "أكيد. بنعمل فحص شامل في الأول، ولو فيه مشاكل كبيرة محتاجة إصلاح بنقولك قبل أي حاجة.",
      en: "Yes. We run a full audit first and tell you upfront about any major issues that need fixing.",
    },
  },
  {
    q: { ar: "سعر العرض هيفضل ثابت؟", en: "Will the offer price stay locked?" },
    a: {
      ar: "أيوه، لو اشتركت خلال فترة العرض بتاخد خصم 20% على أول 3 شهور اشتراك.",
      en: "Yes — subscribe during the offer and get 20% off your first 3 months.",
    },
  },
  {
    q: { ar: "أقدر أرقّي باقتي بعدين؟", en: "Can I upgrade later?" },
    a: {
      ar: "طبعاً، تقدر تنقل لباقة أعلى في أي وقت ويتحسب الفرق بس.",
      en: "Of course — upgrade anytime and only pay the difference.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const fmt = (n: number) => n.toLocaleString("en-US");

function useCountdown(target: number) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  // Before mount (SSR) assume the offer is active to keep markup stable.
  const remaining = now === null ? null : Math.max(0, target - now);
  return {
    active: remaining === null || remaining > 0,
    parts:
      remaining === null
        ? null
        : {
            d: Math.floor(remaining / 86_400_000),
            h: Math.floor((remaining / 3_600_000) % 24),
            m: Math.floor((remaining / 60_000) % 60),
            s: Math.floor((remaining / 1000) % 60),
          },
  };
}

function waLink(lang: Lang, planName: string, price: number, lead?: { name: string; phone: string; business: string }) {
  let msg =
    lang === "ar"
      ? `مرحباً ديف أورا، عايز أشترك في "${planName}" بسعر ${fmt(price)} ج.م شهرياً.`
      : `Hello DevAura, I'd like to subscribe to the "${planName}" plan at ${fmt(price)} EGP/month.`;
  if (lead) {
    msg +=
      lang === "ar"
        ? `\n\n• الاسم: ${lead.name}\n• الموبايل: ${lead.phone}${lead.business ? `\n• البيزنس/الموقع: ${lead.business}` : ""}`
        : `\n\n• Name: ${lead.name}\n• Phone: ${lead.phone}${lead.business ? `\n• Business/website: ${lead.business}` : ""}`;
  }
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function Pricing() {
  const { lang } = useApp();
  const l = (v: L) => v[lang as Lang];
  const { active, parts } = useCountdown(OFFER_ENDS_AT);
  const [selected, setSelected] = useState<Plan | null>(null);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="pt-32 md:pt-28">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 pt-8 pb-6 sm:px-6 md:pt-12">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="grid-lines grid-pan absolute inset-0 opacity-40" />
            <div className="aurora top-[-15%] left-[25%] h-[500px] w-[500px] bg-primary/30 blur-3xl" />
            <div
              className="aurora top-[20%] right-[10%] h-[400px] w-[400px] bg-accent/20 blur-3xl"
              style={{ animationDelay: "-3s" }}
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="mx-auto max-w-3xl text-center">
            {active ? (
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 shadow-lg shadow-orange-500/10">
                  <Flame className="h-3.5 w-3.5" />
                  {lang === "ar" ? `عرض لفترة محدودة — خصم ${OFFER_PERCENT}%` : `Limited-time offer — ${OFFER_PERCENT}% off`}
                </span>
              </Reveal>
            ) : null}

            <Reveal delay={100}>
              <h1 className="mt-6 text-3xl font-extrabold leading-[1.25] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                  {lang === "ar"
                    ? "موقعك وسيرفرك وصفحاتك… في إيد أمينة كل شهر"
                    : "Your website, server and social pages — in safe hands every month"}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {lang === "ar"
                  ? "باقات شهرية بتبدأ من 850 ج.م: صيانة وحماية موقعك، إدارة السيرفرات، وإدارة صفحات السوشيال ميديا من التصميم للرد على العملاء."
                  : "Monthly plans from 850 EGP: website maintenance & security, server management, and social media handled from design to customer replies."}
              </p>
            </Reveal>

            {active ? (
              <Reveal delay={300}>
                <div className="mt-8 inline-flex flex-col items-center gap-3 rounded-2xl border border-border/80 bg-surface/90 px-5 py-4 shadow-sm backdrop-blur-md">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    {lang === "ar" ? "العرض ينتهي خلال" : "Offer ends in"}
                  </span>
                  <div dir="ltr" className="flex items-center gap-2 sm:gap-3">
                    {(
                      [
                        ["d", { ar: "يوم", en: "Days" }],
                        ["h", { ar: "ساعة", en: "Hrs" }],
                        ["m", { ar: "دقيقة", en: "Min" }],
                        ["s", { ar: "ثانية", en: "Sec" }],
                      ] as const
                    ).map(([key, label]) => (
                      <div key={key} className="flex min-w-[3.25rem] flex-col items-center rounded-xl bg-surface-2/80 px-2 py-2">
                        <span className="text-2xl font-extrabold tabular-nums text-foreground">
                          {parts ? String(parts[key]).padStart(2, "0") : "--"}
                        </span>
                        <span className="text-[10px] font-medium text-muted-foreground">{l(label)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>

        {/* Plans */}
        <Section id="plans" className="pt-6">
          <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 100} className="h-full">
                <PlanCard plan={plan} lang={lang as Lang} offerActive={active} onSubscribe={() => setSelected(plan)} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {lang === "ar"
              ? "* ميزانية الإعلانات الممولة غير شاملة وتُدفع للمنصة مباشرة. الأسعار بالجنيه المصري شهرياً. خصم العرض ساري على أول 3 شهور."
              : "* Ad spend is not included and is paid directly to the platform. Prices in EGP per month. Offer discount applies to the first 3 months."}
          </p>
        </Section>

        {/* Comparison */}
        <Section>
          <SectionHeading
            eyebrow={lang === "ar" ? "مقارنة تفصيلية" : "Detailed comparison"}
            title={lang === "ar" ? "الفرق بين الباقات بالظبط" : "Exactly what each plan includes"}
          />
          <Reveal delay={150}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border/80 bg-surface/90 shadow-sm">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border/80">
                    <th className="p-4 text-start font-semibold text-muted-foreground">
                      {lang === "ar" ? "الخدمة" : "Feature"}
                    </th>
                    {PLANS.map((p) => (
                      <th
                        key={p.id}
                        className={cn(
                          "p-4 text-center font-bold text-foreground",
                          p.id === "growth" && "bg-primary/5",
                          p.id === "full" && "bg-amber-500/5",
                        )}
                      >
                        <div>{l(p.name)}</div>
                        <div className="mt-1 text-xs font-semibold text-muted-foreground">
                          {fmt(active ? p.price : p.regularPrice)} {lang === "ar" ? "ج.م" : "EGP"}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((group) => (
                    <ComparisonGroup key={group.section.en} group={group} lang={lang as Lang} />
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>

        {/* Add-ons */}
        <Section>
          <SectionHeading
            eyebrow={lang === "ar" ? "إضافات اختيارية" : "Optional add-ons"}
            title={lang === "ar" ? "محتاج حاجة زيادة؟ ضيفها لباقتك" : "Need more? Add it to any plan"}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDONS.map((a, i) => (
              <Reveal key={a.title.en} delay={i * 80}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border/80 bg-surface/90 p-5 shadow-sm">
                  <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">{l(a.title)}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{l(a.price)}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* How it works */}
        <Section>
          <SectionHeading
            eyebrow={lang === "ar" ? "إزاي بنشتغل" : "How it works"}
            title={lang === "ar" ? "4 خطوات وتبقى مطمّن" : "Four steps to peace of mind"}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title.en} delay={i * 80}>
                <div className="relative h-full rounded-2xl border border-border/80 bg-surface/90 p-5 shadow-sm">
                  <span className="absolute end-4 top-4 text-3xl font-extrabold text-primary/15">{i + 1}</span>
                  <span className="inline-flex rounded-xl bg-accent/10 p-2.5 text-accent">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-bold text-foreground">{l(s.title)}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{l(s.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section>
          <SectionHeading
            eyebrow={lang === "ar" ? "أسئلة شائعة" : "FAQ"}
            title={lang === "ar" ? "عندك سؤال؟" : "Got questions?"}
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {FAQ.map((f, i) => (
              <Reveal key={f.q.en} delay={i * 60}>
                <details className="group rounded-2xl border border-border/80 bg-surface/90 p-5 shadow-sm open:border-primary/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {l(f.q)}
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l(f.a)}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Final CTA */}
        <Section className="pb-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-surface to-accent/10 p-8 text-center shadow-lg sm:p-12">
              <Sparkles className="mx-auto h-8 w-8 text-accent" />
              <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
                {lang === "ar" ? "مش متأكد أنهي باقة تناسبك؟" : "Not sure which plan fits?"}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                {lang === "ar"
                  ? "كلمنا وهنراجع موقعك وصفحاتك مجاناً ونرشحلك الباقة المناسبة لميزانيتك."
                  : "Talk to us and we'll review your site and pages for free and recommend the right plan."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                    lang === "ar"
                      ? "مرحباً ديف أورا، محتاج مساعدة أختار باقة الصيانة والسوشيال ميديا المناسبة."
                      : "Hello DevAura, I need help choosing the right care plan.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("primary")}
                >
                  {lang === "ar" ? "استشارة مجانية على واتساب" : "Free consultation on WhatsApp"}
                </a>
                <LocalizedLink to="/contact" className={buttonClass("outline")}>
                  {lang === "ar" ? "تواصل معنا" : "Contact us"}
                </LocalizedLink>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>

      <SiteFooter />

      {selected ? (
        <SubscribeModal plan={selected} lang={lang as Lang} offerActive={active} onClose={() => setSelected(null)} />
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plan card — each tier gets a progressively stronger visual weight   */
/* ------------------------------------------------------------------ */

const TIER_STYLES: Record<
  Plan["id"],
  { card: string; icon: string; badge: string; check: string; cta: string; glow?: string }
> = {
  basic: {
    card: "border-border/80 bg-surface/90",
    icon: "bg-surface-2 text-muted-foreground",
    badge: "",
    check: "text-primary",
    cta: buttonClass("outline", "w-full"),
  },
  growth: {
    card: "border-primary/60 bg-surface shadow-xl shadow-primary/10 ring-1 ring-primary/30",
    icon: "bg-primary/15 text-primary",
    badge: "bg-primary text-primary-foreground",
    check: "text-primary",
    cta: buttonClass("primary", "w-full"),
    glow: "bg-primary/20",
  },
  full: {
    card:
      "border-amber-500/60 bg-gradient-to-b from-amber-500/[0.08] via-surface to-surface shadow-2xl shadow-amber-500/15 ring-1 ring-amber-500/40 lg:-my-4 lg:py-10",
    icon: "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30",
    badge: "bg-gradient-to-r from-amber-400 to-orange-500 text-white",
    check: "text-amber-500",
    cta:
      "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-amber-500/40 active:scale-[0.97]",
    glow: "bg-amber-500/25",
  },
};

function PlanCard({
  plan,
  lang,
  offerActive,
  onSubscribe,
}: {
  plan: Plan;
  lang: Lang;
  offerActive: boolean;
  onSubscribe: () => void;
}) {
  const s = TIER_STYLES[plan.id];
  const price = offerActive ? plan.price : plan.regularPrice;
  const saving = plan.regularPrice - plan.price;

  return (
    <div className={cn("relative flex h-full flex-col rounded-3xl border p-6 sm:p-7", s.card)}>
      {s.glow ? (
        <div className={cn("pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl", s.glow)} />
      ) : null}

      {plan.badge ? (
        <span
          className={cn(
            "absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-xs font-bold shadow-md",
            s.badge,
          )}
        >
          {plan.badge[lang]}
        </span>
      ) : null}

      <div className="relative flex items-center gap-3">
        <span className={cn("rounded-2xl p-3", s.icon)}>
          <plan.icon className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-bold text-foreground">{plan.name[lang]}</h3>
      </div>
      <p className="relative mt-3 min-h-[3rem] text-sm leading-relaxed text-muted-foreground">{plan.tagline[lang]}</p>

      <div className="relative mt-6">
        {offerActive ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base text-muted-foreground line-through decoration-red-500/70">
              {fmt(plan.regularPrice)}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {lang === "ar" ? `وفّر ${fmt(saving)} ج.م` : `Save ${fmt(saving)} EGP`}
            </span>
          </div>
        ) : null}
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">{fmt(price)}</span>
          <span className="text-sm font-medium text-muted-foreground">
            {lang === "ar" ? "ج.م / شهرياً" : "EGP / month"}
          </span>
        </div>
      </div>

      <button type="button" onClick={onSubscribe} className={cn("relative mt-6", s.cta)}>
        {lang === "ar" ? "اشترك الآن" : "Subscribe now"}
      </button>

      <div className="relative mt-7 flex-1 space-y-5 border-t border-border/60 pt-6">
        {plan.inherits ? (
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Plus className={cn("h-4 w-4", s.check)} />
            {plan.inherits[lang]}
          </div>
        ) : null}
        {plan.groups.map((g) => (
          <div key={g.title.en}>
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">{g.title[lang]}</div>
            <ul className="space-y-2.5">
              {g.items.map((item) => (
                <li key={item.en} className="flex items-start gap-2.5 text-sm text-foreground">
                  <Check className={cn("mt-0.5 h-4 w-4 shrink-0", s.check)} />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {plan.id === "full" ? (
        <div className="relative mt-6 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
          <Megaphone className="h-4 w-4 shrink-0" />
          {lang === "ar" ? "فريق كامل (مطور + مصمم + مسوّق) بأقل من تكلفة موظف واحد" : "A full team (dev + designer + marketer) for less than one hire"}
        </div>
      ) : null}
    </div>
  );
}

function ComparisonGroup({ group, lang }: { group: (typeof COMPARISON)[number]; lang: Lang }) {
  return (
    <>
      <tr className="bg-surface-2/60">
        <td colSpan={4} className="px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
          {group.section[lang]}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr key={row.label.en} className="border-t border-border/50">
          <td className="p-4 text-foreground">{row.label[lang]}</td>
          {row.values.map((v, i) => (
            <td
              key={i}
              className={cn("p-4 text-center", i === 1 && "bg-primary/5", i === 2 && "bg-amber-500/5")}
            >
              {v === true ? (
                <Check className={cn("mx-auto h-5 w-5", i === 2 ? "text-amber-500" : "text-primary")} />
              ) : v === false ? (
                <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" />
              ) : (
                <span className={cn("font-semibold", i === 2 ? "text-amber-600 dark:text-amber-400" : "text-foreground")}>
                  {v[lang]}
                </span>
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Subscribe form (saves to Google Sheets, then opens WhatsApp)        */
/* ------------------------------------------------------------------ */

function SubscribeModal({
  plan,
  lang,
  offerActive,
  onClose,
}: {
  plan: Plan;
  lang: Lang;
  offerActive: boolean;
  onClose: () => void;
}) {
  const ar = lang === "ar";
  const price = offerActive ? plan.price : plan.regularPrice;
  const [form, setForm] = useState({ name: "", phone: "", business: "", notes: "", website: "" });
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  const nameOk = form.name.trim().length >= 2;
  const phoneOk = isValidPhone(form.phone);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!nameOk || !phoneOk || sending) return;
    setSending(true);

    void submitLead(
      "Subscriptions",
      {
        plan: plan.name.en,
        price,
        regularPrice: plan.regularPrice,
        offerActive,
        name: form.name,
        phone: form.phone,
        business: form.business,
        notes: form.notes,
      },
      form.website,
    );

    // Open WhatsApp synchronously (inside the click) so popup blockers allow it.
    window.open(
      waLink(lang, plan.name[lang], price, { name: form.name.trim(), phone: form.phone.trim(), business: form.business.trim() }),
      "_blank",
      "noopener,noreferrer",
    );
    setSending(false);
    setDone(true);
  };

  const field =
    "mt-1.5 block w-full rounded-xl border border-input bg-surface-2/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";
  const err = "mt-1 text-xs text-red-500";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-title"
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-border bg-background p-6 shadow-2xl sm:rounded-3xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={ar ? "إغلاق" : "Close"}
          className="absolute end-4 top-4 rounded-full p-1.5 text-muted-foreground transition hover:bg-surface-2 hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h3 className="mt-4 text-xl font-bold text-foreground">{ar ? "تم استلام طلبك!" : "Request received!"}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {ar
                ? "سجلنا اشتراكك، وفتحنالك واتساب عشان تبعت الرسالة. فريقنا هيتواصل معاك في أقرب وقت."
                : "We've saved your request and opened WhatsApp so you can send the message. Our team will reach out shortly."}
            </p>
            <button type="button" onClick={onClose} className={cn("mt-6", buttonClass("primary", "w-full"))}>
              {ar ? "تمام" : "Done"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3 id="subscribe-title" className="pe-8 text-xl font-bold text-foreground">
              {ar ? `الاشتراك في ${plan.name.ar}` : `Subscribe to ${plan.name.en}`}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className="font-bold text-foreground">{fmt(price)}</span> {ar ? "ج.م / شهرياً" : "EGP / month"}
              {offerActive ? (
                <span className="ms-2 text-muted-foreground line-through">{fmt(plan.regularPrice)}</span>
              ) : null}
            </p>

            <div className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-foreground">
                {ar ? "الاسم *" : "Name *"}
                <input className={field} value={form.name} onChange={set("name")} autoComplete="name" maxLength={100} />
                {touched && !nameOk ? <span className={err}>{ar ? "اكتب اسمك" : "Please enter your name"}</span> : null}
              </label>
              <label className="block text-sm font-medium text-foreground">
                {ar ? "رقم الموبايل / واتساب *" : "Mobile / WhatsApp *"}
                <input
                  className={field}
                  value={form.phone}
                  onChange={set("phone")}
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  autoComplete="tel"
                  placeholder="01xxxxxxxxx"
                  maxLength={20}
                />
                {touched && !phoneOk ? (
                  <span className={err}>{ar ? "اكتب رقم موبايل صحيح" : "Please enter a valid phone number"}</span>
                ) : null}
              </label>
              <label className="block text-sm font-medium text-foreground">
                {ar ? "اسم البيزنس أو رابط الموقع" : "Business name or website"}
                <input className={field} value={form.business} onChange={set("business")} maxLength={200} />
              </label>
              <label className="block text-sm font-medium text-foreground">
                {ar ? "ملاحظات" : "Notes"}
                <textarea className={cn(field, "min-h-[80px] resize-y")} value={form.notes} onChange={set("notes")} maxLength={1000} />
              </label>
              {/* Honeypot: hidden from people, bots fill it in. */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={set("website")}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
            </div>

            <button type="submit" disabled={sending} className={cn("mt-6", buttonClass("primary", "w-full"))}>
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {ar ? "تأكيد الاشتراك عبر واتساب" : "Confirm via WhatsApp"}
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {ar ? "بياناتك بتتسجل عندنا وبعدها هيفتح واتساب برسالة جاهزة." : "Your details are saved, then WhatsApp opens with a ready message."}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
