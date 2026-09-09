import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { buttonClass } from "./Button";

const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-surface-2/80 py-2 text-center text-[10px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
        Now serving infrastructure teams across TN · UAE · KSA · EG · MA
      </div>

      <header className="sticky top-0 z-50 px-4 pt-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-surface/80 px-5 py-3 backdrop-blur-xl">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight">
              Devaura
            </span>
            <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">
              DevOps
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/contact" className={buttonClass("primary", "hidden px-5 py-2 sm:inline-flex")}>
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
          <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-surface p-4 md:hidden">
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
