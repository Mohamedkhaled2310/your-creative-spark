import React from "react";

interface BorderBeamProps {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

export function BorderBeam({
  className = "",
  duration = 12,
  colorFrom = "oklch(0.78 0.165 215 / 0.75)", // DevAura Accent Cyan
  colorTo = "oklch(0.6 0.23 250 / 0.15)", // DevAura Primary Royal Blue
}: BorderBeamProps) {
  return (
    <div
      className={`pointer-events-none absolute -inset-[1px] rounded-[inherit] p-[1.5px] overflow-hidden z-10 ${className}`}
      style={{
        mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[-150%] animate-[spin_12s_linear_infinite]"
        style={{
          animationDuration: `${duration}s`,
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 300deg, ${colorTo} 330deg, ${colorFrom} 360deg)`,
        }}
      />
    </div>
  );
}

