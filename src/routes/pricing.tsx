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

type Track = "web" | "social";
type Tier = 1 | 2 | 3;

interface Plan {
  id: string;
  track: Track;
  tier: Tier;
  icon: ComponentType<{ className?: string }>;
  name: L;
  tagline: L;
  /** Offer price in USD / month. */
  price: number;
  /** Regular price in USD / month (shown struck-through during the offer). */
  regularPrice: number;
  badge?: L;
  inherits?: L;
  groups: { title: L; items: L[] }[];
}

const TRACKS: { id: Track; icon: ComponentType<{ className?: string }>; label: L; desc: L }[] = [
  {
    id: "web",
    icon: Server,
    label: { ar: "المواقع والسيرفرات", en: "Websites & servers" },
    desc: { ar: "صيانة وحماية وإدارة سيرفرات", en: "Maintenance, security & server management" },
  },
  {
    id: "social",
    icon: Megaphone,
    label: { ar: "السوشيال ميديا", en: "Social media" },
    desc: { ar: "تصميم ومحتوى ونشر ورد على العملاء", en: "Design, content, publishing & replies" },
  },
];

const PLANS: Record<Track, Plan[]> = {
  web: [
    {
      id: "web-essential",
      track: "web",
      tier: 1,
      icon: ShieldCheck,
      name: { ar: "الأساسية", en: "Essential" },
      tagline: {
        ar: "لموقعك يفضل شغال، سريع، ومحمي من غير ما تشيل همّه",
        en: "Keep your website online, fast and protected — worry-free",
      },
      price: 150,
      regularPrice: 190,
      groups: [
        {
          title: { ar: "صيانة وحماية الموقع", en: "Website maintenance & security" },
          items: [
            { ar: "مراقبة الموقع 24/7 وتنبيه فوري عند أي توقف", en: "24/7 uptime monitoring with instant alerts" },
            { ar: "تحديثات دورية وإصلاح الأعطال", en: "Routine updates and bug fixes" },
            { ar: "نسخ احتياطي أسبوعي", en: "Weekly backups" },
            { ar: "شهادة SSL وجدار حماية أساسي", en: "SSL certificate and basic firewall" },
            { ar: "ساعتين تعديلات شهرياً", en: "2 hours of edits / month" },
            { ar: "تقرير شهري مختصر", en: "Short monthly report" },
          ],
        },
      ],
    },
    {
      id: "web-pro",
      track: "web",
      tier: 2,
      icon: Rocket,
      name: { ar: "الاحترافية", en: "Pro" },
      tagline: {
        ar: "موقعك وسيرفرك في إيد فريق واحد — أسرع وأأمن وبيظهر في جوجل",
        en: "Website and server handled by one team — faster, safer and found on Google",
      },
      price: 250,
      regularPrice: 315,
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
            { ar: "استجابة للطوارئ خلال 8 ساعات", en: "8-hour emergency response" },
          ],
        },
      ],
    },
    {
      id: "web-business",
      track: "web",
      tier: 3,
      icon: Crown,
      name: { ar: "البيزنس", en: "Business" },
      tagline: {
        ar: "قسم تقني كامل لموقعك — أولوية قصوى وتطوير مستمر",
        en: "A full tech department for your site — top priority and continuous development",
      },
      price: 400,
      regularPrice: 500,
      badge: { ar: "أعلى قيمة", en: "Best value" },
      inherits: { ar: "كل مميزات الاحترافية، بالإضافة إلى:", en: "Everything in Pro, plus:" },
      groups: [
        {
          title: { ar: "أولوية وحماية متقدمة", en: "Priority & advanced security" },
          items: [
            { ar: "استجابة طوارئ خلال ساعتين على مدار الأسبوع", en: "2-hour emergency response, 7 days a week" },
            { ar: "10 ساعات تطوير وتعديلات شهرياً", en: "10 hours of development & edits / month" },
            { ar: "حماية DDoS ومراقبة أمنية مستمرة", en: "DDoS protection and continuous security monitoring" },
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
  ],
  social: [
    {
      id: "social-starter",
      track: "social",
      tier: 1,
      icon: Share2,
      name: { ar: "البداية", en: "Starter" },
      tagline: {
        ar: "صفحاتك تبقى شغالة ومنتظمة بهوية براندك",
        en: "Keep your pages active and consistent with your brand",
      },
      price: 150,
      regularPrice: 190,
      groups: [
        {
          title: { ar: "المحتوى والنشر", en: "Content & publishing" },
          items: [
            { ar: "إدارة منصتين (فيسبوك + إنستجرام مثلاً)", en: "2 platforms managed (e.g. Facebook + Instagram)" },
            { ar: "12 تصميم بوست شهرياً بهوية براندك", en: "12 branded post designs / month" },
            { ar: "كتابة المحتوى وجدولة النشر", en: "Copywriting and scheduled publishing" },
            { ar: "تقرير شهري مختصر", en: "Short monthly report" },
          ],
        },
      ],
    },
    {
      id: "social-growth",
      track: "social",
      tier: 2,
      icon: Rocket,
      name: { ar: "النمو", en: "Growth" },
      tagline: {
        ar: "محتوى أكتر وفيديوهات، ونرد على عملائك بداله",
        en: "More content, videos, and we reply to your customers for you",
      },
      price: 275,
      regularPrice: 345,
      badge: { ar: "الأكثر طلباً", en: "Most popular" },
      inherits: { ar: "كل مميزات البداية، بالإضافة إلى:", en: "Everything in Starter, plus:" },
      groups: [
        {
          title: { ar: "محتوى وتفاعل", en: "Content & engagement" },
          items: [
            { ar: "3 منصات بدل منصتين", en: "3 platforms instead of 2" },
            { ar: "16 تصميم + 2 فيديو ريلز شهرياً", en: "16 designs + 2 Reels videos / month" },
            { ar: "الرد على رسائل وتعليقات العملاء في مواعيد العمل", en: "Replying to messages & comments in business hours" },
            { ar: "تقرير أداء شهري", en: "Monthly performance report" },
          ],
        },
      ],
    },
    {
      id: "social-pro",
      track: "social",
      tier: 3,
      icon: Crown,
      name: { ar: "الاحترافية", en: "Pro" },
      tagline: {
        ar: "إحنا قسم التسويق بتاعك بالكامل — إنت ركّز في شغلك وبس",
        en: "We become your entire marketing team — you focus on your business",
      },
      price: 450,
      regularPrice: 565,
      badge: { ar: "أعلى قيمة", en: "Best value" },
      inherits: { ar: "كل مميزات النمو، بالإضافة إلى:", en: "Everything in Growth, plus:" },
      groups: [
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
            { ar: "تقرير أداء تفصيلي + اجتماع مراجعة", en: "Detailed performance report + review call" },
          ],
        },
      ],
    },
  ],
};

