/**
 * @file RotatingText.tsx
 * @description Animated cycling text primitive modeled after ReactBits RotatingText using Motion for React.
 * @architecture Splits phrases into characters/words, animates entry/exit via AnimatePresence, and supports hover pause and reduced motion.
 */

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
  type VariantLabels,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface RotatingTextRef {
  next: () => void;
  previous: () => void;
  jumpTo: (index: number) => void;
  reset: () => void;
}

export interface RotatingTextProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof motion.span>,
    "children" | "initial" | "animate" | "exit" | "transition"
  > {
  texts: string[];
  transition?: Transition;
  initial?: boolean | TargetAndTransition | VariantLabels;
  animate?: boolean | TargetAndTransition | VariantLabels;
  exit?: TargetAndTransition | VariantLabels;
  animatePresenceMode?: "sync" | "wait" | "popLayout";
  animatePresenceInitial?: boolean;
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | "random" | number;
  loop?: boolean;
  auto?: boolean;
  pauseOnHover?: boolean;
  splitBy?: "characters" | "words" | "lines" | string;
  onNext?: (index: number) => void;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
}

interface WordSegment {
  characters: string[];
  needsSpace: boolean;
}

function splitIntoCharacters(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (segment) => segment.segment);
  }
  return Array.from(text);
}

/**
 * @component RotatingText
 * @description Smoothly cycles through an array of strings with staggered character or word motion.
 */
