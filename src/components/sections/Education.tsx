"use client";

import { motion } from "motion/react";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { education, educationSectionContent } from "@/data/education";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

export function Education() {
  const higher = education.find((e) => e.level === "higher");
  const secondary = education.filter((e) => e.level === "secondary");

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Subtle section boundary hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.68, ease: EASE_COSMIC }}
          className="max-w-2xl"
        >
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
            />
            <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
              {educationSectionContent.eyebrow}
            </span>
          </div>

          <h2
            id="education-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
          >
            <span>{educationSectionContent.titlePrimary}</span>
            <span className="text-cosmic-gradient">
              {educationSectionContent.titleHighlight}
            </span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A4A0B8] sm:text-[16.5px]">
            {educationSectionContent.description}
          </p>
        </motion.div>

        {/* Clean Asymmetric Education Layout */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-6">
          {/* Primary Prominent University Degree Card */}
          {higher && (
            <motion.article
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.68, ease: EASE_COSMIC }}
              className="flex flex-col justify-between rounded-3xl border border-[#B44AFF]/24 bg-gradient-to-br from-[#120826]/78 via-[#0B0618]/80 to-[#070511]/86 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/40 sm:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B44AFF]/30 bg-[#9333FF]/[0.14]">
                    <GraduationCap
                      className="h-6 w-6 text-[#D8B4FE]"
                      strokeWidth={1.75}
                    />
                  </span>

                  <span className="rounded-full border border-[#B44AFF]/28 bg-[#9333FF]/[0.12] px-3.5 py-1 font-mono text-[11.5px] font-medium text-[#E9D5FF]">
                    {higher.period}
                  </span>
                </div>

                <h3 className="mt-6 text-[clamp(1.45rem,2.4vw,1.95rem)] leading-[1.2] font-semibold tracking-[-0.025em] text-[#F8F7FF]">
                  {higher.degree}
                </h3>

                {higher.field && (
                  <p className="mt-1.5 text-[16px] font-medium text-[#C4B5FD] sm:text-[17px]">
                    {higher.field}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-[14.5px] text-[#DEDAEF]">
                <span className="font-medium">{higher.institution}</span>
                {higher.location && (
                  <span className="inline-flex items-center gap-1.5 text-[#A6A1BA]">
                    <MapPin className="h-3.5 w-3.5 text-[#B44AFF]" strokeWidth={1.85} />
                    {higher.location}
                  </span>
                )}
              </div>
            </motion.article>
          )}

          {/* Secondary School Credentials Stacked Cleanly */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {secondary.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: 0.08 + idx * 0.09,
                  ease: EASE_COSMIC,
                }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080513]/74 p-6 backdrop-blur-md transition-colors duration-250 hover:border-[#B44AFF]/30 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03]">
                      <Award
                        className="h-4 w-4 text-[#C084FC]"
                        strokeWidth={1.8}
                      />
                    </span>
                    <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#F5F2FB]">
                      {item.institution}
                    </h3>
                  </div>

                  <span className="shrink-0 font-mono text-[11.5px] font-medium text-[#B8A4E6]">
                    {item.period}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  {item.board && (
                    <span className="font-mono text-[11px] tracking-[0.1em] text-[#9E98B5] uppercase">
                      {item.board}
                    </span>
                  )}
                  {item.score && (
                    <span className="rounded-lg border border-white/[0.08] bg-[#100922]/85 px-2.5 py-1 font-mono text-[12.5px] font-medium text-[#EAE4FB]">
                      Score: {item.score}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