/** Discount when a customer subscribes to one plan from each track. */
const BUNDLE_PERCENT = 10;

type Cell = boolean | L;
type ComparisonGroupData = { section: L; rows: { label: L; values: [Cell, Cell, Cell] }[] };
const v = (ar: string, en = ar): L => ({ ar, en });

const COMPARISON: Record<Track, ComparisonGroupData[]> = {
  web: [
    {
      section: { ar: "الموقع والحماية", en: "Website & security" },
      rows: [
        { label: { ar: "مراقبة 24/7", en: "24/7 monitoring" }, values: [true, true, true] },
        { label: { ar: "شهادة SSL وجدار حماية", en: "SSL & firewall" }, values: [true, true, true] },
        { label: { ar: "النسخ الاحتياطي", en: "Backups" }, values: [v("أسبوعي", "Weekly"), v("يومي", "Daily"), v("يومي", "Daily")] },
        { label: { ar: "فحص ثغرات وحماية متقدمة", en: "Vulnerability scans" }, values: [false, true, true] },
        { label: { ar: "حماية DDoS", en: "DDoS protection" }, values: [false, false, true] },
        { label: { ar: "ساعات التعديلات شهرياً", en: "Edit hours / month" }, values: [v("2"), v("5"), v("10")] },
      ],
    },
    {
      section: { ar: "السيرفر", en: "Server" },
      rows: [
        { label: { ar: "إدارة السيرفر والاستضافة", en: "Server & hosting management" }, values: [false, true, true] },
        { label: { ar: "تحسين السرعة و SEO", en: "Speed & SEO" }, values: [false, true, true] },
        {
          label: { ar: "زمن الاستجابة للطوارئ", en: "Emergency response" },
          values: [v("24 ساعة", "24 hours"), v("8 ساعات", "8 hours"), v("ساعتين", "2 hours")],
        },
      ],
    },
    {
      section: { ar: "المتابعة", en: "Reporting" },
      rows: [
        { label: { ar: "التقارير", en: "Reports" }, values: [v("شهري مختصر", "Short monthly"), v("شهري", "Monthly"), v("تفصيلي + اجتماع", "Detailed + call")] },
        { label: { ar: "مدير حساب مخصص", en: "Dedicated account manager" }, values: [false, false, true] },
      ],
    },
  ],
  social: [
    {
      section: { ar: "المحتوى", en: "Content" },
      rows: [
        { label: { ar: "عدد المنصات", en: "Platforms" }, values: [v("2"), v("3"), v("حتى 4", "Up to 4")] },
        { label: { ar: "تصميمات شهرياً", en: "Designs / month" }, values: [v("12"), v("16"), v("20")] },
        { label: { ar: "فيديو ريلز شهرياً", en: "Reels / month" }, values: [false, v("2"), v("4")] },
        { label: { ar: "كتابة المحتوى والجدولة", en: "Copywriting & scheduling" }, values: [true, true, true] },
        { label: { ar: "خطة محتوى شهرية", en: "Monthly content plan" }, values: [false, false, true] },
      ],
    },
    {
      section: { ar: "التفاعل والإعلانات", en: "Engagement & ads" },
      rows: [
        {
          label: { ar: "الرد على العملاء", en: "Customer replies" },
          values: [false, v("مواعيد العمل", "Business hours"), v("7 أيام", "7 days")],
        },
        { label: { ar: "إدارة الإعلانات الممولة", en: "Paid ads management" }, values: [false, false, true] },
      ],
    },
    {
      section: { ar: "المتابعة", en: "Reporting" },
      rows: [
        { label: { ar: "التقارير", en: "Reports" }, values: [v("شهري مختصر", "Short monthly"), v("أداء شهري", "Monthly performance"), v("تفصيلي + اجتماع", "Detailed + call")] },
        { label: { ar: "مدير حساب مخصص", en: "Dedicated account manager" }, values: [false, false, true] },
      ],
    },
  ],
};

