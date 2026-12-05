import type { ReactNode } from "react";
import { LocalizedLink } from "./LocalizedLink";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary/90 hover:bg-primary text-primary-foreground border border-primary/30 shadow-md shadow-primary/10 hover:-translate-y-0.5 hover:shadow-primary/20 transition-all duration-300",
  outline:
    "border border-border/80 bg-surface/80 text-foreground backdrop-blur-md hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-2 transition-all duration-300 shadow-sm",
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
    <LocalizedLink to={to} className={cn(base, variants[variant], className)}>
      {children}
    </LocalizedLink>
  );
}

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
