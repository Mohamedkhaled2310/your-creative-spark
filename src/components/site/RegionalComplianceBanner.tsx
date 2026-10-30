import { useApp } from "@/lib/app-context";
import { Reveal } from "./Reveal";
import { ShieldCheck, CheckCircle2, Globe2 } from "lucide-react";

export function RegionalComplianceBanner({ className = "" }: { className?: string }) {
  const { lang } = useApp();

  const regions = [
    {
      country: lang === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia (KSA)",
      flag: "🇸🇦",
      highlight:
        lang === "ar"
          ? "متوافق 100% مع الفاتورة الإلكترونية (ZATCA) ومدفوعات Mada & Tabby"
          : "100% ZATCA Phase 2 E-Invoicing Compliant & Mada / Tabby Gateway Integration",
      tags: ["ZATCA Phase 2", "Mada", "Tabby", "Tamara", "Apple Pay"],
    },
    {
      country: lang === "ar" ? "دولة الكويت" : "Kuwait",
      flag: "🇰🇼",
      highlight:
        lang === "ar"
          ? "ربط مباشر مع شبكة كي نت (KNET) وبوابات التعليم والأعمال الكويتية"
          : "Direct KNET Payment Integration & Kuwait Commercial / EdTech Portals",
      tags: ["KNET Payments", "EdTech Portals", "School Portals", "High Concurrency"],
    },
    {
      country: lang === "ar" ? "دولة الإمارات" : "United Arab Emirates (UAE)",
      flag: "🇦🇪",
      highlight:
        lang === "ar"
          ? "حلول التجارة الرقمية والتوزيع المؤسسي وبوابات الدفع الخليجية"
          : "Enterprise Distribution Systems, B2B Portals & Regional Commerce",
      tags: ["B2B Portals", "UAE Distribution", "Stripe UAE", "Multi-Currency"],
    },
    {
      country: lang === "ar" ? "جمهورية مصر العربية" : "Egypt",
      flag: "🇪🇬",
      highlight:
        lang === "ar"
          ? "تكامل الفاتورة الإلكترونية وبوابات الدفع Paymob و Fawry والمحافظ"
          : "Egyptian Tax Authority (ETA) E-Invoicing & Paymob / Fawry Integrations",
      tags: ["ETA E-Invoice", "Paymob", "Fawry", "Smart Wallets", "InstaPay"],
    },
  ];

  return (
    <div className={`w-full ${className}`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-primary/20 bg-gradient-to-br from-surface via-surface-2 to-surface p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-20 -end-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -start-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/70 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-2.5">
                <Globe2 className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar"
                    ? "معايير الامتثال والمدفوعات الإقليمية"
                    : "Regional Compliance & Payment Standards"}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                {lang === "ar"
                  ? "أنظمة برمجية جاهزة للربط مع الهيئات الحكومية وبوابات الدفع"
                  : "Production Systems Ready for Government & Payment Integrations"}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                {lang === "ar"
                  ? "كافة برمجياتنا وأنظمتنا الإدارية والمالية مصممة هندسياً للتكامل الفوري مع متطلبات كل دولة."
                  : "All our ERPs, platforms, and financial software are architected to comply with national regulatory frameworks."}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{lang === "ar" ? "100% متوافق ومعتمد" : "100% Certified Compliance"}</span>
            </div>
          </div>

          {/* Regional Cards Grid */}
          <div className="relative z-10 mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {regions.map((reg, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border/80 bg-surface/80 p-4 sm:p-5 flex flex-col justify-between hover:border-primary/40 hover:bg-surface-2/60 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl" role="img" aria-label={reg.country}>
                      {reg.flag}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {reg.country}
                    </h4>
                  </div>

                  <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                    {reg.highlight}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap gap-1">
                  {reg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground"
                    >
                      <CheckCircle2 className="h-2.5 w-2.5 text-accent" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </Reveal>
    </div>
  );
}

