import { useApp } from "@/lib/app-context";
import { LocalizedLink } from "./LocalizedLink";
import { techStackList } from "@/lib/translations";
import { BrandLogo } from "./BrandLogo";
import { Instagram, Facebook, Phone, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { TikTokIcon } from "@/components/icons/TikTokIcon";

export function SiteFooter() {
  const { t, lang } = useApp();

  return (
    <footer className="border-t border-border/80 bg-surface/70 backdrop-blur-xl relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 pb-24 md:py-12">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-12 relative z-10">

          {/* Column 1: Brand & Tagline + NDA Shield (Full width on mobile, 4 cols on lg) */}
          <div className="col-span-2 lg:col-span-4 space-y-3">
            <LocalizedLink
              to="/"
              aria-label={lang === "ar" ? "ديڤ أورا تك - الصفحة الرئيسية" : "DevAura Tech - Home"}
              className="inline-block"
            >
              <BrandLogo lang={lang} markClassName="h-9 md:h-11" textClassName="text-xl md:text-2xl" />
            </LocalizedLink>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-md">
              {t.footer.tagline}
            </p>

            {/* Guarantee / NDA Shield Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
              <div className="flex flex-col text-start">
                <span className="text-[11px] font-bold text-foreground">{t.footer.guaranteeTitle}</span>
                <span className="text-[10px] text-muted-foreground">{t.footer.guaranteeSub}</span>
              </div>
            </div>

            {/* Social Channels Side-by-Side */}
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/devaura_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DevAura Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent shadow-sm"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.facebook.com/devauratech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DevAura Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent shadow-sm"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.tiktok.com/@devaura8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DevAura TikTok"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent shadow-sm"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (1 col on mobile, 2 cols on lg) */}
          <div className="col-span-2 min-[400px]:col-span-1 lg:col-span-2 space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent shrink-0" />
              <span>{t.footer.companyHeading}</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>
                <LocalizedLink to="/" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.home}</span>
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/about" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.about}</span>
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/services" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.services}</span>
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/pricing" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.pricing}</span>
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/portfolio" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.portfolio}</span>
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink to="/contact" className="hover:text-foreground">
                  <span className="footer-draw-link">{t.nav.contact}</span>
                </LocalizedLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Software Solutions (1 col on mobile, 3 cols on lg) */}
          <div className="col-span-2 min-[400px]:col-span-1 lg:col-span-3 space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground">
              {t.footer.servicesHeading}
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {(t.footer.servicesList || []).map((srv, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-accent/70 shrink-0" />
                  <LocalizedLink to="/services" className="hover:text-foreground truncate">
                    <span className="footer-draw-link">{srv}</span>
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Tech Badges (Full width on mobile, 3 cols on lg) */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold tracking-tight text-foreground">
              {t.footer.contactHeading}
            </h4>

            <ul className="space-y-2 text-xs text-muted-foreground">
              {/* Mail Icon Side-by-Side */}
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                <a href="mailto:info@devaura.tech" className="hover:text-foreground truncate">
                  <span className="footer-draw-link font-medium">info@devaura.tech</span>
                </a>
              </li>

              {/* Phone Icon Side-by-Side */}
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-accent shrink-0" />
                <a href="tel:+201062437507" dir="ltr" className="hover:text-foreground font-mono text-[11px] sm:text-xs">
                  <span dir="ltr" className="footer-draw-link font-medium">+201062437507</span>
                </a>
              </li>

              {/* Location Icon Side-by-Side */}
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                <span className="truncate">{t.footer.locations}</span>
              </li>
            </ul>

            {/* Tech Badges */}
            <div className="pt-1">
              <p className="text-[10px] font-semibold text-muted-foreground mb-1.5">
                {t.footer.techHeading}:
              </p>
              <div className="flex flex-wrap gap-1">
                {techStackList.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border/80 bg-surface-2/70 px-1.5 py-0.5 text-[9px] font-mono text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-8 pt-4 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-muted-foreground relative z-10">
          <p>© {new Date().getFullYear()} {t.meta.siteName}. {t.footer.rights}</p>

          {/* Live System Operational Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-semibold text-emerald-400 backdrop-blur shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{lang === "ar" ? "كافة أنظمة العملاء تعمل بكفاءة (99.98% SLA)" : "All Client Systems Operational (99.98% SLA)"}</span>
          </div>

          <LocalizedLink to="/contact" className="hover:text-foreground shrink-0">
            <span className="footer-draw-link">{lang === "ar" ? "استشارة مجانية" : "Free Consultation"}</span>
          </LocalizedLink>
        </div>

      </div>
    </footer>
  );
}
