/**
 * @file LandingIllustrations.tsx
 * @description Lightweight architectural SVG schematics illustrating EmitDocs's hero pipeline and core technical features.
 * @architecture Isolated flat vector diagrams with subtle GPU-friendly CSS/Motion animations and reduced-motion support.
 * @agent_note Uses EmitDocs palette (#2563EB, #103C85, #0F172A, #10B981) with crisp 1.5px stroke geometry.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface HeroFitSample {
  name: string;
  fontSize: number;
  sizeLabel: string;
  rowIndex: number;
}

const HERO_FIT_SAMPLES: HeroFitSample[] = [
  { name: "Aarav Patel", fontSize: 11.5, sizeLabel: "14pt · FIT OK", rowIndex: 0 },
  {
    name: "Priya Deshmukh",
    fontSize: 10.5,
    sizeLabel: "12.5pt · FIT OK",
    rowIndex: 1,
  },
  {
    name: "Dr. Subhashish Chatterjee",
    fontSize: 8.6,
    sizeLabel: "10pt · CLAMPED",
    rowIndex: 2,
  },
];

/**
 * @component HeroPipelineIllustration
 * @description Interactive architectural schematic showing 1 PDF Template + Spreadsheet Rows flowing into verified individual PDFs, with live auto-fit demonstration.
 */