const ADDONS: Record<Track, { icon: ComponentType<{ className?: string }>; title: L; price: L }[]> = {
  web: [
    { icon: Wrench, title: { ar: "ساعات تطوير إضافية", en: "Extra development hours" }, price: { ar: "$20 / ساعة", en: "$20 / hr" } },
    { icon: Server, title: { ar: "نقل الموقع لسيرفر جديد", en: "Migration to a new server" }, price: { ar: "$80 مرة واحدة", en: "$80 one-time" } },
    { icon: ShieldCheck, title: { ar: "تنظيف موقع مخترق", en: "Hacked site cleanup" }, price: { ar: "$100 مرة واحدة", en: "$100 one-time" } },
    { icon: BarChart3, title: { ar: "تقرير SEO تفصيلي", en: "In-depth SEO audit" }, price: { ar: "$50", en: "$50" } },
  ],
  social: [
    { icon: Share2, title: { ar: "منصة سوشيال إضافية", en: "Extra social platform" }, price: { ar: "$30 / شهر", en: "$30 / mo" } },
    { icon: PenTool, title: { ar: "باكدج 10 تصميمات إضافية", en: "10 extra designs pack" }, price: { ar: "$40", en: "$40" } },
    { icon: Camera, title: { ar: "جلسة تصوير منتجات", en: "Product photo session" }, price: { ar: "حسب العدد", en: "Quoted per session" } },
    { icon: Megaphone, title: { ar: "فيديو ريلز إضافي", en: "Extra Reels video" }, price: { ar: "$25 / فيديو", en: "$25 / video" } },
  ],
};

