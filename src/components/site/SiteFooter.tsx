import { Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-context";
import { getLogoPath, techStackList } from "@/lib/translations";
import { Instagram, Facebook, Phone, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";

export function SiteFooter() {
  const { t, lang, theme } = useApp();

  return (
    <footer className="border-t border-border/80 bg-surface/70 backdrop-blur-xl relative overflow-hidden">
      {/* Subtle ambient lighting effect */}
      <div className="aurora top-[-40%] start-[20%] h-96 w-96 bg-primary/10 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 pt-14 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 relative z-10">
          
          {/* Column 1: Brand & Overview (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block group">
              <img
                src={getLogoPath(lang, theme)}
                alt={lang === "ar" ? "ديف أورا تيك" : "DevAura Tech"}
                className="brand-logo-cropped h-11 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              {t.footer.tagline}
            </p>

            {/* Guarantee / NDA Badge */}
            <div className="inline-flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-2.5 backdrop-blur-sm">
              <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
              <div className="flex flex-col text-start">
                <span className="text-xs font-bold text-foreground">{t.footer.guaranteeTitle}</span>
                <span className="text-[11px] text-muted-foreground">{t.footer.guaranteeSub}</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.instagram.com/devaura_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DevAura Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent hover:scale-110 shadow-sm"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61594002371543"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DevAura Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent hover:scale-110 shadow-sm"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold tracking-tight text-foreground flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>{t.footer.companyHeading}</span>
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="footer-draw-link hover:text-foreground">
                  {t.footer.links?.home || t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-draw-link hover:text-foreground">
                  {t.footer.links?.about || t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer-draw-link hover:text-foreground">
                  {t.footer.links?.services || t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-draw-link hover:text-foreground">
                  {t.footer.links?.contact || t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Solutions (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold tracking-tight text-foreground">
              {t.footer.servicesHeading}
            </h4>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              {(t.footer.servicesList || []).map((srv, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                  <Link to="/services" className="footer-draw-link hover:text-foreground">
                    {srv}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Location (3 Cols) */}
          <div className="lg:col-span-3  space-y-4">
            <h4 className="text-sm font-bold tracking-tight text-foreground">
              {t.footer.contactHeading}
            </h4>
            
            <ul className="space-y-3 text-xs text-muted-foreground">
              <li >
                <a
                  href="mailto:info@devaura.tech"
                  className="footer-draw-link inline-flex items-center gap-2 text-foreground/90 font-medium"
                >
                  <Mail className="h-4 w-4  text-accent shrink-0" />
                  <span>info@devaura.tech</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+201062437507"
                  dir="ltr"
                  className="footer-draw-link inline-flex items-center gap-2 text-foreground/90 font-medium font-mono"
                >
                  <Phone className="h-4 w-4 text-accent shrink-0" />
                  <span>+201062437507</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="leading-relaxed">{t.footer.locations}</span>
              </li>
            </ul>

            {/* Tech Badges */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold text-muted-foreground mb-2">
                {t.footer.techHeading}:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {techStackList.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border/80 bg-surface-2/70 px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground relative z-10">
          <p>© {new Date().getFullYear()} {t.meta.siteName}. {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="footer-draw-link hover:text-foreground">
              {lang === "ar" ? "طلب استشارة مجانية" : "Request Free Consultation"}
            </Link>
            <Link to="/about" className="footer-draw-link hover:text-foreground">
              {lang === "ar" ? "الشروط والأمان" : "Terms & Security"}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