export function HeroPipelineIllustration() {
  const prefersReducedMotion = useReducedMotion();
  const [sampleIndex, setSampleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setSampleIndex((prev) => (prev + 1) % HERO_FIT_SAMPLES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const activeSample = HERO_FIT_SAMPLES[sampleIndex] ?? HERO_FIT_SAMPLES[0];

  const handleCycleSample = () => {
    setSampleIndex((prev) => (prev + 1) % HERO_FIT_SAMPLES.length);
  };

  return (
    <div
      className="w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleCycleSample}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleCycleSample();
          }
        }}
        aria-label={`Interactive auto-fit preview showing ${activeSample.name} at ${activeSample.sizeLabel}. Click to test next name.`}
        className="group cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <svg
          viewBox="0 0 460 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-full h-auto max-w-[440px] mx-auto"
        >
          {/* Subtle architectural dot/grid backdrop */}
          <defs>
            <pattern
              id="hero-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="1" fill="#CBD5E1" fillOpacity="0.65" />
            </pattern>
          </defs>
          <rect
            x="16"
            y="16"
            width="428"
            height="328"
            rx="24"
            fill="url(#hero-grid)"
          />

          {/* Input 1: PDF Template Card (Top Left) */}
          <motion.g
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <rect
              x="32"
              y="34"
              width="172"
              height="120"
              rx="14"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Header bar */}
            <rect x="46" y="48" width="38" height="14" rx="4" fill="#EFF6FF" />
            <text
              x="53"
              y="58"
              fill="#2563EB"
              fontSize="8"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
            >
              .PDF
            </text>
            {/* Live Auto-Fit Metric Badge */}
            <rect
              x="92"
              y="48"
              width="98"
              height="14"
              rx="4"
              fill={sampleIndex === 2 ? "#ECFDF5" : "#EFF6FF"}
            />
            <text
              x="141"
              y="58"
              textAnchor="middle"
              fill={sampleIndex === 2 ? "#059669" : "#2563EB"}
              fontSize="7"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
            >
              {activeSample.sizeLabel}
            </text>

            {/* Token frame */}
            <rect
              x="46"
              y="74"
              width="144"
              height="34"
              rx="6"
              fill="#F8FAFC"
              stroke="#2563EB"
              strokeWidth="1.25"
              strokeDasharray="4 3"
              className="animate-emitdocs-dash-slow"
            />
            {/* Corner alignment handles */}
            <rect x="44" y="72" width="4" height="4" rx="1" fill="#2563EB" />
            <rect x="188" y="72" width="4" height="4" rx="1" fill="#2563EB" />
            <rect x="44" y="106" width="4" height="4" rx="1" fill="#2563EB" />
            <rect x="188" y="106" width="4" height="4" rx="1" fill="#2563EB" />

            {/* Live Cycling Recipient Name */}
            <AnimatePresence mode="wait">
              <motion.text
                key={activeSample.name}
                x="118"
                y="94.5"
                textAnchor="middle"
                fill="#1E40AF"
                fontSize={activeSample.fontSize}
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{ duration: 0.2 }}
              >
                {activeSample.name}
              </motion.text>
            </AnimatePresence>

            {/* Crosshair ticks */}
            <line
              x1="118"
              y1="68"
              x2="118"
              y2="74"
              stroke="#2563EB"
              strokeWidth="1.25"
            />
            <line
              x1="118"
              y1="108"
              x2="118"
              y2="114"
              stroke="#2563EB"
              strokeWidth="1.25"
            />
            <line
              x1="46"
              y1="126"
              x2="132"
              y2="126"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="46"
              y1="136"
              x2="104"
              y2="136"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Input 2: Spreadsheet Data Card (Bottom Left) */}
          <motion.g
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          >
            <rect
              x="32"
              y="210"
              width="172"
              height="112"
              rx="14"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <rect x="46" y="224" width="66" height="14" rx="4" fill="#F1F5F9" />
            <text
              x="52"
              y="234"
              fill="#475569"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, sans-serif"
            >
              EXCEL / CSV
            </text>
            {/* 3 Clean Data Rows — Active row highlights with sample */}
            <rect
              x="46"
              y="248"
              width="144"
              height="16"
              rx="4"
              fill={sampleIndex === 0 ? "#EFF6FF" : "#F8FAFC"}
              stroke={sampleIndex === 0 ? "#93C5FD" : "transparent"}
              strokeWidth="1"
            />
            <circle cx="56" cy="256" r="3" fill="#10B981" />
            <line
              x1="66"
              y1="256"
              x2="124"
              y2="256"
              stroke={sampleIndex === 0 ? "#2563EB" : "#94A3B8"}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="152"
              y1="256"
              x2="180"
              y2="256"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x="46"
              y="270"
              width="144"
              height="16"
              rx="4"
              fill={sampleIndex === 1 ? "#EFF6FF" : "#F8FAFC"}
              stroke={sampleIndex === 1 ? "#93C5FD" : "transparent"}
              strokeWidth="1"
            />
            <circle cx="56" cy="278" r="3" fill="#10B981" />
            <line
              x1="66"
              y1="278"
              x2="134"
              y2="278"
              stroke={sampleIndex === 1 ? "#2563EB" : "#94A3B8"}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="152"
              y1="278"
              x2="180"
              y2="278"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <rect
              x="46"
              y="292"
              width="144"
              height="16"
              rx="4"
              fill={sampleIndex === 2 ? "#EFF6FF" : "#FFFBEB"}
              stroke={sampleIndex === 2 ? "#93C5FD" : "transparent"}
              strokeWidth="1"
            />
            <circle
              cx="56"
              cy="300"
              r="3"
              fill={sampleIndex === 2 ? "#2563EB" : "#F59E0B"}
              className="animate-emitdocs-pulse"
            />
            <line
              x1="66"
              y1="300"
              x2="144"
              y2="300"
              stroke={sampleIndex === 2 ? "#2563EB" : "#D97706"}
              strokeOpacity={sampleIndex === 2 ? 1 : 0.45}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="152"
              y1="300"
              x2="180"
              y2="300"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Connector Paths Merging into Verification Node */}
          <path
            d="M204 94 C236 94, 232 180, 264 180"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            className="animate-emitdocs-dash"
          />
          <path
            d="M204 266 C236 266, 232 180, 264 180"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            className="animate-emitdocs-dash"
          />
          <circle cx="204" cy="94" r="3.5" fill="#2563EB" />
          <circle cx="204" cy="266" r="3.5" fill="#2563EB" />

          {/* Center Verification & Seal Hub */}
          <g>
            <circle
              cx="264"
              cy="180"
              r="20"
              stroke="#60A5FA"
              strokeWidth="1.5"
              className="animate-emitdocs-ring"
            />
            <circle
              cx="264"
              cy="180"
              r="20"
              fill="#103C85"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <path
              d="M257 180.5 L261.5 185 L271.5 175"
              stroke="#34D399"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Output Connector */}
          <line
            x1="284"
            y1="180"
            x2="314"
            y2="180"
            stroke="#2563EB"
            strokeWidth="1.75"
          />
          <path
            d="M308 175 L314 180 L308 185"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Output: Stacked Verified PDFs */}
          <motion.g
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
          >
            {/* Back Sheet 2 */}
            <rect
              x="334"
              y="96"
              width="98"
              height="136"
              rx="12"
              fill="#F1F5F9"
              stroke="#CBD5E1"
              strokeWidth="1.25"
            />
            {/* Back Sheet 1 */}
            <rect
              x="325"
              y="105"
              width="98"
              height="136"
              rx="12"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.25"
            />
            {/* Front Verified Document */}
            <rect
              x="316"
              y="114"
              width="98"
              height="136"
              rx="12"
              fill="#FFFFFF"
              stroke="#2563EB"
              strokeWidth="1.5"
            />
            <circle cx="365" cy="140" r="10" fill="#EFF6FF" />
            <path
              d="M361 140 L364 143 L370 137"
              stroke="#2563EB"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="334"
              y1="166"
              x2="396"
              y2="166"
              stroke="#0F172A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="340"
              y1="178"
              x2="390"
              y2="178"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="344"
              y1="188"
              x2="386"
              y2="188"
              stroke="#E2E8F0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Verified Batch Pill */}
            <rect x="331" y="212" width="68" height="20" rx="6" fill="#ECFDF5" />
            <text
              x="365"
              y="225"
              textAnchor="middle"
              fill="#059669"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
            >
              BATCH.ZIP
            </text>
          </motion.g>
        </svg>

        {/* Interactive Footer Caption */}
        <div className="mt-2 flex items-center justify-between px-2 text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Auto-fit preview · Row {sampleIndex + 1}/3</span>
          </span>
          <span className="text-blue-600 font-semibold group-hover:underline">
            Click to test next name
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * @component CoordinateFitIllustration
 * @description Compact SVG illustrating sub-pixel bounding boxes and automatic fit-then-flag clamping.
 */
