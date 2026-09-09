import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground glow-ring hover:brightness-110 hover:-translate-y-0.5",
  outline:
    "border border-border bg-surface/60 text-foreground hover:bg-surface-2 hover:-translate-y-0.5",
  ghost: "text-muted-foreground hover:text-foreground",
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
