import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LocalizedLink } from "./LocalizedLink";
import { buttonClass } from "./Button";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/app-context";
import { BrandLogo } from "./BrandLogo";
import { Sun, Moon, Globe, Menu, X, ArrowRight, ArrowLeft } from "lucide-react";

export function SiteHeader() {
  const { lang, dir, theme, t, toggleTheme, altLangPath } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, to: "/" },
    { label: t.nav.about, to: "/about" },
    { label: t.nav.services, to: "/services" },
    { label: t.nav.pricing, to: "/pricing" },
    { label: t.nav.portfolio, to: "/portfolio" },
    { label: t.nav.contact, to: "/contact" },
  ];

  const [tickerLead, ...tickerServices] = t.ticker.split(" · ");

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full bg-background/85 backdrop-blur-xl transition-all duration-300 border-b border-border/40 shadow-sm">
      {/* Top Banner Ticker */}
      <div className="mask-fade-x w-full overflow-hidden border-b border-border/60 bg-surface-2/70 py-1.5">
        <p className="eyebrow !font-sans text-center text-[11px] font-bold text-muted-foreground px-4 whitespace-nowrap">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-success me-2 align-middle" />
          {/* على الموبايل نعرض الخدمات فقط عشان الشريط يفضل سطر واحد */}
          <span className="hidden sm:inline">{tickerLead} · </span>
          {tickerServices.join(" · ")}
        </p>
      </div>

      {/* Main Navbar */}
      <div className="px-2 sm:px-4 py-2 sm:py-2.5">
        <div
          className={cn(
            "mx-auto flex items-center justify-between rounded-full border border-border px-3 sm:px-6 backdrop-blur-xl transition-all duration-300 min-w-0 max-w-full",
            scrolled
              ? "max-w-5xl bg-surface/95 py-2 shadow-xl border-border/80"
              : "max-w-6xl bg-surface/85 py-2.5 sm:py-3",
          )}
        >
          {/* Logo */}
          <LocalizedLink
            to="/"
            aria-label={lang === "ar" ? "ديڤ أورا تك - الصفحة الرئيسية" : "DevAura Tech - Home"}
            className="flex shrink min-w-0 items-center me-1 sm:me-0"
          >
            <BrandLogo
              lang={lang}
              markClassName="h-7 sm:h-8 md:h-9"
              textClassName="text-base sm:text-lg md:text-xl"
            />
          </LocalizedLink>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-4 lg:gap-6 lg:flex">
            {navItems.map((item) => (
              <LocalizedLink
                key={item.to}
                to={item.to}
                className="relative text-xs lg:text-sm font-bold whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-foreground after:scale-x-100" }}
              >
                {item.label}
              </LocalizedLink>
            ))}
          </nav>

          {/* Right Action Tools: Language, Theme & CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Language Switcher */}
            <Link
              to={altLangPath() as never}
              hrefLang={lang === "ar" ? "en" : "ar"}
              aria-label={lang === "ar" ? "Switch to English" : "التحويل إلى العربية"}
              className="flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-full border border-border bg-surface/70 px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold whitespace-nowrap text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2"
              title={lang === "ar" ? "Switch to English" : "التحويل إلى العربية"}
            >
              <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent shrink-0" />
              <span>{lang === "ar" ? "EN" : "عربي"}</span>
            </Link>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-7.5 w-7.5 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface/70 text-foreground transition-all duration-200 hover:border-primary/50 hover:bg-surface-2"
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-warning" />
              ) : (
                <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
              )}
            </button>

            {/* Primary CTA button */}
            <LocalizedLink
              to="/contact"
              className={buttonClass("primary", "hidden shrink-0 whitespace-nowrap px-4 py-2 text-xs font-bold sm:inline-flex")}
            >
              <span>{t.nav.cta}</span>
              {dir === "rtl" ? (
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              )}
            </LocalizedLink>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex h-7.5 w-7.5 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface/70 p-1.5 text-foreground transition-colors hover:bg-surface-2 lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {open ? (
          <div className="mx-auto mt-2 max-w-4xl animate-[fade-up_0.25s_ease-out] rounded-2xl border border-border bg-surface/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <LocalizedLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-bold text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "bg-surface-2 text-foreground" }}
                >
                  {item.label}
                </LocalizedLink>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <Link
                  to={altLangPath() as never}
                  hrefLang={lang === "ar" ? "en" : "ar"}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-surface-2"
                >
                  <Globe className="h-4 w-4 text-accent" />
                  <span>{lang === "ar" ? "English" : "العربية"}</span>
                </Link>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-surface-2"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-4 w-4 text-warning" />
                      <span>{lang === "ar" ? "الوضع المضيء" : "Light Mode"}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-primary" />
                      <span>{lang === "ar" ? "الوضع الليلي" : "Dark Mode"}</span>
                    </>
                  )}
                </button>
              </div>

              <LocalizedLink
                to="/contact"
                onClick={() => setOpen(false)}
                className={buttonClass("primary", "w-full justify-center py-2.5 text-xs")}
              >
                <span>{t.nav.cta}</span>
              </LocalizedLink>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
