/**
 * @file WorkflowTimeline.tsx
 * @description 3-step connected visual progression showing the EmitDocs issuance journey with CountUp technical benchmarks.
 * @architecture Connected horizontal stepper rail on desktop, staggered Motion whileInView cards, and CountUp KPI banner.
 * @agent_note Displays sequential 3-step workflow progression and production benchmark metrics.
 */

import { motion, useReducedMotion } from "motion/react";
import {
  FileText,
  Stack,
  DownloadSimple,
  CheckCircle,
  Lightning,
} from "@phosphor-icons/react";
import { CountUp } from "@/components/ui/CountUp";

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Upload Your PDF & Place Fields",
    subtitle: "Point-and-click setup on your existing design",
    description:
      "Upload any PDF certificate, pass, letter, or invoice you already designed. EmitDocs spots placeholder text automatically and lets you place each name, date, and title—with smart sizing so long names never overflow.",
    icon: <FileText size={20} weight="bold" />,
    tag: "Design Setup",
    metric: "Ready in under 2 minutes",
    badgeColor: "text-blue-600 bg-blue-50 border-blue-200",
    nodeColor: "bg-blue-600 text-white border-blue-200",
    details: [
      "Works with single or multi-page PDF designs",
      "Easy drag-and-drop guides for neat alignment",
      "Auto-saves your layout as you make adjustments",
    ],
  },
  {
    number: "02",
    title: "Upload Your Spreadsheet & Check Drafts",
    subtitle: "Automatic cleanup and easy proofing",
    description:
      "Drop in your Excel or CSV file. EmitDocs matches columns to your PDF fields, flags duplicate rows for review, and lets you check each personalized draft before exporting.",
    icon: <Stack size={20} weight="bold" />,
    tag: "Add Recipients",
    metric: "Up to 5,000 recipients per batch",
    badgeColor: "text-purple-600 bg-purple-50 border-purple-200",
    nodeColor: "bg-purple-600 text-white border-purple-200",
    details: [
      "Pick any Excel sheet and match columns in seconds",
      "Flags duplicate entries without holding up valid rows",
      "Fix typos on individual drafts without editing your file",
    ],
  },
  {
    number: "03",
    title: "Approve & Export Everything at Once",
    subtitle: "Locked for accuracy, delivered your way",
    description:
      "Lock your approved drafts and generate every personalized PDF in moments. Download all files in one organized ZIP folder—or share a self-service claim link so recipients can grab their own copy.",
    icon: <DownloadSimple size={20} weight="bold" />,
    tag: "Download & Share",
    metric: "Over 100 PDFs generated per second",
    badgeColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
    nodeColor: "bg-emerald-600 text-white border-emerald-200",
    details: [
      "Final lock ensures every file matches what you reviewed",
      "Fast generation right in your browser or the cloud",
      "One-click ZIP download with clean, personalized file names",
    ],
  },
];

const BENCHMARKS = [
  {
    to: 5000,
    suffix: "",
    separator: ",",
    valueColor: "text-blue-200",
    label: "Recipients Per Batch",
    detail: "Smooth uploads for large Excel & CSV lists",
  },
  {
    to: 100,
    suffix: "%",
    separator: "",
    valueColor: "text-emerald-300",
    label: "Preview Accuracy",
    detail: "Final PDFs match your review down to the letter",
  },
  {
    to: 0,
    suffix: " Bytes",
    separator: "",
    valueColor: "text-amber-300",
    label: "Used for AI Training",
    detail: "Your templates and lists are never shared with AI",
  },
  {
    to: 30,
    suffix: " Days",
    separator: "",
    valueColor: "text-purple-300",
    label: "Max Auto-Delete Window",
    detail: "Choose 24h, 7d, or 30d automatic file cleanup",
  },
];

/**
 * @component WorkflowTimeline
 * @description Connected step-by-step workflow presentation with animated CountUp benchmark metrics.
 */
export function WorkflowTimeline() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="workflow"
      className="py-14 sm:py-20 lg:py-24 bg-slate-50/70 border-y border-slate-200/80 relative scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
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
            How EmitDocs works. <br />
            <span className="text-blue-600">
              From one PDF design to hundreds of personalized copies.
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            A guided three-step workflow designed so anyone on your team can
            send error-free documents.
          </p>
        </motion.div>

        {/* Connected Desktop Stepper Rail */}
        <div
          aria-hidden="true"
          className="hidden lg:grid grid-cols-3 gap-6 relative px-10 -mb-5"
        >
          {/* Background Connector Line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-1/2 -translate-y-1/2 h-[2px] bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ transformOrigin: "left center" }}
              className="w-full h-full bg-gradient-to-r from-blue-600 via-purple-500 to-emerald-500"
            />
          </div>

          {WORKFLOW_STEPS.map((step, index) => (
            <div key={step.number} className="relative z-10 flex justify-center">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.85 }
                }
                whileInView={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1 }
                }
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : index * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`px-3.5 py-1 rounded-full border-2 font-mono text-xs font-bold shadow-sm ${step.nodeColor}`}
              >
                STEP {step.number}
              </motion.div>
            </div>
          ))}
        </div>

        {/* 3-Step Sequential Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {WORKFLOW_STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              whileInView={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-sm hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                {/* Step Header */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl sm:text-3xl font-black text-slate-300">
                    {step.number}
                  </span>
                  <div
                    className={`p-2 rounded-xl border ${step.badgeColor} shadow-sm`}
                  >
                    {step.icon}
                  </div>
                </div>

                {/* Title & Tag */}
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    {step.tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-blue-600">
                    {step.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Bullet Highlights */}
                <ul className="space-y-1.5 text-xs text-slate-700 pt-3 border-t border-slate-100">
                  {step.details.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle
                        size={14}
                        weight="fill"
                        className="text-blue-500 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Metric Pill */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5 text-slate-700 font-semibold">
                  <Lightning
                    size={14}
                    className="text-amber-500"
                    weight="fill"
                  />
                  <span>{step.metric}</span>
                </span>
                <span className="text-blue-600 font-mono font-semibold">
                  Step {step.number}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Technical Performance Benchmarks Banner */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-[rgb(16_60_133)] border border-white/20 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-15px_rgba(16,60,133,0.35)] text-white overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl mb-6 space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-200">
              Performance &amp; Reliability
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Fast at any scale. Private from start to finish.
            </h3>
            <p className="text-sm text-blue-100/80 leading-relaxed">
              Whether you&apos;re creating 50 workshop certificates or 5,000
              conference passes, every file comes out crisp.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 pt-5 border-t border-white/15">
            {BENCHMARKS.map((stat, idx) => (
              <div key={stat.label} className="space-y-1">
                <div
                  className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono tracking-tight ${stat.valueColor}`}
                >
                  <CountUp
                    to={stat.to}
                    separator={stat.separator}
                    suffix={stat.suffix}
                    delay={idx * 0.08}
                    duration={1.3}
                  />
                </div>
                <p className="text-xs font-semibold text-white">{stat.label}</p>
                <p className="text-[11px] text-blue-100/70">{stat.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
