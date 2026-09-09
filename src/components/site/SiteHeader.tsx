import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { buttonClass } from "./Button";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="mask-fade-x w-full overflow-hidden border-b border-border bg-surface-2/60 py-2">
        <p className="eyebrow text-center">
          Now serving infrastructure teams across TN · UAE · KSA · EG · MA
        </p>
      </div>

      <header className="sticky top-0 z-50 px-4 pt-4">
        <div
          className={cn(
            "mx-auto flex items-center justify-between rounded-full border border-border px-5 backdrop-blur-xl transition-all duration-500",
            scrolled
              ? "max-w-4xl bg-surface/90 py-2.5 shadow-[0_20px_50px_-35px_oklch(0_0_0/1)]"
              : "max-w-6xl bg-surface/60 py-3.5",
          )}
        >
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 font-display text-sm font-bold text-accent transition-transform duration-300 group-hover:rotate-6">
              D
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight">
                Devaura
              </span>
              <span className="eyebrow text-[8px]">DevOps</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative text-sm text-muted-foreground transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-foreground hover:after:origin-left hover:after:scale-x-100"
                activeProps={{ className: "text-foreground after:scale-x-100" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={buttonClass("primary", "hidden px-5 py-2 sm:inline-flex")}
            >
              Book a free audit →
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="rounded-full border border-border p-2 md:hidden"
            >
              <span className="block h-0.5 w-4 bg-foreground" />
              <span className="mt-1 block h-0.5 w-4 bg-foreground" />
            </button>
          </div>
        </div>

        {open ? (
          <div className="mx-auto mt-2 max-w-6xl animate-[fade-up_0.35s_ease-out] rounded-2xl border border-border bg-surface p-4 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        ) : null}
      </header>
    </>
  );
}