export function CoordinateFitIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Alignment Crosshairs */}
      <line
        x1="140"
        y1="8"
        x2="140"
        y2="80"
        stroke="#CBD5E1"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1="18"
        y1="44"
        x2="262"
        y2="44"
        stroke="#CBD5E1"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      {/* Bounding Box */}
      <rect
        x="48"
        y="22"
        width="184"
        height="44"
        rx="8"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeDasharray="5 3"
        className="animate-emitdocs-dash-slow"
      />
      {/* Corner Anchors */}
      <rect x="45" y="19" width="6" height="6" rx="1.5" fill="#2563EB" />
      <rect x="229" y="19" width="6" height="6" rx="1.5" fill="#2563EB" />
      <rect x="45" y="63" width="6" height="6" rx="1.5" fill="#2563EB" />
      <rect x="229" y="63" width="6" height="6" rx="1.5" fill="#2563EB" />
      {/* Clamped Token Label */}
      <text
        x="140"
        y="48"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="12"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        Recipient Name
      </text>
      <g className="animate-emitdocs-pulse">
        <rect x="194" y="12" width="38" height="14" rx="4" fill="#2563EB" />
        <text
          x="213"
          y="22"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          FIT OK
        </text>
      </g>
    </svg>
  );
}

/**
 * @component BatchIntakeIllustration
 * @description Compact SVG illustrating resilient spreadsheet row parsing with isolated non-blocking quarantine.
 */
