import React, { useRef, useState } from "react";

interface MagneticProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

export function Magnetic({ children, intensity = 4, className = "" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();

    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    // Subtle 4px max displacement
    const factor = 0.15;
    const x = Math.max(-intensity, Math.min(intensity, middleX * factor));
    const y = Math.max(-intensity, Math.min(intensity, middleY * factor));

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition:
          position.x === 0 && position.y === 0
            ? "transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
            : "transform 0.12s ease-out",
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

