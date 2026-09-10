import { Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-context";
import { Instagram, Facebook } from "lucide-react";

export function SiteFooter() {
  const { t, lang } = useApp();

  return (
    <footer className="border-t border-border bg-surface/50 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-block">
            <img
              src={lang === "ar" ? "/logo-cropped-ar.png" : "/logo-cropped-en.png"}
              alt={lang === "ar" ? "ديف أورا تيك" : "DevAura Tech"}
              className="brand-logo-cropped h-9 md:h-10 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">
            {t.footer.companyHeading}
          </h4>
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
          <h4 className="text-sm font-semibold text-foreground">
            {t.footer.contactHeading}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a
                href="mailto:contact@devaura.pro"
                className="transition-colors hover:text-foreground"
              >
                contact@devaura.pro
              </a>
            </li>
            <li className="text-xs text-muted-foreground">
              {t.footer.locations}
            </li>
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
