"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import {
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  Palette,
  Search,
  ServerCog,
  Sparkles,
} from "lucide-react";
import {
  experiences,
  experienceSectionContent,
  type ResponsibilityIconId,
} from "@/data/experience";
import { TiltCard } from "@/components/ui/TiltCard";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

function ResponsibilityIcon({ id }: { id: ResponsibilityIconId }) {
  switch (id) {
    case "server":
      return <ServerCog className="h-[19px] w-[19px] text-[#C084FC]" strokeWidth={1.75} />;
    case "database":
      return (
        <FileSpreadsheet className="h-[19px] w-[19px] text-[#86EFAC]" strokeWidth={1.75} />
      );
    case "palette":
      return <Palette className="h-[18px] w-[18px] text-[#F0ABFC]" strokeWidth={1.75} />;
    case "globe":
      return <Globe className="h-[18px] w-[18px] text-[#B44AFF]" strokeWidth={1.75} />;
    case "search":
      return <Search className="h-[18px] w-[18px] text-[#E879F9]" strokeWidth={1.75} />;
  }
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: spineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 58%"],
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 px-6 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Subtle section divider hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Restrained violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-36 right-[-12%] h-[440px] w-[440px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.13) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(72px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_COSMIC }}
          className="max-w-2xl"
        >
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
            />
            <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
              {experienceSectionContent.eyebrow}
            </span>
          </div>

          <h2
            id="experience-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
          >
            <span>{experienceSectionContent.titlePrimary}</span>
            <span className="text-cosmic-gradient">
              {experienceSectionContent.titleHighlight}
            </span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A4A0B8] sm:text-[16.5px]">
            {experienceSectionContent.description}
          </p>
        </motion.div>

        {/* Clean Cosmic Experience Timeline */}
        <div ref={timelineRef} className="relative mt-12 sm:mt-14">
          {/* Static faint spine track + progressive scroll-drawn violet line (md+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[15px] hidden w-px bg-white/[0.08] md:block"
          />
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { scaleY: spineProgress, transformOrigin: "50% 0%" }
            }
            className="pointer-events-none absolute top-4 bottom-4 left-[15px] hidden w-px bg-gradient-to-b from-[#E879F9] via-[#9333FF] to-[#60A5FA]/50 md:block"
          />

          <div className="space-y-12">
            {experiences.map((entry, entryIdx) => {
              const primaryItems = entry.responsibilities.filter((r) => r.featured);
              const secondaryItems = entry.responsibilities.filter((r) => !r.featured);

              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.65,
                    delay: entryIdx * 0.08,
                    ease: EASE_COSMIC,
                  }}
                  className="relative md:pl-12"
                >
                  {/* Luminous diamond timeline marker */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-8 left-[10px] hidden h-3 w-3 rotate-45 rounded-[2px] border border-[#E9D5FF]/70 bg-[#9333FF] shadow-[0_0_14px_rgba(180,74,255,0.85)] md:block"
                  />

                  {/* Main Organisation Container */}
                  <div className="rounded-3xl border border-white/[0.09] bg-[#080513]/76 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/28 sm:p-8 lg:p-10">
                    {/* Prominent Organisation Identity */}
                    <div className="flex flex-col gap-5 border-b border-white/[0.07] pb-8 sm:flex-row sm:items-center sm:gap-6">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-white/[0.16] bg-[#FFFCE8] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.92)] sm:h-[72px] sm:w-[72px]">
                        {entry.logo ? (
                          <Image
                            src={entry.logo}
                            alt={entry.logoAlt ?? `${entry.organization} logo`}
                            fill
                            sizes="72px"
                            className="object-contain p-0.5"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#120926]">
                            <Building2
                              className="h-7 w-7 text-[#C084FC]"
                              strokeWidth={1.75}
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#B8A4E6] uppercase">
                          {entry.organizationType}
                        </span>
                        <h3 className="mt-1 text-[clamp(1.6rem,2.7vw,2.2rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-[#F8F7FF]">
                          {entry.organization}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] font-medium text-[#D9D2EB] sm:text-[15px]">
                          {entry.scopeLabel}
                        </p>
                      </div>
                    </div>

                    {/* Concise Overall Contribution Summary */}
                    <p className="mt-6 max-w-[74ch] text-[15px] leading-[1.74] text-[#BCB6D0] sm:text-[15.5px]">
                      {entry.summary}
                    </p>

                    {/* Primary Contributions — IT Management & Data Systems (Balanced 2-Column Row) */}
                    {primaryItems.length > 0 && (
                      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
                        {primaryItems.map((item, idx) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: idx === 0 ? -26 : 26 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              duration: 0.62,
                              delay: idx * 0.08,
                              ease: EASE_COSMIC,
                            }}
                            className="group flex flex-col rounded-2xl border border-[#B44AFF]/22 bg-gradient-to-br from-[#120826]/70 via-[#0C071B]/72 to-[#090514]/80 p-6 transition-colors duration-250 hover:border-[#B44AFF]/42 sm:p-7"
                          >
                            <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B44AFF]/24 bg-[#9333FF]/[0.1] transition-colors duration-250 group-hover:border-[#B44AFF]/45">
                              <ResponsibilityIcon id={item.icon} />
                            </span>
                            <h4 className="text-[18px] font-semibold tracking-[-0.015em] text-[#F8F7FF] sm:text-[19px]">
                              {item.title}
                            </h4>
                            <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#B3AEC8]">
                              {item.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {/* Supporting Contributions — Creative Design, Website Admin & SEO (Balanced 3-Column Row) */}
                    {secondaryItems.length > 0 && (
                      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {secondaryItems.map((item, idx) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20, x: (idx - 1) * 14 }}
                            whileInView={{ opacity: 1, y: 0, x: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              duration: 0.58,
                              delay: 0.08 + idx * 0.08,
                              ease: EASE_COSMIC,
                            }}
                            className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0B0719]/68 p-6 transition-colors duration-250 hover:border-[#B44AFF]/34 hover:bg-[#110924]/74"
                          >
                            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] transition-colors duration-250 group-hover:border-[#B44AFF]/38">
                              <ResponsibilityIcon id={item.icon} />
                            </span>
                            <h4 className="text-[16.5px] font-semibold tracking-[-0.012em] text-[#F5F2FB]">
                              {item.title}
                            </h4>
                            <p className="mt-2 text-[14px] leading-[1.65] text-[#A6A1BA]">
                              {item.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Separate Showcase Card — Soham Excel Organisational Application */}
                  {entry.implementation && (
                    <motion.div
                      initial={{ opacity: 0, y: 26, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.72, delay: 0.08, ease: EASE_COSMIC }}
                      className="mt-7"
                    >
                      <TiltCard maxTilt={1.8} className="rounded-3xl">
                        <div className="rounded-3xl border border-[#B44AFF]/24 bg-gradient-to-br from-[#110824]/82 via-[#0A0615]/86 to-[#070511]/92 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/40 sm:p-8 lg:p-9">
                          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:gap-12">
                            <div>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B44AFF]/30 bg-[#9333FF]/[0.12] px-3 py-1 text-[10.5px] font-medium tracking-[0.08em] text-[#E9D5FF] uppercase">
                                <Sparkles className="h-3 w-3 text-[#E879F9]" strokeWidth={2} />
                                {entry.implementation.badge}
                              </span>

                              <h4 className="mt-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.16] font-semibold tracking-[-0.025em] text-[#F8F7FF]">
                                {entry.implementation.title}
                              </h4>

                              <p className="mt-3 text-[14.5px] leading-[1.72] text-[#BEB8D2]">
                                {entry.implementation.summary}
                              </p>

                              <div className="mt-5 flex flex-wrap gap-2">
                                {entry.implementation.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-lg border border-white/[0.09] bg-[#0B0618]/85 px-2.5 py-1 text-[11px] font-medium text-[#D3CEE6]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-white/[0.08] lg:pl-10">
                              {entry.implementation.capabilities.map((cap) => (
                                <li
                                  key={cap}
                                  className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#E2DEEF]"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B44AFF]/90"
                                    strokeWidth={1.85}
                                  />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
