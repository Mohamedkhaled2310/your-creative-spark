import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * DevAura "D" mark as an inline vector — razor sharp on every screen density,
 * works in light & dark themes without CSS filter hacks.
 */
export function BrandMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const d = `dg-${uid}`;
  const f = `fd-${uid}`;
  const b = `bg-${uid}`;
  const c = `cg-${uid}`;

  return (
    <svg
      viewBox="0 0 330 262"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={d} x1="110" y1="252" x2="318" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1557F2" />
          <stop offset="0.5" stopColor="#2B8AF7" />
          <stop offset="1" stopColor="#5FD0FF" />
        </linearGradient>
        <linearGradient id={f} x1="0" y1="106" x2="0" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0A2A80" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0A2A80" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={b} x1="10" y1="0" x2="132" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4FD8F0" />
          <stop offset="1" stopColor="#2A86EE" />
        </linearGradient>
        <linearGradient id={c} x1="160" y1="0" x2="262" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3FA6F0" />
          <stop offset="1" stopColor="#58C8F5" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${d})`}
        d="M106 12 H212 C272 12 318 64 318 131 C318 198 272 250 212 250 H108 L156 204 H210 C252 204 285 174 285 134 V106 H313 C296 76 258 56 210 56 H151 Z"
      />
      <path fill={`url(#${f})`} d="M285 106 H313 C316 114 318 122 318 131 V150 H285 Z" />
      <g fill={`url(#${b})`}>
        <rect x="11" y="84" width="14" height="9" rx="3" fill="#5FE6E2" />
        <rect x="38" y="84" width="81" height="9" rx="4.5" />
        <rect x="16" y="110" width="60" height="9" rx="4.5" />
        <rect x="92" y="110" width="40" height="9" rx="4.5" />
        <rect x="11" y="134" width="121" height="9" rx="4.5" />
        <circle cx="33" cy="164" r="3.5" />
        <rect x="49" y="159" width="80" height="9" rx="4.5" />
        <rect x="77" y="184" width="42" height="9" rx="4.5" />
      </g>
      <g
        fill="none"
        stroke={`url(#${c})`}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M187 112 L164 132 L187 152" />
        <path d="M222 98 L199 166" />
        <path d="M236 112 L259 132 L236 152" />
      </g>
    </svg>
  );
}

/** Full logo: mark + wordmark. Follows the page direction (mark sits at the start side). */
export function BrandLogo({
  lang,
  className,
  markClassName,
  textClassName,
}: {
  lang: "ar" | "en";
  className?: string;
  markClassName?: string;
  textClassName?: string;
}) {
  const name = lang === "ar" ? "ديڤ أورا تك" : "DevAura Tech";
  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <BrandMark className={cn("h-8 w-auto shrink-0", markClassName)} />
      <span
        className={cn(
          "font-display font-extrabold leading-none tracking-tight text-foreground whitespace-nowrap",
          textClassName,
        )}
      >
        {name}
      </span>
    </span>
  );
}
