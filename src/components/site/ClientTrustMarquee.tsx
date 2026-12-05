import { useApp } from "@/lib/app-context";
import { ShieldCheck } from "lucide-react";

export function ClientTrustMarquee() {
  const { lang } = useApp();

  const clients = [
    {
      name: { ar: "يسير للاستشارات المهنية", en: "Yseer Professional Consulting" },
      flag: "🇸🇦",
      sector: { ar: "المحاسبة والمراجعة والزكاة", en: "Accounting, Audit & Zakat" },
    },
    {
      name: { ar: "HZ Construction (شركة حسين غازي الزاير)", en: "HZ Construction (KSA)" },
      flag: "🇸🇦",
      sector: { ar: "المقاولات العامة والبنية التحتية", en: "General Contracting & Infrastructure" },
    },
    {
      name: { ar: "شركة فارما كور السعودية (PharmaCore)", en: "PharmaCore Saudi Arabia" },
      flag: "🇸🇦",
      sector: { ar: "الرعاية الصحية والأدوية", en: "Healthcare & Pharmaceuticals" },
    },
    {
      name: { ar: "شركة البحر الأحمر للمقاولات ورصف الطرق", en: "Red Sea Road Contracting Co." },
      flag: "🇪🇬",
      sector: { ar: "المشروعات القومية والطرق", en: "Mega Road Infrastructure" },
    },
    {
      name: { ar: "منصة مدرستنا الكويتية", en: "Madrasatuna Kuwait EdTech" },
      flag: "🇰🇼",
      sector: { ar: "التعليم والمنصات التفاعلية", en: "Digital Learning & EdTech" },
    },
    {
      name: { ar: "شركة تيتان تريد للتوريدات العامة", en: "Titan Trade Supplies & ERP" },
      flag: "💼",
      sector: { ar: "التجارة وسلاسل الإمداد و ERP", en: "B2B Supply Chains & ERP" },
    },
    {
      name: { ar: "شركة الحلول الهندسية والصناعية ESW", en: "ESW Industrial & Engineering Solutions" },
      flag: "⚙️",
      sector: { ar: "أتمتة المصانع والهندسة", en: "Industrial Automation" },
    },
    {
      name: { ar: "نادي نورة موڤ الرياضي (Noura Move)", en: "Noura Move Wellness Club" },
      flag: "🏋️‍♀️",
      sector: { ar: "إدارة الحضور والموارد البشرية", en: "HR & Shift Operations" },
    },
    {
      name: { ar: "وكالة أثر للحلول الرقمية (Athar)", en: "Athar Digital & Growth Agency" },
      flag: "✨",
      sector: { ar: "الهوية الرقمية ونمو الأعمال", en: "Brand Growth & Digital Identity" },
    },
    {
      name: { ar: "شبكة وكلاء وموزعي النوخذة", en: "Al-Nowkhaza Distribution Network" },
      flag: "🇦🇪",
      sector: { ar: "شبكات التوزيع والوكالات التجارية", en: "UAE B2B Distribution" },
    },
  ];

  const doubled = [...clients, ...clients];

  return (
    <div className="relative overflow-hidden py-6 border-b border-border/50 bg-surface/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-3 text-center">
        <div className="inline-flex items-center justify-center gap-1.5 text-center px-2">
          <ShieldCheck className="h-3.5 w-3.5 text-accent shrink-0" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground text-center">
            {lang === "ar"
              ? "شركاء نجاح وثقوا بنا لبناء أنظمتهم وبواباتهم الرقمية"
              : "Trusted By Enterprises Across Saudi Arabia, Egypt, Kuwait & UAE"}
          </span>
        </div>
      </div>

      {/* Infinite Horizontal Scrolling Track matching Tech Marquee */}
      <div className="mask-fade-x group relative overflow-hidden py-2 select-none">
        <div className="marquee-track flex w-max gap-3 sm:gap-4 group-hover:[animation-play-state:paused]">
          {doubled.map((client, idx) => (
            <div
              key={`${client.name[lang]}-${idx}`}
              className="flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm whitespace-nowrap text-foreground backdrop-blur-sm transition-colors hover:border-primary/50 hover:bg-surface"
            >
              <span className="text-sm sm:text-base">{client.flag}</span>
              <span className="font-bold">{client.name[lang]}</span>
              <span className="hidden sm:inline text-muted-foreground text-[10px] bg-surface-2 px-2.5 py-0.5 rounded-full border border-border/60">
                {client.sector[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