export function BatchIntakeIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Valid Row 1 */}
      <motion.g
        initial={{ opacity: 0, x: -6 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <rect
          x="14"
          y="13"
          width="178"
          height="17"
          rx="5"
          fill="#FFFFFF"
          stroke="#E2E8F0"
        />
        <circle cx="24" cy="21.5" r="3" fill="#10B981" />
        <line
          x1="34"
          y1="21.5"
          x2="132"
          y2="21.5"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="146"
          y1="21.5"
          x2="180"
          y2="21.5"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>
      {/* Valid Row 2 */}
      <motion.g
        initial={{ opacity: 0, x: -6 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.3, delay: 0.08, ease: "easeOut" }}
      >
        <rect
          x="14"
          y="35.5"
          width="178"
          height="17"
          rx="5"
          fill="#FFFFFF"
          stroke="#E2E8F0"
        />
        <circle cx="24" cy="44" r="3" fill="#10B981" />
        <line
          x1="34"
          y1="44"
          x2="118"
          y2="44"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="146"
          y1="44"
          x2="180"
          y2="44"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>
      {/* Quarantined Row 3 */}
      <motion.g
        initial={{ opacity: 0, x: -6 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.3, delay: 0.16, ease: "easeOut" }}
      >
        <rect
          x="14"
          y="58"
          width="178"
          height="17"
          rx="5"
          fill="#FFFBEB"
          stroke="#FDE68A"
        />
        <circle
          cx="24"
          cy="66.5"
          r="3"
          fill="#F59E0B"
          className="animate-emitdocs-pulse"
        />
        <line
          x1="34"
          y1="66.5"
          x2="128"
          y2="66.5"
          stroke="#D97706"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>
      {/* Routing Badges */}
      <rect
        x="204"
        y="16"
        width="62"
        height="32"
        rx="7"
        fill="#ECFDF5"
        stroke="#A7F3D0"
      />
      <text
        x="235"
        y="30"
        textAnchor="middle"
        fill="#059669"
        fontSize="8"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        4,992
      </text>
      <text
        x="235"
        y="40"
        textAnchor="middle"
        fill="#047857"
        fontSize="7"
        fontFamily="ui-sans-serif, sans-serif"
      >
        Ready
      </text>

      <rect
        x="204"
        y="55"
        width="62"
        height="20"
        rx="6"
        fill="#FEF3C7"
        stroke="#FDE68A"
      />
      <text
        x="235"
        y="68"
        textAnchor="middle"
        fill="#B45309"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        8 Flagged
      </text>
    </svg>
  );
}

/**
 * @component OverrideDiffIllustration
 * @description Compact SVG illustrating immutable raw source rows overlaid with non-destructive draft overrides.
 */
export function OverrideDiffIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Layer 1: Raw Source */}
      <rect
        x="16"
        y="14"
        width="176"
        height="34"
        rx="8"
        fill="#F1F5F9"
        stroke="#CBD5E1"
        strokeWidth="1.25"
      />
      <text
        x="26"
        y="28"
        fill="#64748B"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        ORIGINAL FILE · SAFE
      </text>
      <line
        x1="26"
        y1="38"
        x2="122"
        y2="38"
        stroke="#94A3B8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Layer 2: Override Layer */}
      <motion.g
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <rect
          x="88"
          y="38"
          width="176"
          height="36"
          rx="8"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <text
          x="98"
          y="52"
          fill="#2563EB"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          YOUR DRAFT EDIT
        </text>
        <line
          x1="98"
          y1="62"
          x2="210"
          y2="62"
          stroke="#0F172A"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <circle
          cx="248"
          cy="56"
          r="6"
          fill="#DBEAFE"
          className="animate-emitdocs-pulse"
        />
        <path
          d="M245.5 56 L247.5 58 L251 54"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

/**
 * @component SnapshotSealIllustration
 * @description Compact SVG illustrating cryptographic SHA-256 snapshot sealing from verified drafts.
 */
export function SnapshotSealIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Draft State Box */}
      <rect
        x="16"
        y="20"
        width="84"
        height="48"
        rx="8"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.25"
      />
      <line
        x1="28"
        y1="35"
        x2="86"
        y2="35"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="45"
        x2="74"
        y2="45"
        stroke="#CBD5E1"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="55"
        x2="64"
        y2="55"
        stroke="#E2E8F0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Link Path */}
      <line
        x1="100"
        y1="44"
        x2="134"
        y2="44"
        stroke="#10B981"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        className="animate-emitdocs-dash"
      />
      {/* Cryptographic Seal Card */}
      <rect
        x="134"
        y="20"
        width="130"
        height="48"
        rx="10"
        fill="#103C85"
        stroke="#60A5FA"
        strokeWidth="1.25"
      />
      <circle
        cx="154"
        cy="44"
        r="10"
        fill="#10B981"
        fillOpacity="0.2"
        className="animate-emitdocs-pulse"
      />
      <path
        d="M150 44 L153 47 L159 41"
        stroke="#34D399"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="172"
        y="40"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        LOCKED
      </text>
      <text
        x="172"
        y="52"
        fill="#93C5FD"
        fontSize="7.5"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        Ready to export
      </text>
    </svg>
  );
}