const STEPS: { icon: ComponentType<{ className?: string }>; title: L; desc: L }[] = [
  {
    icon: ClipboardCheck,
    title: { ar: "اختار باقتك", en: "Pick your plan" },
    desc: { ar: "اختار الباقة اللي تناسبك واشترك من هنا", en: "Choose the plan that fits and subscribe right here" },
  },
  {
    icon: ShieldCheck,
    title: { ar: "فحص شامل", en: "Full audit" },
    desc: { ar: "نراجع موقعك أو صفحاتك ونحدد الأولويات", en: "We audit your site or pages and set priorities" },
  },
  {
    icon: Server,
    title: { ar: "نستلم الشغل", en: "We take over" },
    desc: { ar: "نأمّن كل حاجة ونبدأ خطة الصيانة أو المحتوى", en: "We secure everything and start maintenance or content" },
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
    q: { ar: "ينفع أشترك في باقة مواقع وباقة سوشيال مع بعض؟", en: "Can I combine a website plan and a social plan?" },
    a: {
      ar: `أكيد، ولو اشتركت في باقة من كل نوع بتاخد خصم ${BUNDLE_PERCENT}% على الاتنين.`,
      en: `Absolutely — take one plan from each and get ${BUNDLE_PERCENT}% off both.`,
    },
  },
  {
    q: { ar: "مين بيدفع ميزانية الإعلانات الممولة؟", en: "Who pays the ad budget?" },
    a: {
      ar: "باقة السوشيال الاحترافية بتشمل إدارة الإعلانات وتحسينها، أما ميزانية الإعلان نفسها فبتدفعها إنت مباشرة للمنصة.",
      en: "The Social Pro plan covers managing and optimizing ads; the ad spend itself is paid by you directly to the platform.",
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
      ar: `أيوه، لو اشتركت خلال فترة العرض بتاخد خصم ${OFFER_PERCENT}% على أول 3 شهور اشتراك.`,
      en: `Yes — subscribe during the offer and get ${OFFER_PERCENT}% off your first 3 months.`,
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
/** Price label in USD, e.g. "$1,250". */
// Wrapped in Unicode LTR isolates so "$" stays before the number inside Arabic text.
const usd = (n: number) => `\u2066$${fmt(n)}\u2069`;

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


/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function Pricing() {
  const { lang } = useApp();
  const l = (v: L) => v[lang as Lang];
  const { active, parts } = useCountdown(OFFER_ENDS_AT);
  const [selected, setSelected] = useState<Plan | null>(null);
  const [track, setTrack] = useState<Track>("web");
  const plans = PLANS[track];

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
                  ? "باقات شهرية بتبدأ من $150: باقات لصيانة وحماية موقعك وإدارة السيرفرات، وباقات منفصلة لإدارة صفحات السوشيال ميديا من التصميم للرد على العملاء."
                  : "Monthly plans from $150: website maintenance, security and server management — plus separate plans for social media, from design to customer replies."}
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
          {/* Track switcher */}
          <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-4">
            <div role="tablist" aria-label={lang === "ar" ? "نوع الباقة" : "Plan type"} className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-border/80 bg-surface/90 p-1.5 shadow-sm">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={track === t.id}
                  onClick={() => setTrack(t.id)}
                  className={cn(
                    "flex items-center justify-center gap-2.5 rounded-xl px-3 py-3 text-start transition-all",
                    track === t.id ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
                  )}
                >
                  <t.icon className="h-5 w-5 shrink-0" />
                  <span>
                    <span className="block text-sm font-bold sm:text-base">{l(t.label)}</span>
                    <span className={cn("hidden text-[11px] font-medium sm:block", track === t.id ? "text-primary-foreground/80" : "text-muted-foreground")}>{l(t.desc)}</span>
                  </span>
                </button>
              ))}
            </div>
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "ar"
                ? `اشترك في باقة مواقع + باقة سوشيال وخد خصم ${BUNDLE_PERCENT}% على الاتنين`
                : `Take a website plan + a social plan and get ${BUNDLE_PERCENT}% off both`}
            </p>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
            {plans.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 100} className="h-full">
                <PlanCard plan={plan} lang={lang as Lang} offerActive={active} onSubscribe={() => setSelected(plan)} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {lang === "ar"
              ? `${track === "social" ? "* ميزانية الإعلانات الممولة غير شاملة وتُدفع للمنصة مباشرة. " : ""}الأسعار بالدولار الأمريكي شهرياً. خصم العرض ساري على أول 3 شهور.`
              : `${track === "social" ? "* Ad spend is not included and is paid directly to the platform. " : ""}Prices in USD per month. Offer discount applies to the first 3 months.`}
          </p>
        </Section>

        {/* Comparison */}
        <Section>
          <SectionHeading
            eyebrow={lang === "ar" ? "مقارنة تفصيلية" : "Detailed comparison"}
            title={
              lang === "ar"
                ? `الفرق بين باقات ${l(TRACKS.find((t) => t.id === track)!.label)} بالظبط`
                : `Exactly what each ${track === "web" ? "website" : "social media"} plan includes`
            }
          />
          <Reveal delay={150}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border/80 bg-surface/90 shadow-sm">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border/80">
                    <th className="p-4 text-start font-semibold text-muted-foreground">
                      {lang === "ar" ? "الخدمة" : "Feature"}
                    </th>
                    {plans.map((p) => (
                      <th
                        key={p.id}
                        className={cn(
                          "p-4 text-center font-bold text-foreground",
                          p.tier === 2 && "bg-primary/5",
                          p.tier === 3 && "bg-amber-500/5",
                        )}
                      >
                        <div>{l(p.name)}</div>
                        <div className="mt-1 text-xs font-semibold text-muted-foreground">
                          {usd(active ? p.price : p.regularPrice)}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON[track].map((group) => (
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
            {ADDONS[track].map((a, i) => (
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
  Tier,
  { card: string; icon: string; badge: string; check: string; cta: string; glow?: string }
> = {
  1: {
    card: "border-border/80 bg-surface/90",
    icon: "bg-surface-2 text-muted-foreground",
    badge: "",
    check: "text-primary",
    cta: buttonClass("outline", "w-full"),
  },
  2: {
    card: "border-primary/60 bg-surface shadow-xl shadow-primary/10 ring-1 ring-primary/30",
    icon: "bg-primary/15 text-primary",
    badge: "bg-primary text-primary-foreground",
    check: "text-primary",
    cta: buttonClass("primary", "w-full"),
    glow: "bg-primary/20",
  },
  3: {
    card:
      "border-amber-500/60 bg-gradient-to-b from-amber-500/[0.08] via-surface to-surface shadow-2xl shadow-amber-500/15 ring-1 ring-amber-500/40",
    icon: "bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30",
    badge: "bg-gradient-to-r from-amber-400 to-orange-500 text-white",
    check: "text-amber-500",
    cta:
      "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-transparent bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-amber-500/40 active:scale-[0.97]",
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
  const s = TIER_STYLES[plan.tier];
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
              {usd(plan.regularPrice)}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {lang === "ar" ? `وفّر ${usd(saving)}` : `Save ${usd(saving)}`}
            </span>
          </div>
        ) : null}
        <div className="mt-1 flex items-baseline gap-1.5">
          <span dir="ltr" className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">{usd(price)}</span>
          <span className="text-sm font-medium text-muted-foreground">
            {lang === "ar" ? "/ شهرياً" : "/ month"}
          </span>
        </div>
      </div>

      <button type="button" onClick={onSubscribe} className={cn("relative mt-6 shrink-0", s.cta)}>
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

      {plan.tier === 3 ? (
        <div className="relative mt-6 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
          <Megaphone className="h-4 w-4 shrink-0" />
          {plan.track === "web"
            ? lang === "ar"
              ? "فريق تقني كامل (مطور + مسؤول سيرفرات) بأقل من تكلفة موظف واحد"
              : "A full tech team (developer + server admin) for less than one hire"
            : lang === "ar"
              ? "فريق تسويق كامل (مصمم + كاتب محتوى + مسوّق) بأقل من تكلفة موظف واحد"
              : "A full marketing team (designer + copywriter + marketer) for less than one hire"}
        </div>
      ) : null}
    </div>
  );
}

function ComparisonGroup({ group, lang }: { group: ComparisonGroupData; lang: Lang }) {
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
  const [failed, setFailed] = useState(false);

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!nameOk || !phoneOk || sending) return;
    setSending(true);
    setFailed(false);

    const ok = await submitLead(
      "Subscriptions",
      {
        plan: `${plan.track === "web" ? "Website" : "Social"} – ${plan.name.en}`,
        price,
        currency: "USD",
        regularPrice: plan.regularPrice,
        offerActive,
        name: form.name,
        phone: form.phone,
        business: form.business,
        notes: form.notes,
      },
      form.website,
    );

    setSending(false);
    if (ok) setDone(true);
    else setFailed(true);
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
                ? "سجلنا طلب اشتراكك، وفريقنا هيتواصل معاك على رقمك خلال 24 ساعة."
                : "We've saved your request. Our team will contact you on your number within 24 hours."}
            </p>
            <button type="button" onClick={onClose} className={cn("mt-6", buttonClass("primary", "w-full"))}>
              {ar ? "تمام" : "Done"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3 id="subscribe-title" className="pe-8 text-xl font-bold text-foreground">
              {ar
                ? `الاشتراك في باقة ${plan.track === "web" ? "المواقع" : "السوشيال"} ${plan.name.ar}`
                : `Subscribe to ${plan.track === "web" ? "Website" : "Social"} ${plan.name.en}`}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              <span className="font-bold text-foreground">{usd(price)}</span> {ar ? "/ شهرياً" : "/ month"}
              {offerActive ? (
                <span className="ms-2 text-muted-foreground line-through">{usd(plan.regularPrice)}</span>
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
              {sending ? (ar ? "جاري الإرسال..." : "Sending...") : ar ? "تأكيد الاشتراك" : "Confirm subscription"}
            </button>
            {failed ? (
              <p role="alert" className="mt-3 text-center text-xs font-bold text-red-500">
                {ar ? "حصلت مشكلة في الإرسال، جرّب تاني بعد لحظات." : "Something went wrong. Please try again in a moment."}
              </p>
            ) : (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                {ar ? "فريقنا هيتواصل معاك على رقمك خلال 24 ساعة." : "Our team will contact you on your number within 24 hours."}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
