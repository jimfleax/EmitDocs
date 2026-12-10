/**
 * @file HeroSection.tsx
 * @description Full-viewport (100vh) hero section featuring value proposition, RotatingText use-case pill, auth-aware CTAs, and interactive pipeline illustration.
 * @architecture Clean SaaS typographic hierarchy with architectural dot-grid backdrop, LayoutGroup RotatingText badge, and SpotlightCard visual.
 * @agent_note Connects directly with Better Auth session state to alter primary CTA between Sign In and Dashboard.
 */

import { Link } from "@tanstack/react-router";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  House,
} from "@phosphor-icons/react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { RotatingText } from "@/components/ui/RotatingText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { HeroPipelineIllustration } from "./LandingIllustrations";

const USE_CASE_LABELS = [
  "Event Certificates",
  "Workshop Passes",
  "Offer Letters",
  "Invoices",
  "Member Cards",
];

/**
 * @component HeroSection
 * @description Full-viewport hero billboard highlighting EmitDocs's core proposition and interactive pipeline schematic.
 */
export function HeroSection() {
  const { data: session } = authClient.useSession();
  const prefersReducedMotion = useReducedMotion();

  const enterInitial = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 };
  const enterAnimate = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-center py-10 sm:py-14 lg:py-16 overflow-hidden border-b border-slate-100">
      {/* Subtle Architectural Dot-Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_55%,transparent_100%)] -z-20"
      />

      {/* Subtle Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[760px] h-[420px] rounded-full bg-blue-400/12 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-10 w-[440px] h-[320px] rounded-full bg-indigo-400/10 blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Narrative, Rotating Use-Case Pill, CTAs & Trust Highlights */}
          <motion.div
            initial={enterInitial}
            animate={enterAnimate}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left"
          >
            {/* Master Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold tracking-tight text-slate-900 leading-[1.06]">
              One template. <br />
              Every recipient. <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 bg-clip-text text-transparent">
                Ready to go.
              </span>
            </h1>

            {/* Clear Value Proposition Subheadline */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              Turn any PDF design and spreadsheet into thousands of personalized
              documents in minutes. Preview every draft, auto-fit long names so
              nothing gets cut off, and download everything in one click.
            </p>

            {/* Ideal Use Cases with ReactBits RotatingText */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm text-slate-600 pt-0.5">
              <span className="font-semibold text-slate-700">Great for</span>
              <LayoutGroup id="hero-use-case-pill">
                <motion.span
                  layout={!prefersReducedMotion}
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="inline-flex items-center px-3 py-1 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/90 font-semibold text-xs sm:text-sm shadow-sm overflow-hidden"
                >
                  <RotatingText
                    texts={USE_CASE_LABELS}
                    rotationInterval={2200}
                    staggerFrom="first"
                    staggerDuration={0.018}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-120%", opacity: 0 }}
                    transition={{ type: "spring", damping: 26, stiffness: 320 }}
                    splitLevelClassName="overflow-hidden"
                    pauseOnHover
                  />
                </motion.span>
              </LayoutGroup>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1">
              {session?.user ? (
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-[0_10px_25px_-8px_rgba(37,99,235,0.4)] transition-all active:scale-[0.98]"
                >
                  <Link to="/app" className="flex items-center gap-2 group">
                    <House size={18} weight="bold" />
                    <span>Continue to Your Dashboard</span>
                    <ArrowRight
                      size={16}
                      weight="bold"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto h-12 px-7 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-[0_10px_25px_-8px_rgba(37,99,235,0.4)] transition-all active:scale-[0.98]"
                  >
                    <Link to="/sign-in" className="flex items-center gap-2 group">
                      <span>Start Issuing Free</span>
                      <ArrowRight
                        size={16}
                        weight="bold"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto h-12 px-6 rounded-2xl border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900 font-semibold text-sm transition-all"
                  >
                    <a href="#workflow" className="flex items-center gap-2">
                      <span>See How It Works</span>
                    </a>
                  </Button>
                </>
              )}
            </div>

            {/* Trust Highlights */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle
                  size={15}
                  weight="fill"
                  className="text-emerald-500"
                />
                <span>No credit card required</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck
                  size={15}
                  weight="fill"
                  className="text-blue-600"
                />
                <span>Never used to train AI</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle
                  size={15}
                  weight="fill"
                  className="text-emerald-500"
                />
                <span>What you preview is what you get</span>
              </span>
            </div>
          </motion.div>

          {/* Right: Interactive Architectural Pipeline Schematic */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <SpotlightCard
              spotlightColor="rgba(37, 99, 235, 0.09)"
              spotlightRadius={360}
              className="w-full max-w-md lg:max-w-none rounded-3xl bg-slate-50/80 border-slate-200/90 p-4 sm:p-6 shadow-sm"
            >
              <HeroPipelineIllustration />
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