/**
 * @component StreamingZipIllustration
 * @description Compact SVG illustrating parallel fan-out rendering into an organized ZIP archive.
 */
export function StreamingZipIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Source Node */}
      <rect
        x="16"
        y="24"
        width="52"
        height="40"
        rx="8"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="1.5"
      />
      <text
        x="42"
        y="47"
        textAnchor="middle"
        fill="#2563EB"
        fontSize="9"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        1x
      </text>
      {/* Parallel Stream Fan-out */}
      <path
        d="M68 44 C94 44, 92 22, 122 22"
        stroke="#93C5FD"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      <path
        d="M68 44 L122 44"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      <path
        d="M68 44 C94 44, 92 66, 122 66"
        stroke="#93C5FD"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      {/* Streamed Doc Pills */}
      <rect
        x="122"
        y="14"
        width="52"
        height="16"
        rx="4"
        fill="#FFFFFF"
        stroke="#CBD5E1"
      />
      <rect
        x="122"
        y="36"
        width="52"
        height="16"
        rx="4"
        fill="#FFFFFF"
        stroke="#2563EB"
      />
      <rect
        x="122"
        y="58"
        width="52"
        height="16"
        rx="4"
        fill="#FFFFFF"
        stroke="#CBD5E1"
      />
      {/* Merge into ZIP */}
      <path
        d="M174 22 C192 22, 192 44, 206 44"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      <path
        d="M174 44 L206 44"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      <path
        d="M174 66 C192 66, 192 44, 206 44"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="animate-emitdocs-dash"
      />
      <rect
        x="206"
        y="22"
        width="58"
        height="44"
        rx="9"
        fill="#EFF6FF"
        stroke="#2563EB"
        strokeWidth="1.5"
      />
      <text
        x="235"
        y="47"
        textAnchor="middle"
        fill="#1E40AF"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        .ZIP
      </text>
    </svg>
  );
}

/**
 * @component RetentionPurgeIllustration
 * @description Compact SVG illustrating deterministic retention lifecycle (24h, 7d, 30d) and automated physical purge.
 */
export function RetentionPurgeIllustration() {
  return (
    <svg
      viewBox="0 0 280 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-[88px] select-none"
    >
      <rect
        x="1"
        y="1"
        width="278"
        height="86"
        rx="12"
        fill="#F8FAFC"
        stroke="#E2E8F0"
      />
      {/* Timeline Rule */}
      <line
        x1="28"
        y1="44"
        x2="252"
        y2="44"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      {/* 24h Node */}
      <circle
        cx="46"
        cy="44"
        r="5"
        fill="#FFFFFF"
        stroke="#64748B"
        strokeWidth="1.5"
      />
      <text
        x="46"
        y="66"
        textAnchor="middle"
        fill="#64748B"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        24h
      </text>
      {/* 7d Active Node */}
      <circle
        cx="114"
        cy="44"
        r="9"
        stroke="#93C5FD"
        strokeWidth="1.5"
        className="animate-emitdocs-ring"
      />
      <circle
        cx="114"
        cy="44"
        r="6"
        fill="#2563EB"
        stroke="#DBEAFE"
        strokeWidth="3"
      />
      <text
        x="114"
        y="66"
        textAnchor="middle"
        fill="#1E40AF"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        7d
      </text>
      {/* 30d Node */}
      <circle
        cx="182"
        cy="44"
        r="5"
        fill="#FFFFFF"
        stroke="#64748B"
        strokeWidth="1.5"
      />
      <text
        x="182"
        y="66"
        textAnchor="middle"
        fill="#64748B"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        30d
      </text>
      {/* Purge Endpoint */}
      <rect
        x="216"
        y="26"
        width="46"
        height="36"
        rx="8"
        fill="#ECFDF5"
        stroke="#A7F3D0"
        strokeWidth="1.25"
      />
      <text
        x="239"
        y="47"
        textAnchor="middle"
        fill="#059669"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        className="animate-emitdocs-pulse"
      >
        ERASED
      </text>
    </svg>
  );
}
