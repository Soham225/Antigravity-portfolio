"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import {
  projects,
  projectsSectionContent,
  type Project,
} from "@/data/projects";
import { SpreadsheetConceptMockup } from "@/components/sections/SpreadsheetConceptMockup";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

function GitHubMark({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

/**
 * Minimal dark browser-window frame showcasing real screenshots cleanly
 * without heavy decoration or visual clutter.
 */
function BrowserPreview({ project }: { project: Project }) {
  if (!project.image) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#06040D]">
      {/* Subtle window chrome bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] bg-[#0B0718]/90 px-3.5 py-2">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/[0.16]" />
          <span className="h-2 w-2 rounded-full bg-white/[0.16]" />
          <span className="h-2 w-2 rounded-full bg-[#B44AFF]/55" />
        </div>

        {project.previewHost && (
          <span className="max-w-[70%] truncate rounded bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.01em] text-[#9E98B5]">
            {project.previewHost}
          </span>
        )}

        <span aria-hidden="true" className="w-8" />
      </div>

      {/* Consistent 16:9 screenshot frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#04030A]">
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

function ProjectActions({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) return null;

  return (
    <div className="relative z-30 mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-4">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open Live Demo for ${project.title}`}
          className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-[#B44AFF]/36 bg-[#9333FF]/[0.14] px-3.5 py-2 text-[12.5px] font-medium text-[#F5EEFF] transition-colors duration-200 hover:border-[#C084FC]/60 hover:bg-[#9333FF]/[0.24]"
        >
          <ExternalLink
            className="h-3.5 w-3.5 text-[#D8B4FE] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            strokeWidth={1.9}
          />
          <span>Live Demo</span>
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View GitHub repository for ${project.title}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.11] bg-white/[0.025] px-3.5 py-2 text-[12.5px] font-medium text-[#D5D0E6] transition-colors duration-200 hover:border-[#B44AFF]/38 hover:bg-white/[0.05] hover:text-white"
        >
          <GitHubMark className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      )}

      {project.isConceptualImage && project.conceptNote && (
        <span className="ml-auto hidden text-[10.5px] text-[#837D9B] italic sm:inline">
          {project.conceptNote}
        </span>
      )}
    </div>
  );
}

function FeaturedProjectBody({ project }: { project: Project }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#B8A4E6] uppercase">
          {project.category}
        </span>
      </div>

      <h4 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#F8F7FF] sm:text-[24px]">
        {project.title}
      </h4>

      <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.65] text-[#B3AEC8]">
        {project.description}
      </p>

      <ul className="mt-4 flex-1 space-y-1.5">
        {project.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex items-start gap-2.5 text-[12.5px] leading-[1.5] text-[#CFC9E2]"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B44AFF]/80"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/[0.07] bg-[#0D081D]/80 px-2.5 py-1 text-[10.5px] font-medium text-[#C8C2DC]"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.isConceptualImage && project.conceptNote && (
        <p className="mt-3 text-[10.5px] text-[#837D9B] italic sm:hidden">
          {project.conceptNote}
        </p>
      )}

      <ProjectActions project={project} />
    </div>
  );
}

export function Projects() {
  const flagship = projects.find((p) => p.tier === "flagship");
  const featuredApps = projects.filter((p) => p.tier === "featured");
  const primaryPair = featuredApps.slice(0, 2); // HireNest & AXON (real screenshots)
  const secondaryFeature = featuredApps[2]; // Terra-Indica (wide horizontal showcase)

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 px-6 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Subtle section boundary hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Restrained violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 left-[-10%] h-[460px] w-[460px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 255, 0.14) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(72px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: EASE_COSMIC }}
          className="max-w-2xl"
        >
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
            />
            <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
              {projectsSectionContent.eyebrow}
            </span>
          </div>

          <h2
            id="projects-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
          >
            <span>{projectsSectionContent.titlePrimary}</span>
            <span className="text-cosmic-gradient">
              {projectsSectionContent.titleHighlight}
            </span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A4A0B8] sm:text-[16.5px]">
            {projectsSectionContent.description}
          </p>
        </motion.div>

        {/* FLAGSHIP FEATURED PROJECT — Soham Excel */}
        {flagship && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EASE_COSMIC }}
            className="mt-12 lg:mt-14"
          >
            <TiltCard maxTilt={1.6} className="rounded-3xl">
              <article className="rounded-3xl border border-white/[0.09] bg-[#080513]/76 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/32 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-11">
                  <motion.div
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: 0.08, ease: EASE_COSMIC }}
                  >
                    {flagship.statusLabel && (
                      <span className="inline-flex items-center rounded-full border border-[#B44AFF]/28 bg-[#9333FF]/[0.1] px-3 py-1 text-[10.5px] font-medium tracking-[0.06em] text-[#D8B4FE] uppercase">
                        {flagship.statusLabel}
                      </span>
                    )}

                    <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.3rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#F8F7FF]">
                      {flagship.title}
                    </h3>

                    <p className="mt-1.5 text-[13.5px] font-medium text-[#B8A4E6]">
                      {flagship.category}
                    </p>

                    <p className="mt-4 text-[14.5px] leading-[1.7] text-[#B3AEC8]">
                      {flagship.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {flagship.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#DAD5EA]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B44AFF]/90"
                            strokeWidth={1.9}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {flagship.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.08] bg-[#0E091E]/85 px-2.5 py-1 text-[11px] font-medium text-[#CCC6E0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 32, scale: 0.98 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.74, delay: 0.14, ease: EASE_COSMIC }}
                    className="w-full min-w-0"
                  >
                    {flagship.useSpreadsheetMockup && (
                      <SpreadsheetConceptMockup />
                    )}
                  </motion.div>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        )}

        {/* FEATURED APPLICATIONS — Generous 2-Col Real Screenshots + Wide Horizontal Feature */}
        {featuredApps.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <h3 className="mb-7 text-[12px] font-medium tracking-[0.2em] text-[#B8A4E6] uppercase">
              {projectsSectionContent.featuredHeading}
            </h3>

            {/* Row 1: HireNest & AXON — spacious 2-column browser-framed 3D tilt cards */}
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
              {primaryPair.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: idx === 0 ? -30 : 30, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.68,
                    delay: idx * 0.1,
                    ease: EASE_COSMIC,
                  }}
                  className="h-full"
                >
                  <TiltCard maxTilt={3} className="rounded-2xl">
                    <article
                      className={cn(
                        "group flex h-full flex-col rounded-2xl border border-white/[0.09] bg-[#080513]/78 p-4 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/36 sm:p-5"
                      )}
                    >
                      <BrowserPreview project={project} />

                      <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
                        <FeaturedProjectBody project={project} />
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </div>

            {/* Row 2: Terra-Indica — wide horizontal editorial showcase (zero orphan slots) */}
            {secondaryFeature && (
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_COSMIC }}
                className="mt-7"
              >
                <TiltCard maxTilt={2.2} className="rounded-2xl">
                  <article className="group grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/[0.09] bg-[#080513]/78 p-4 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/36 sm:p-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:p-6">
                    <motion.div
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.68, delay: 0.1, ease: EASE_COSMIC }}
                    >
                      <BrowserPreview project={secondaryFeature} />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.68, delay: 0.16, ease: EASE_COSMIC }}
                      className="flex flex-col px-1 pb-1 lg:pr-2"
                    >
                      <FeaturedProjectBody project={secondaryFeature} />
                    </motion.div>
                  </article>
                </TiltCard>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
