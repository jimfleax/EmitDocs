/**
 * @file SpotlightCard.tsx
 * @description Pointer-reactive spotlight surface card modeled after ReactBits SpotlightCard.
 * @architecture Uses MotionValues + useMotionTemplate to update radial gradient without React state re-renders.
 */

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps
  extends React.ComponentPropsWithoutRef<typeof motion.div> {
  children: ReactNode;
  spotlightColor?: string;
  spotlightRadius?: number;
}

/**
 * @component SpotlightCard
 * @description Interactive card container that renders a subtle pointer-following radial glow on hover.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(37, 99, 235, 0.08)",
  spotlightRadius = 320,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-spotlightRadius);
  const mouseY = useMotionValue(-spotlightRadius);

  const background = useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!prefersReducedMotion && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
    onMouseMove?.(e);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setIsHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        onMouseLeave?.(e);
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm transition-colors duration-200 hover:border-slate-300 hover:shadow-md",
        className,
      )}
      {...rest}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background,
            opacity: isHovered ? 1 : 0,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
