import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
}

export function CountUp({ value, duration = 1800, className }: CountUpProps) {
  // Start with the real value so SSR / crawlers / no-JS see the actual number;
  // the count-up animation replays from 0 once the element scrolls into view.
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Extract prefix, number, and suffix
    // Example: "+100" -> prefix: "+", num: 100, suffix: ""
    // Example: "95%+" -> prefix: "", num: 95, suffix: "%+"
    // Example: "+95%" -> prefix: "+", num: 95, suffix: "%"
    const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix = "", numStr = "0", suffix = ""] = match;
    const target = parseFloat(numStr);
    const isFloat = numStr.includes(".");
    const decimals = isFloat ? numStr.split(".")[1]?.length || 1 : 0;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const startTime = performance.now();

          const updateNumber = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function: easeOutExpo
            const easeProgress =
              progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const current = target * easeProgress;
            const formatted = isFloat
              ? current.toFixed(decimals)
              : Math.floor(current).toString();

            setDisplayValue(`${prefix}${formatted}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(updateNumber);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(updateNumber);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [value, duration, hasAnimated]);

  return (
    <span ref={elementRef} className={className}>
      {hasAnimated ? displayValue : value}
    </span>
  );
}