export const RotatingText = forwardRef<RotatingTextRef, RotatingTextProps>(
  function RotatingText(
    {
      texts,
      transition = { type: "spring", damping: 26, stiffness: 320 },
      initial = { y: "100%", opacity: 0 },
      animate = { y: 0, opacity: 1 },
      exit = { y: "-120%", opacity: 0 },
      animatePresenceMode = "wait",
      animatePresenceInitial = false,
      rotationInterval = 2200,
      staggerDuration = 0.02,
      staggerFrom = "first",
      loop = true,
      auto = true,
      pauseOnHover = true,
      splitBy = "characters",
      onNext,
      mainClassName,
      splitLevelClassName,
      elementLevelClassName,
      className,
      onMouseEnter,
      onMouseLeave,
      ...rest
    },
    ref,
  ) {
    const prefersReducedMotion = useReducedMotion();
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const safeIndex =
      texts.length > 0 ? Math.min(currentTextIndex, texts.length - 1) : 0;

    const elements = useMemo<WordSegment[]>(() => {
      const currentText = texts[safeIndex] ?? "";
      if (splitBy === "characters") {
        const words = currentText.split(" ");
        return words.map((word, i) => ({
          characters: splitIntoCharacters(word),
          needsSpace: i !== words.length - 1,
        }));
      }
      if (splitBy === "words") {
        const words = currentText.split(" ");
        return words.map((word, i) => ({
          characters: [word],
          needsSpace: i !== words.length - 1,
        }));
      }
      if (splitBy === "lines") {
        const lines = currentText.split("\n");
        return lines.map((line, i) => ({
          characters: [line],
          needsSpace: i !== lines.length - 1,
        }));
      }
      const parts = currentText.split(splitBy);
      return parts.map((part, i) => ({
        characters: [part],
        needsSpace: i !== parts.length - 1,
      }));
    }, [texts, safeIndex, splitBy]);

    const getStaggerDelay = useCallback(
      (index: number, totalChars: number): number => {
        if (prefersReducedMotion || staggerDuration <= 0) return 0;
        if (staggerFrom === "first") return index * staggerDuration;
        if (staggerFrom === "last")
          return (totalChars - 1 - index) * staggerDuration;
        if (staggerFrom === "center") {
          const center = Math.floor(totalChars / 2);
          return Math.abs(center - index) * staggerDuration;
        }
        if (staggerFrom === "random") {
          const randomIndex = Math.floor(Math.random() * totalChars);
          return Math.abs(randomIndex - index) * staggerDuration;
        }
        return Math.abs(staggerFrom - index) * staggerDuration;
      },
      [prefersReducedMotion, staggerFrom, staggerDuration],
    );

    const handleIndexChange = useCallback(
      (newIndex: number) => {
        setCurrentTextIndex(newIndex);
        onNext?.(newIndex);
      },
      [onNext],
    );

    const next = useCallback(() => {
      if (texts.length <= 1) return;
      const nextIndex =
        safeIndex === texts.length - 1
          ? loop
            ? 0
            : safeIndex
          : safeIndex + 1;
      if (nextIndex !== safeIndex) {
        handleIndexChange(nextIndex);
      }
    }, [safeIndex, texts.length, loop, handleIndexChange]);

    const previous = useCallback(() => {
      if (texts.length <= 1) return;
      const prevIndex =
        safeIndex === 0
          ? loop
            ? texts.length - 1
            : safeIndex
          : safeIndex - 1;
      if (prevIndex !== safeIndex) {
        handleIndexChange(prevIndex);
      }
    }, [safeIndex, texts.length, loop, handleIndexChange]);

    const jumpTo = useCallback(
      (index: number) => {
        if (texts.length === 0) return;
        const validIndex = Math.max(0, Math.min(index, texts.length - 1));
        if (validIndex !== safeIndex) {
          handleIndexChange(validIndex);
        }
      },
      [texts.length, safeIndex, handleIndexChange],
    );

    const reset = useCallback(() => {
      if (safeIndex !== 0) {
        handleIndexChange(0);
      }
    }, [safeIndex, handleIndexChange]);

    useImperativeHandle(
      ref,
      () => ({
        next,
        previous,
        jumpTo,
        reset,
      }),
      [next, previous, jumpTo, reset],
    );

    useEffect(() => {
      if (!auto || texts.length <= 1) return;
      if (pauseOnHover && isHovered) return;
      const intervalId = window.setInterval(next, rotationInterval);
      return () => window.clearInterval(intervalId);
    }, [next, rotationInterval, auto, pauseOnHover, isHovered, texts.length]);

    const effectiveInitial = prefersReducedMotion ? { opacity: 0 } : initial;
    const effectiveAnimate = prefersReducedMotion ? { opacity: 1 } : animate;
    const effectiveExit = prefersReducedMotion ? { opacity: 0 } : exit;
    const effectiveTransition = prefersReducedMotion
      ? { duration: 0.18 }
      : transition;

    return (
      <motion.span
        className={cn(
          "relative inline-flex flex-wrap whitespace-pre-wrap items-center",
          mainClassName,
          className,
        )}
        onMouseEnter={(e) => {
          setIsHovered(true);
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setIsHovered(false);
          onMouseLeave?.(e);
        }}
        {...rest}
      >
        <span className="sr-only">{texts[safeIndex] ?? ""}</span>
        <AnimatePresence
          mode={animatePresenceMode}
          initial={animatePresenceInitial}
        >
          <motion.span
            key={safeIndex}
            className={cn(
              splitBy === "lines"
                ? "flex flex-col w-full"
                : "inline-flex flex-wrap whitespace-pre-wrap relative",
            )}
            layout={!prefersReducedMotion}
            aria-hidden="true"
          >
            {elements.map((wordObj, wordIndex, array) => {
              const previousCharsCount = array
                .slice(0, wordIndex)
                .reduce((sum, word) => sum + word.characters.length, 0);
              const totalChars = array.reduce(
                (sum, word) => sum + word.characters.length,
                0,
              );

              return (
                <span
                  key={`${wordIndex}-${wordObj.characters.join("")}`}
                  className={cn(
                    "inline-flex overflow-hidden",
                    splitLevelClassName,
                  )}
                >
                  {wordObj.characters.map((char, charIndex) => (
                    <motion.span
                      key={charIndex}
                      initial={effectiveInitial}
                      animate={effectiveAnimate}
                      exit={effectiveExit}
                      transition={{
                        ...effectiveTransition,
                        delay: getStaggerDelay(
                          previousCharsCount + charIndex,
                          totalChars,
                        ),
                      }}
                      className={cn(
                        "inline-block",
                        elementLevelClassName,
                      )}
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wordObj.needsSpace && (
                    <span className="whitespace-pre"> </span>
                  )}
                </span>
              );
            })}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    );
  },
);
