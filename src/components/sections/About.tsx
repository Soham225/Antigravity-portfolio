"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  Code2,
  Database,
  Palette,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { aboutData, type AboutDimensionIconId } from "@/data/about";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

function DimensionIcon({ id }: { id: AboutDimensionIconId }) {
  switch (id) {
    case "code":
      return <Code2 className="h-[18px] w-[18px] text-[#C084FC]" strokeWidth={1.75} />;
    case "sparkles":
      return <Sparkles className="h-[18px] w-[18px] text-[#E879F9]" strokeWidth={1.75} />;
    case "database":
      return <Database className="h-[18px] w-[18px] text-[#93C5FD]" strokeWidth={1.75} />;
    case "server":
      return <ServerCog className="h-[18px] w-[18px] text-[#B44AFF]" strokeWidth={1.75} />;
    case "palette":
      return <Palette className="h-[18px] w-[18px] text-[#F0ABFC]" strokeWidth={1.75} />;
  }
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Subtle section boundary hairline fading cleanly into cosmic void */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Restrained ambient illumination pocket for gentle section depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-12%] h-[420px] w-[420px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 255, 0.14) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(64px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* TOP EDITORIAL SPLIT — Sticky Heading/Bio Left, Open Capability Flow Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 xl:gap-20">
          {/* Left Sticky Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EASE_COSMIC }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="mb-5 inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
              />
              <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
                {aboutData.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-balance text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
            >
              <span>{aboutData.headlinePrimary}</span>
              <span className="text-cosmic-gradient block sm:inline">
                {aboutData.headlineHighlight}
              </span>
            </h2>

            <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.74] font-normal text-[#CFCBE0] sm:text-[16.5px]">
              {aboutData.lead}
            </p>

            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.75] text-[#A4A0B8]">
              {aboutData.bio}
            </p>

            {/* Compact Descriptive Highlights (zero fake numbers/counters) */}
            <div className="mt-9 border-t border-white/[0.08] pt-6">
              <p className="mb-4 text-[11px] font-medium tracking-[0.18em] text-[#9A94B2] uppercase">
                {aboutData.highlightsLabel}
              </p>
              <ul className="space-y-2.5">
                {aboutData.highlights.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 text-[14px] text-[#D7D3E6]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#B44AFF]/85"
                      strokeWidth={1.85}
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Open-Editorial Capability Dimensions */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {aboutData.dimensions.map((dimension, idx) => (
              <motion.article
                key={dimension.id}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.075,
                  ease: EASE_COSMIC,
                }}
                className="group relative flex flex-col gap-4 py-7 transition-colors duration-250 sm:flex-row sm:items-start sm:gap-6 sm:py-8"
              >
                {/* Subtle left illumination accent appearing gently on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 -left-3 hidden w-px bg-gradient-to-b from-transparent via-[#B44AFF]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
                />

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-[#0B0618]/80 transition-colors duration-250 group-hover:border-[#B44AFF]/40 group-hover:bg-[#140A2B]/80">
                  <DimensionIcon id={dimension.icon} />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F8F7FF] transition-colors duration-200 group-hover:text-white sm:text-[19px]">
                      {dimension.title}
                    </h3>
                    <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#9A94B2] uppercase">
                      {dimension.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-[58ch] text-[14.5px] leading-[1.72] text-[#A4A0B8] sm:text-[15px]">
                    {dimension.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PERSONAL APPROACH — Clean Editorial Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.68, ease: EASE_COSMIC }}
          className="mt-20 lg:mt-24"
        >
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#B8A4E6] uppercase">
                {aboutData.approachEyebrow}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#F8F7FF] sm:text-[26px]">
                {aboutData.approachTitle}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-7 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-5">
            {aboutData.approachItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.56,
                  delay: idx * 0.075,
                  ease: EASE_COSMIC,
                }}
                className="flex flex-col"
              >
                <span className="font-mono text-[11.5px] font-medium tracking-[0.08em] text-[#B44AFF]">
                  {item.step}
                </span>
                <h4 className="mt-2.5 text-[15px] font-medium leading-[1.35] text-[#F3F1FA]">
                  {item.title}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#9E98B5]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
