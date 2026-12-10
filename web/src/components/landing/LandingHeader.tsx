/**
 * @file LandingHeader.tsx
 * @description Fixed public navigation header for the EmitDocs homepage.
 * @architecture Supports smooth scroll anchor links with shared layoutId hover pill, AnimatePresence mobile drawer, and dynamic auth state.
 * @agent_note Features sticky frosted-glass header with mobile drawer toggle and auth routing buttons.
 */

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, House, List, X } from "@phosphor-icons/react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "How It Works" },
  { href: "#trust", label: "Privacy & Trust" },
] as const;

/**
 * @component LandingHeader
 * @description Sticky header navigation bar with product anchor links and authentication action buttons.
 */
export function LandingHeader() {
  const { data: session } = authClient.useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-xl border-b border-slate-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Wordmark */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="p-1.5 rounded-xl bg-white border border-slate-200/90 shadow-sm flex-none group-hover:scale-105 group-hover:border-blue-400/80 transition-all duration-200">
              <img
                src="/favicon.svg"
                alt="EmitDocs"
                className="w-7 h-7 rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 leading-none">
                Emit<span className="text-blue-600">Docs</span>
              </span>
              <span className="text-[10px] font-mono font-medium text-slate-400 tracking-wider uppercase mt-0.5 hidden sm:block">
                Document Automation
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-slate-600"
        >
          {NAV_LINKS.map((item) => {
            const isHovered = hoveredHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className="relative px-3.5 py-2 rounded-xl hover:text-blue-600 transition-colors cursor-pointer"
              >
                {isHovered && !prefersReducedMotion && (
                  <motion.span
                    layoutId="landing-header-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-blue-50/80 border border-blue-100/80 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Auth Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {session?.user ? (
            <Button
              asChild
              className="rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm px-5 h-10 transition-all active:scale-[0.98]"
            >
              <Link to="/app" className="flex items-center gap-2">
                <House size={16} weight="bold" />
                <span>Open Dashboard</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              className="rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm px-5 h-10 transition-all active:scale-[0.98]"
            >
              <Link to="/sign-in" className="flex items-center gap-2">
                <span>Sign In</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
            </Button>
          )}
        </div>

        {/* Mobile Menu Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          {session?.user ? (
            <Button
              asChild
              className="rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3.5 h-9"
            >
              <Link to="/app">Dashboard</Link>
            </Button>
          ) : (
            <Button
              asChild
              className="rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3.5 h-9"
            >
              <Link to="/sign-in">Sign In</Link>
            </Button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={20} weight="bold" />
            ) : (
              <List size={20} weight="bold" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { height: "auto", opacity: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl shadow-lg"
          >
            <div className="px-4 py-5 space-y-3">
              <nav className="flex flex-col space-y-1.5 text-sm font-semibold text-slate-700">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  to="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-500 font-medium"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-500 font-medium"
                >
                  Terms of Service
                </Link>
              </nav>
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                {session?.user ? (
                  <Button
                    asChild
                    className="w-full justify-center rounded-xl bg-blue-600 text-white font-semibold"
                  >
                    <Link to="/app" onClick={() => setMobileMenuOpen(false)}>
                      Open Dashboard
                    </Link>
                  </Button>
                ) : (
                  <Button
                    asChild
                    className="w-full justify-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    <Link to="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
