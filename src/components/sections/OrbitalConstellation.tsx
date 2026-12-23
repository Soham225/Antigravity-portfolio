"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

interface OrbitNode {
  id: string;
  label: string;
  angle: number;
  icon: ReactNode;
  accent: string;
  hideOnCompact?: boolean;
}

/* Official / crisp geometric technology marks */
function ReactIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-6 xl:w-6" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.35" transform="rotate(120 12 12)" />
    </svg>
  );
}

function TypeScriptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] xl:h-[23px] xl:w-[23px]" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
      <text
        x="12.2"
        y="16.6"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.8"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.3"
      >
        TS
      </text>
    </svg>
  );
}

function JavaScriptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] xl:h-[23px] xl:w-[23px]" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F0DB4F" />
      <text
        x="12.4"
        y="16.7"
        textAnchor="middle"
        fill="#1E1B18"
        fontSize="9.8"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.3"
      >
        JS
      </text>
    </svg>
  );
}

function NextJsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-6 xl:w-6" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#0B0914" stroke="#E9E4F5" strokeWidth="1.25" />
      <path d="M8.8 16V8.2L17.2 18.8" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.4 8.2V13.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-6 xl:w-6" fill="none" aria-hidden="true">
      <path
        d="M11.9 3C8.5 3 8.7 4.45 8.7 4.45V6.6H12.1V7.35H6.9S4.5 7.08 4.5 10.6C4.5 14.1 6.6 13.98 6.6 13.98H7.95V12.2S7.88 10.1 10 10.1H13.5S15.45 10.13 15.45 8.2V4.9S15.75 3 11.9 3ZM9.9 4.25C10.28 4.25 10.58 4.55 10.58 4.93C10.58 5.3 10.28 5.6 9.9 5.6C9.53 5.6 9.23 5.3 9.23 4.93C9.23 4.55 9.53 4.25 9.9 4.25Z"
        fill="#4B8BBE"
      />
      <path
        d="M12.1 21C15.5 21 15.3 19.55 15.3 19.55V17.4H11.9V16.65H17.1S19.5 16.92 19.5 13.4C19.5 9.9 17.4 10.02 17.4 10.02H16.05V11.8S16.12 13.9 14 13.9H10.5S8.55 13.87 8.55 15.8V19.1S8.25 21 12.1 21ZM14.1 19.75C13.72 19.75 13.42 19.45 13.42 19.07C13.42 18.7 13.72 18.4 14.1 18.4C14.47 18.4 14.77 18.7 14.77 19.07C14.77 19.45 14.47 19.75 14.1 19.75Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function AiIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-6 xl:w-6" fill="none" aria-hidden="true">
      <path
        d="M12 2.8L14.2 9.1L20.5 11.3L14.2 13.5L12 19.8L9.8 13.5L3.5 11.3L9.8 9.1L12 2.8Z"
        fill="url(#ai-spark-grad)"
      />
      <circle cx="18.6" cy="5.8" r="1.4" fill="#F0ABFC" />
      <defs>
        <linearGradient id="ai-spark-grad" x1="3.5" y1="2.8" x2="20.5" y2="19.8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D0FE" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#9333FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-[23px] xl:w-[23px]" fill="#F4F2FA" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] xl:h-[23px] xl:w-[23px]" fill="none" stroke="#C4B5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
      <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-[22px] sm:w-[22px] xl:h-6 xl:w-6" fill="none" stroke="#93C5FD" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.5 18.5H7.2a4.2 4.2 0 0 1-.8-8.32A5.8 5.8 0 0 1 17.6 8.6a3.9 3.9 0 0 1-.1 9.9Z" />
    </svg>
  );
}

function DataGridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px] xl:h-[22px] xl:w-[22px]" fill="none" stroke="#86EFAC" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.2" />
      <path d="M3.5 9.5h17" />
      <path d="M9.5 9.5v10" />
      <path d="M3.5 14.5h17" />
    </svg>
  );
}

const INNER_NODES: OrbitNode[] = [
  { id: "react", label: "React", angle: -42, icon: <ReactIcon />, accent: "rgba(97,218,251,0.34)" },
  { id: "ts", label: "TypeScript", angle: 128, icon: <TypeScriptIcon />, accent: "rgba(49,120,198,0.44)" },
  { id: "nextjs", label: "Next.js", angle: 238, icon: <NextJsIcon />, accent: "rgba(232,226,255,0.3)", hideOnCompact: true },
];

