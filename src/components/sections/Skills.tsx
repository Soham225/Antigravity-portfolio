"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skillsData } from "@/data/skills";
import { SkillIcon } from "@/components/sections/SkillIcons";
import { cn } from "@/lib/utils";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const visibleCategories =
    activeCategoryId === "all"
      ? skillsData.categories
      : skillsData.categories.filter((cat) => cat.id === activeCategoryId);

  const tabs = [
    { id: "all", label: "All Capabilities" },
    ...skillsData.categories.map((cat) => ({
      id: cat.id,
      label: cat.tabLabel,
    })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 px-6 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Subtle section boundary hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Restrained ambient violet glow tucked right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-[-10%] h-[440px] w-[440px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.14) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(68px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: EASE_COSMIC }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
            />
            <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
              {skillsData.eyebrow}
            </span>
          </div>

          <h2
            id="skills-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
          >
            {skillsData.title}
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A4A0B8] sm:text-[16.5px]">
            {skillsData.description}
          </p>
        </motion.div>

        {/* Interactive Category Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_COSMIC }}
          className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:mt-12 sm:gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {tabs.map((tab) => {
            const isSelected = activeCategoryId === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategoryId(tab.id)}
                className={cn(
                  "relative min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 sm:text-[13.5px]",
                  isSelected
                    ? "text-[#FFFFFF]"
                    : "text-[#A4A0B8] hover:text-[#EAE6F7]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-active-tab"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full border border-[#B44AFF]/40 bg-[#9333FF]/[0.16] shadow-[0_0_18px_-8px_rgba(180,74,255,0.65)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Grouped Capability Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_COSMIC }}
            className={cn(
              "mt-10 grid gap-5 sm:mt-12 lg:gap-6",
              activeCategoryId === "all"
                ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                : "mx-auto max-w-3xl grid-cols-1"
            )}
          >
            {visibleCategories.map((category, catIdx) => {
              const colMod = catIdx % 3;
              const entryInitial =
                activeCategoryId !== "all"
                  ? { opacity: 0, y: 22, scale: 0.98 }
                  : colMod === 0
                    ? { opacity: 0, x: -26, y: 10 }
                    : colMod === 2
                      ? { opacity: 0, x: 26, y: 10 }
                      : { opacity: 0, y: 26, scale: 0.98 };

              return (
              <motion.div
                key={category.id}
                initial={entryInitial}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.62,
                  delay: activeCategoryId === "all" ? catIdx * 0.065 : 0,
                  ease: EASE_COSMIC,
                }}
                className="group/panel flex flex-col rounded-2xl border border-white/[0.08] bg-[#080513]/72 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/28 sm:p-7"
              >
                <div className="mb-5 border-b border-white/[0.06] pb-4">
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#F8F7FF]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#9A94B2]">
                    {category.description}
                  </p>
                </div>

                {/* Technology & Capability Chips (zero subjective % bars) */}
                <ul
                  className={cn(
                    "grid gap-2.5",
                    activeCategoryId === "all"
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                  )}
                >
                  {category.items.map((skill) => (
                    <li
                      key={skill.id}
                      className="group/skill flex min-h-[46px] items-center gap-3 rounded-xl border border-white/[0.06] bg-[#0D081C]/65 px-3.5 py-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#B44AFF]/42 hover:bg-[#160B2E]/78"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] ring-1 ring-white/[0.06] transition-colors duration-200 group-hover/skill:ring-[#B44AFF]/35">
                        <SkillIcon id={skill.icon} className="h-[17px] w-[17px]" />
                      </span>
                      <span className="text-[13px] font-medium leading-[1.3] text-[#DDD8EC] transition-colors duration-200 group-hover/skill:text-[#FFFFFF]">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
