import { Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-context";

export function SiteFooter() {
  const { t, lang } = useApp();

  return (
    <footer className="border-t border-border bg-surface/50 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-block">
            <img
              src="/logo-full.png"
              alt="DevAura Tech"
              className="brand-logo-full h-24 w-auto object-contain"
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
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t.meta.siteName}. {t.footer.rights}
      </div>
    </footer>
  );
}
