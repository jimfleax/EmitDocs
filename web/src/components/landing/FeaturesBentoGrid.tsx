/**
 * @file FeaturesBentoGrid.tsx
 * @description Asymmetric 4-column bento grid showcasing EmitDocs's core capabilities with SpotlightCard interactions and architectural schematics.
 * @architecture Responsive bento layout (1 col -> 2 col -> 4 col) pairing 2-col highlight cards with 1-col focused cards and semantic tags.
 * @agent_note Uses ReactBits-style SpotlightCard and Motion whileInView choreography with reduced-motion support.
 */

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FileText,
  Stack,
  SlidersHorizontal,
  LockKey,
  Lightning,
  ShieldCheck,
} from "@phosphor-icons/react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";
import {
  CoordinateFitIllustration,
  BatchIntakeIllustration,
  OverrideDiffIllustration,
  SnapshotSealIllustration,
  StreamingZipIllustration,
  RetentionPurgeIllustration,
} from "./LandingIllustrations";

interface FeatureCardItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  spanClass: string;
  isWide?: boolean;
  iconBg: string;
  tagBg: string;
  spotlightColor: string;
  icon: ReactNode;
  illustration: ReactNode;
}

const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "auto-fit",
    tag: "AUTO-FIT",
    title: "Smart Placement & Auto-Fit Text",
    description:
      "Place names, dates, and titles anywhere on your PDF—even across multiple pages. Long names automatically shrink to fit cleanly so nothing gets cut off.",
    spanClass: "md:col-span-2 lg:col-span-2",
    isWide: true,
    iconBg: "bg-blue-50 border-blue-100 text-blue-600",
    tagBg: "text-blue-700 bg-blue-50/90 border-blue-200/80",
    spotlightColor: "rgba(37, 99, 235, 0.09)",
    icon: <FileText size={19} weight="bold" />,
    illustration: <CoordinateFitIllustration />,
  },
  {
    id: "intake",
    tag: "INTAKE",
    title: "Automatic Spreadsheet Cleanup",
    description:
      "Upload Excel or CSV files with up to 5,000 rows in seconds. Duplicate entries or missing fields are set aside without holding up valid rows.",
    spanClass: "md:col-span-1 lg:col-span-1",
    iconBg: "bg-purple-50 border-purple-100 text-purple-600",
    tagBg: "text-purple-700 bg-purple-50/90 border-purple-200/80",
    spotlightColor: "rgba(147, 51, 234, 0.08)",
    icon: <Stack size={19} weight="bold" />,
    illustration: <BatchIntakeIllustration />,
  },
  {
    id: "overrides",
    tag: "DRAFT EDITS",
    title: "Fix Typos Without Touching Your File",
    description:
      "Spot a misspelled name or need a custom title for one guest? Edit any draft inside EmitDocs while keeping your spreadsheet untouched.",
    spanClass: "md:col-span-1 lg:col-span-1",
    iconBg: "bg-amber-50 border-amber-100 text-amber-600",
    tagBg: "text-amber-700 bg-amber-50/90 border-amber-200/80",
    spotlightColor: "rgba(217, 119, 6, 0.08)",
    icon: <SlidersHorizontal size={19} weight="bold" />,
    illustration: <OverrideDiffIllustration />,
  },
  {
    id: "lock-seal",
    tag: "LOCK SEAL",
    title: "Lock Your Batch Before Exporting",
    description:
      "Once every draft looks right, lock your batch before downloading. Any later edit pauses export until you re-confirm.",
    spanClass: "md:col-span-1 lg:col-span-1",
    iconBg: "bg-emerald-50 border-emerald-100 text-emerald-600",
    tagBg: "text-emerald-700 bg-emerald-50/90 border-emerald-200/80",
    spotlightColor: "rgba(16, 185, 129, 0.08)",
    icon: <LockKey size={19} weight="bold" />,
    illustration: <SnapshotSealIllustration />,
  },
  {
    id: "retention",
    tag: "RETENTION",
    title: "Private by Default & Auto-Deleting",
    description:
      "Your templates and recipient lists never train AI. Choose 24-hour, 7-day, or 30-day storage windows with automatic permanent purge.",
    spanClass: "md:col-span-1 lg:col-span-1",
    iconBg: "bg-slate-100 border-slate-200 text-slate-700",
    tagBg: "text-slate-700 bg-slate-100 border-slate-200/90",
    spotlightColor: "rgba(71, 85, 105, 0.08)",
    icon: <ShieldCheck size={19} weight="bold" />,
    illustration: <RetentionPurgeIllustration />,
  },
  {
    id: "export-claim",
    tag: "EXPORT & CLAIM",
    title: "Fast ZIP Download & Self-Service Claim Links",
    description:
      "Generate hundreds of personalized PDFs in seconds. Download everything in one organized ZIP folder, or publish a verified claim portal so recipients grab their own copy.",
    spanClass: "md:col-span-2 lg:col-span-2",
    isWide: true,
    iconBg: "bg-blue-50 border-blue-100 text-blue-600",
    tagBg: "text-blue-700 bg-blue-50/90 border-blue-200/80",
    spotlightColor: "rgba(37, 99, 235, 0.09)",
    icon: <Lightning size={19} weight="bold" />,
    illustration: <StreamingZipIllustration />,
  },
];

/**
 * @component FeaturesBentoGrid
 * @description Asymmetric 6-card bento grid presenting EmitDocs's technical guarantees.
 */
export function FeaturesBentoGrid() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="py-14 sm:py-20 lg:py-24 relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-center space-y-3"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Everything you need. <br />
            <span className="text-blue-600">Without the busywork.</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Say goodbye to manual copy-pasting, cut-off names, messy spreadsheet
            errors, and hours of double-checking every file.
          </p>
        </motion.div>

        {/* 4-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURE_CARDS.map((card, index) => (
            <SpotlightCard
              key={card.id}
              spotlightColor={card.spotlightColor}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              whileInView={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn("group p-5 sm:p-6", card.spanClass)}
            >
              <article
                className={cn(
                  "h-full flex flex-col justify-between gap-5",
                  card.isWide && "md:flex-row md:items-center md:gap-6",
                )}
              >
                <div
                  className={cn(
                    "space-y-3",
                    card.isWide && "md:flex-1 md:min-w-0",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
                        card.iconBg,
                      )}
                    >
                      {card.icon}
                    </div>
                    <span
                      className={cn(
                        "text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-lg border",
                        card.tagBg,
                      )}
                    >
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div
                  className={cn(
                    "pt-1 transition-transform duration-300 group-hover:-translate-y-0.5",
                    card.isWide && "md:w-[250px] lg:w-[270px] md:shrink-0 md:pt-0",
                  )}
                >
                  {card.illustration}
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
