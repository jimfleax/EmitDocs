/**
 * @file CountUp.tsx
 * @description Viewport-triggered animated number counter modeled after ReactBits CountUp using Motion springs.
 * @architecture Drives DOM textContent directly from useSpring change events to avoid React re-renders per frame.
 */

import { useCallback, useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  separator?: string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * @component CountUp
 * @description Smoothly animates a numeric metric when scrolled into view, honoring reduced motion preferences.
 */
export function CountUp({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 1.4,
  separator = ",",
  prefix = "",
  suffix = "",
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const initialValue = direction === "down" ? to : from;
  const targetValue = direction === "down" ? from : to;

  const motionValue = useMotionValue(
    prefersReducedMotion ? targetValue : initialValue,
  );
  const damping = 20 + 40 * (1 / Math.max(duration, 0.25));
  const stiffness = 100 * (1 / Math.max(duration, 0.25));
  const springValue = useSpring(motionValue, { damping, stiffness });

  const getDecimalPlaces = (num: number): number => {
    const str = num.toString();
    if (str.includes(".")) {
      const decimals = str.split(".")[1];
      if (decimals && Number.parseInt(decimals, 10) !== 0) {
        return decimals.length;
      }
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest: number): string => {
      const options: Intl.NumberFormatOptions = {
        useGrouping: Boolean(separator),
        minimumFractionDigits: maxDecimals,
        maximumFractionDigits: maxDecimals,
      };
      const formatted = Intl.NumberFormat("en-US", options).format(latest);
      const withSeparator = separator
        ? formatted.replace(/,/g, separator)
        : formatted;
      return `${prefix}${withSeparator}${suffix}`;
    },
    [maxDecimals, prefix, separator, suffix],
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(
        prefersReducedMotion ? targetValue : initialValue,
      );
    }
  }, [formatValue, initialValue, targetValue, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      motionValue.set(targetValue);
      return;
    }
    if (!isInView) return;

    const timeoutId = window.setTimeout(() => {
      motionValue.set(targetValue);
    }, delay * 1000);

    return () => window.clearTimeout(timeoutId);
  }, [isInView, delay, motionValue, targetValue, prefersReducedMotion]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest);
      }
    });
    return () => unsubscribe();
  }, [springValue, formatValue]);

  return (
    <span ref={ref} className={className}>
      {formatValue(prefersReducedMotion ? targetValue : initialValue)}
    </span>
  );
}
