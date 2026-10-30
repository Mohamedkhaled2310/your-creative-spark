import { useApp } from "@/lib/app-context";
import { Building2, ShieldCheck, Award } from "lucide-react";

export function ClientTrustMarquee() {
  const { lang } = useApp();

  const clients = [
    { name: "HZ Construction (شركة حسين غازي الزاير)", flag: "🇸🇦", sector: "المقاولات العامة والبنية التحتية" },
    { name: "شركة فارما كور السعودية (PharmaCore)", flag: "🇸🇦", sector: "الرعاية الصحية والأدوية" },
    { name: "شركة البحر الأحمر للمقاولات ورصف الطرق", flag: "🇪🇬", sector: "المشروعات القومية والطرق" },
    { name: "منصة مدرستنا الكويتية", flag: "🇰🇼", sector: "التعليم والمنصات التفاعلية" },
    { name: "شركة تيتان تريد للتوريدات العامة", flag: "💼", sector: "التجارة وسلاسل الإمداد و ERP" },
    { name: "شركة الحلول الهندسية والصناعية ESW", flag: "⚙️", sector: "أتمتة المصانع والهندسة" },
    { name: "نادي نورة موڤ الرياضي (Noura Move)", flag: "🏋️‍♀️", sector: "إدارة الحضور والموارد البشرية" },
    { name: "وكالة أثر للحلول الرقمية (Athar)", flag: "✨", sector: "الهوية الرقمية ونمو الأعمال" },
    { name: "شبكة وكلاء النوخذة", flag: "🇦🇪", sector: "شبكات التوزيع والوكالات التجارية" },
  ];

  return (
    <div className="relative overflow-hidden py-6 border-y border-border/50 bg-surface/30 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-3 text-center">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
          <span>
            {lang === "ar"
              ? "شركاء نجاح وثقوا بنا لبناء أنظمتهم وبواباتهم الرقمية"
              : "Trusted By Growing Enterprises Across Saudi Arabia, Egypt, Kuwait & UAE"}
          </span>
        </span>
      </div>

      {/* Infinite Horizontal Scrolling Track */}
      <div className="flex w-full overflow-hidden select-none">
        <div className="flex shrink-0 animate-marquee items-center gap-4 sm:gap-6 py-2">
          {clients.concat(clients).map((client, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-2xl border border-border/80 bg-surface/80 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur shadow-sm hover:border-primary/50 transition-colors"
            >
              <span className="text-base">{client.flag}</span>
              <span className="font-bold">{client.name}</span>
              <span className="hidden sm:inline text-muted-foreground text-[10px] bg-surface-2 px-2 py-0.5 rounded-md border border-border/60">
                {client.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

