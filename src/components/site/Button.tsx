import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground glow-ring hover:-translate-y-0.5 hover:brightness-110",
  outline:
    "border border-border bg-surface/60 text-foreground hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface-2",
  ghost:
    "text-muted-foreground hover:text-foreground after:absolute after:bottom-1.5 after:left-6 after:h-px after:w-[calc(100%-3rem)] after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100",
};

export function CtaLink({
  to,
  children,
  variant = "primary",
  className,
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link to={to} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