const MID_NODES: OrbitNode[] = [
  { id: "python", label: "Python", angle: 18, icon: <PythonIcon />, accent: "rgba(75,139,190,0.42)" },
  { id: "ai", label: "AI & Automation", angle: 108, icon: <AiIcon />, accent: "rgba(224,68,255,0.44)" },
  { id: "js", label: "JavaScript", angle: 196, icon: <JavaScriptIcon />, accent: "rgba(240,219,79,0.36)", hideOnCompact: true },
  { id: "github", label: "GitHub", angle: 286, icon: <GitHubIcon />, accent: "rgba(224,218,245,0.3)" },
];

const OUTER_NODES: OrbitNode[] = [
  { id: "database", label: "Databases", angle: -18, icon: <DatabaseIcon />, accent: "rgba(180,74,255,0.42)" },
  { id: "cloud", label: "Cloud Infrastructure", angle: 148, icon: <CloudIcon />, accent: "rgba(147,197,253,0.36)" },
  { id: "excel", label: "Data & Excel Solutions", angle: 252, icon: <DataGridIcon />, accent: "rgba(134,239,172,0.34)", hideOnCompact: true },
];

function OrbitRingNodes({
  nodes,
  counterClass,
  radiusPercent,
}: {
  nodes: OrbitNode[];
  counterClass: string;
  radiusPercent: number;
}) {
  return (
    <>
      {nodes.map((node) => {
        const rad = (node.angle * Math.PI) / 180;
        const left = 50 + Math.cos(rad) * radiusPercent;
        const top = 50 + Math.sin(rad) * radiusPercent;

        return (
          <div
            key={node.id}
            style={{ left: `${left}%`, top: `${top}%` }}
            className={cn(
              "pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2",
              node.hideOnCompact && "hidden sm:block"
            )}
          >
            <div className={counterClass}>
              <div
                title={node.label}
                aria-label={node.label}
                style={{
                  boxShadow: `0 12px 30px -10px rgba(0,0,0,0.95), 0 0 22px -8px ${node.accent}`,
                }}
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.13] bg-[#0B0616]/88 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#B44AFF]/60 hover:bg-[#180C32]/94 sm:h-12 sm:w-12 lg:h-[54px] lg:w-[54px] xl:h-[58px] xl:w-[58px] xl:rounded-2xl"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/[0.08] via-transparent to-[#9333FF]/[0.1] xl:rounded-2xl"
                />
                <span className="relative z-10">{node.icon}</span>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

/**
 * Expanded right-side orbital technology constellation (~20-25% larger on
 * desktop) with Soham Dutta's actual circular portrait framed proportionally
 * inside the luminous cosmic core.
 */
export function OrbitalConstellation() {
  const { portrait } = profile;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, delay: 0.12, ease: EASE_COSMIC }}
      className="constellation-stage relative mx-auto flex aspect-square w-full max-w-[320px] items-center justify-center select-none sm:max-w-[440px] lg:max-w-[555px] xl:max-w-[612px]"
    >
      {/* Concentrated purple-violet backlight behind orbital core */}
      <div
        aria-hidden="true"
        className="core-aura-pulse pointer-events-none absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.36) 0%, rgba(126, 34, 206, 0.19) 38%, rgba(224, 68, 255, 0.08) 60%, rgba(2, 2, 7, 0) 78%)",
          filter: "blur(46px)",
        }}
      />

      {/* Precision radial/intersecting geometric hairlines (600x600 coordinate space) */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="orb-hairline-1" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E044FF" stopOpacity="0.24" />
            <stop offset="48%" stopColor="#9333FF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#4169FF" stopOpacity="0.09" />
          </linearGradient>
          <linearGradient id="orb-hairline-2" x1="600" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B44AFF" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#9333FF" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Subtle intersecting diagonal chords */}
        <line x1="90" y1="90" x2="510" y2="510" stroke="url(#orb-hairline-1)" strokeWidth="0.75" strokeDasharray="3 9" />
        <line x1="510" y1="90" x2="90" y2="510" stroke="url(#orb-hairline-2)" strokeWidth="0.75" strokeDasharray="3 9" />

        {/* Subtle tilted elliptical guide orbits for spatial depth */}
        <ellipse
          cx="300"
          cy="300"
          rx="276"
          ry="134"
          stroke="url(#orb-hairline-1)"
          strokeWidth="0.8"
          transform="rotate(-24 300 300)"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="246"
          ry="114"
          stroke="url(#orb-hairline-2)"
          strokeWidth="0.7"
          transform="rotate(32 300 300)"
          opacity="0.72"
        />

        {/* Fine concentric orbital tracks */}
        <circle cx="300" cy="300" r="188" stroke="rgba(180, 74, 255, 0.24)" strokeWidth="0.85" />
        <circle cx="300" cy="300" r="238" stroke="rgba(248, 247, 255, 0.11)" strokeWidth="0.8" />
        <circle cx="300" cy="300" r="284" stroke="rgba(147, 51, 255, 0.18)" strokeWidth="0.8" strokeDasharray="2 8" />

        {/* Cardinal precision markers */}
        <circle cx="300" cy="16" r="2" fill="#E044FF" opacity="0.68" />
        <circle cx="584" cy="300" r="1.8" fill="#B44AFF" opacity="0.58" />
        <circle cx="300" cy="584" r="1.8" fill="#9333FF" opacity="0.58" />
        <circle cx="16" cy="300" r="2" fill="#E9D5FF" opacity="0.58" />
      </svg>

      {/* Outer slowly orbiting constellation layer (284 / 600 = 47.33%) */}
      <div className="orbit-cw-outer pointer-events-none absolute inset-0">
        <OrbitRingNodes
          nodes={OUTER_NODES}
          counterClass="orbit-ccw-outer"
          radiusPercent={47.33}
        />
      </div>

      {/* Middle counter-orbiting constellation layer (238 / 600 = 39.67%) */}
      <div className="orbit-ccw-mid pointer-events-none absolute inset-0">
        <OrbitRingNodes
          nodes={MID_NODES}
          counterClass="orbit-cw-mid"
          radiusPercent={39.67}
        />
      </div>

      {/* Inner slowly orbiting constellation layer (188 / 600 = 31.33%) */}
      <div className="orbit-cw-inner pointer-events-none absolute inset-0">
        <OrbitRingNodes
          nodes={INNER_NODES}
          counterClass="orbit-ccw-inner"
          radiusPercent={31.33}
        />
      </div>

      {/* CENTRAL CORE — Enlarged Circular Portrait Integrated inside Luminous Ring */}
      <div className="group relative z-20 flex items-center justify-center">
        {/* Whisper-thin gradient lens halo around portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2.5 rounded-full border border-[#B44AFF]/32 opacity-85 sm:-inset-3.5"
          style={{
            boxShadow:
              "0 0 46px -10px rgba(147, 51, 255, 0.62), inset 0 0 28px -10px rgba(224, 68, 255, 0.36)",
          }}
        />

        {/* Crisp gradient aperture rim holding the circular portrait */}
        <div className="relative rounded-full bg-gradient-to-br from-[#F3E8FF]/90 via-[#A855F7]/75 to-[#E044FF]/60 p-[2px] shadow-[0_24px_70px_-14px_rgba(2,2,7,0.98),0_0_62px_-12px_rgba(147,51,255,0.62)] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="relative h-[116px] w-[116px] overflow-hidden rounded-full bg-[#06040D] sm:h-[180px] sm:w-[180px] lg:h-[218px] lg:w-[218px] xl:h-[238px] xl:w-[238px]">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              priority
              sizes="(max-width: 640px) 116px, (max-width: 1024px) 180px, (max-width: 1280px) 218px, 238px"
              className="origin-[50%_58%] scale-[1.34] object-cover object-[52%_62%] contrast-[1.04] saturate-[0.94] transition-transform duration-700 ease-out group-hover:scale-[1.39]"
            />

            {/* Subtle cosmic edge shading melting portrait seamlessly into ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 44%, transparent 56%, rgba(8, 5, 18, 0.42) 82%, rgba(2, 2, 7, 0.8) 100%)",
              }}
            />

            {/* Delicate top-right violet rim reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 82% 20%, rgba(224, 68, 255, 0.16) 0%, transparent 48%)",
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
