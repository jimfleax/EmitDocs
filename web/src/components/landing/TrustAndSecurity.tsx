/**
 * @file TrustAndSecurity.tsx
 * @description Enterprise security, data privacy, and zero-model-training compliance overview.
 * @architecture Asymmetric 2-column split: anchored privacy pitch + interactive 24h/7d/30d retention selector on left, hairline-divided trust rows on right.
 * @agent_note Details technical guarantees including strict short-lived TTLs, log sanitization, and zero AI training.
 */

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  LockKey,
  Database,
  Trash,
  FileText,
  ArrowRight,
  EyeSlash,
  CheckCircle,
  Clock,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";

interface RetentionPreset {
  id: "24h" | "7d" | "30d";
  label: string;
  headline: string;
  detail: string;
}

const RETENTION_PRESETS: RetentionPreset[] = [
  {
    id: "24h",
    label: "24 Hours",
    headline: "Maximum privacy for sensitive batches",
    detail:
      "Download links deactivate and all generated files + recipient records purge permanently 24 hours after approval.",
  },
  {
    id: "7d",
    label: "7 Days",
    headline: "Ideal for workshops & event check-ins",
    detail:
      "Gives attendees one full week to claim their certificates before links lock and files are erased.",
  },
  {
    id: "30d",
    label: "30 Days",
    headline: "Extended window for large cohorts",
    detail:
      "Supports multi-week graduation or HR onboarding cycles, followed by automatic permanent deletion.",
  },
];

const SECURITY_PILLARS = [
  {
    icon: <EyeSlash size={20} weight="bold" className="text-blue-600" />,
    iconBg: "bg-blue-50 border-blue-100",
    title: "Never Used to Train AI",
    description:
      "Your PDF designs, logos, fonts, and recipient lists are never used to train, retrain, or fine-tune AI models—ever.",
    badge: "Your Data Stays Yours",
  },
  {
    icon: <Database size={20} weight="bold" className="text-purple-600" />,
    iconBg: "bg-purple-50 border-purple-100",
    title: "No Sensitive Data in Logs",
    description:
      "Recipient names, spreadsheet details, and private download links are automatically stripped out of our system logs so personal details stay private.",
    badge: "Privacy Protected",
  },
  {
    icon: <Trash size={20} weight="bold" className="text-rose-600" />,
    iconBg: "bg-rose-50 border-rose-100",
    title: "Automatic File Cleanup",
    description:
      "Choose a 24-hour, 7-day, or 30-day retention window for every batch. Once time expires, download links turn off and files are permanently deleted.",
    badge: "Auto-Delete",
  },
  {
    icon: <LockKey size={20} weight="bold" className="text-emerald-600" />,
    iconBg: "bg-emerald-50 border-emerald-100",
    title: "GDPR & Privacy Compliant",
    description:
      "Built around GDPR and CCPA privacy standards. We never sell personal information or share your data with advertisers.",
    badge: "Never Sold",
  },
];

/**
 * @component TrustAndSecurity
 * @description Asymmetric split layout summarizing privacy commitments, interactive retention presets, and compliance safeguards.
 */
export function TrustAndSecurity() {
  const [selectedPresetId, setSelectedPresetId] =
    useState<RetentionPreset["id"]>("7d");
  const prefersReducedMotion = useReducedMotion();

  const activePreset =
    RETENTION_PRESETS.find((preset) => preset.id === selectedPresetId) ??
    RETENTION_PRESETS[1];

  return (
    <section
      id="trust"
      className="py-14 sm:py-20 lg:py-24 relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Anchored Privacy Narrative & Interactive Retention Preview */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
            }
            whileInView={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
          >
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200/80 px-2.5 py-1 rounded-lg">
                Privacy &amp; Trust
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Privacy built in. <br />
                <span className="text-blue-600">Your data stays yours.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Schools, event teams, and businesses trust us with personal
                records. EmitDocs keeps your workspace private, deletes old
                files automatically, and never sells your information.
              </p>
            </div>

            {/* Interactive Retention Selector Widget */}
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/90 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Clock size={15} weight="bold" className="text-blue-600" />
                  <span>Preview Auto-Delete Window</span>
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  Configurable Per Batch
                </span>
              </div>

              {/* Segmented Pills with shared layoutId */}
              <div
                role="tablist"
                aria-label="Retention window options"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white border border-slate-200/90"
              >
                {RETENTION_PRESETS.map((preset) => {
                  const isActive = preset.id === selectedPresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`relative py-2 px-2 rounded-lg text-xs font-mono font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        isActive
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="trust-retention-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-lg bg-blue-600 shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Preset Detail */}
              <div className="min-h-[76px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreset.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 5 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -5 }
                    }
                    transition={{ duration: 0.18 }}
                    className="space-y-1"
                  >
                    <p className="text-xs font-bold text-slate-900">
                      {activePreset.headline}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activePreset.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Policy Link */}
            <div className="flex justify-center lg:justify-start">
              <Link
                to="/privacy"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all group"
              >
                <FileText size={15} weight="bold" />
                <span>Read Plain-Language Privacy Policy</span>
                <ArrowRight
                  size={13}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Hairline-Divided Trust Guarantees */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm divide-y divide-slate-100 overflow-hidden">
            {SECURITY_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                }
                whileInView={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-5 sm:p-6 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${pillar.iconBg}`}
                >
                  {pillar.icon}
                </div>

                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/70">
                      {pillar.badge}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="pt-1 flex items-center text-xs text-slate-500 font-medium">
                    <CheckCircle
                      size={14}
                      weight="fill"
                      className="text-emerald-500 mr-1.5"
                    />
                    <span>Backed by our Privacy Policy</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
