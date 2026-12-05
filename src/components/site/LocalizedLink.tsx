import { forwardRef, type ComponentProps } from "react";
import { Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-context";

type LinkProps = ComponentProps<typeof Link>;

/**
 * Internal link that keeps the current language: `to="/services"` renders
 * `/services` in Arabic and `/en/services` in English (real <a href>, crawlable).
 */
export const LocalizedLink = forwardRef<HTMLAnchorElement, Omit<LinkProps, "to"> & { to: string }>(
  function LocalizedLink({ to, ...props }, ref) {
    const { lp } = useApp();
    return <Link ref={ref} {...(props as LinkProps)} to={lp(to) as never} />;
  },
);
