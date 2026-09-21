import { Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-context";
import { getLogoPath } from "@/lib/translations";
import { Instagram, Facebook, Phone } from "lucide-react";

export function SiteFooter() {
  const { t, lang, theme } = useApp();

  return (
    <footer className="border-t border-border bg-surface/50 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-block group">
            <img
              src={getLogoPath(lang, theme)}
              alt={lang === "ar" ? "ديف أورا تيك" : "DevAura Tech"}
              className="brand-logo-cropped h-11 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">{t.footer.companyHeading}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-foreground">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-foreground">
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/services" className="transition-colors hover:text-foreground">
                {t.nav.services}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-foreground">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">{t.footer.contactHeading}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a
                href="mailto:info@devaura.tech"
                className="transition-colors hover:text-foreground"
              >
                info@devaura.tech
              </a>
            </li>
            <li>
              <a
                href="tel:+201062437507"
                dir="ltr"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground font-mono text-xs"
              >
                <Phone className="h-3.5 w-3.5 text-accent" />
                <span>+20 106 243 7507</span>
              </a>
            </li>
            <li className="text-xs text-muted-foreground">{t.footer.locations}</li>
          </ul>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.instagram.com/devaura_tech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DevAura Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent hover:scale-110"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61594002371543"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DevAura Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2 hover:text-accent hover:scale-110"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t.meta.siteName}. {t.footer.rights}
      </div>
    </footer>
  );
}
