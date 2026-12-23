"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { OrbitalConstellation } from "@/components/sections/OrbitalConstellation";
import { profile, type SocialLink } from "@/data/profile";
import { useCallback, type MouseEvent } from "react";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[17px] w-[17px]"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[16px] w-[16px]"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "email":
      return <Mail className="h-[17px] w-[17px]" strokeWidth={1.8} />;
  }
}

export function Hero() {
  const { hero, socials } = profile;

  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    },
    []
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh w-full items-center overflow-hidden px-6 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-20 lg:px-10 lg:pt-24 lg:pb-12"
    >
      {/* Balanced Two-Column Space Scene Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 xl:gap-12">
        {/* LEFT COLUMN — Slightly shifted right on desktop for better balance */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:pl-10 lg:text-left xl:pl-12">
          {/* Professional Identity Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_COSMIC }}
            className="mb-7 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#B44AFF]/26 bg-[#0B0616]/72 px-4 py-1.5 backdrop-blur-md sm:flex-nowrap lg:justify-start"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] via-[#B44AFF] to-[#9333FF] shadow-[0_0_8px_rgba(224,68,255,0.9)]"
              />
              <span className="text-[11px] font-medium tracking-[0.18em] text-[#F8F7FF] uppercase sm:text-[11.5px]">
                {hero.eyebrowName}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[#B44AFF]/32 sm:block"
            />
            <span className="text-[10.5px] font-normal tracking-[0.15em] text-[#B0ACC4] uppercase whitespace-nowrap sm:text-[11.5px]">
              {hero.eyebrowRole}
            </span>
          </motion.div>

          {/* Main Heading — Substantial, Clean Line Balance */}
          <h1
            id="hero-heading"
            className="text-balance text-[clamp(2.25rem,4.15vw,4.05rem)] leading-[1.08] font-semibold tracking-[-0.032em] text-[#F8F7FF]"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.26, ease: EASE_COSMIC }}
              >
                {hero.headlinePrimary}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.38, ease: EASE_COSMIC }}
              >
                <span className="text-[#F8F7FF]">
                  {hero.headlineSecondaryPrefix}
                </span>
                <span className="text-cosmic-gradient">
                  {hero.headlineHighlight}
                </span>
              </motion.span>
            </span>
          </h1>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: EASE_COSMIC }}
            className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.74] font-normal text-[#B0ACC4] sm:mt-7 sm:text-[17px] lg:text-[17.5px]"
          >
            {hero.description}
          </motion.p>

          {/* CTA Actions — Diagonal Sliding-Shine Hover Effect */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.62, ease: EASE_COSMIC }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:w-auto sm:flex-row lg:justify-start"
          >
            {/* Primary CTA — Preserved gradient with diagonal violet-white shine sweep */}
            <a
              href={hero.primaryCta.href}
              onClick={(event) => handleAnchorClick(event, hero.primaryCta.href)}
              className="btn-shine-primary group inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C22CE] via-[#9333FF] to-[#A855F7] px-7 text-[14.5px] font-medium tracking-[0.01em] text-[#FFFFFF] shadow-[0_8px_26px_-10px_rgba(147,51,255,0.62),inset_0_1px_0_rgba(255,255,255,0.2)] sm:w-auto"
            >
              <span className="relative z-10">{hero.primaryCta.label}</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
                strokeWidth={2}
              />
            </a>

            {/* Secondary CTA — Preserved dark surface & border with subtle lavender-white shine sweep */}
            <a
              href={hero.secondaryCta.href}
              onClick={(event) =>
                handleAnchorClick(event, hero.secondaryCta.href)
              }
              className="btn-shine-secondary group inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#090613]/72 px-7 text-[14.5px] font-medium tracking-[0.01em] text-[#E6E3F4] sm:w-auto"
            >
              <span className="relative z-10">{hero.secondaryCta.label}</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 text-[#A8A2BF] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
                strokeWidth={1.85}
              />
            </a>
          </motion.div>

          {/* Subtle Social Links — Clean, Understated Hover */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.74, ease: EASE_COSMIC }}
            className="mt-9 flex items-center gap-3"
            aria-label="Social links"
          >
            {socials.map((social) => {
              const isEmail = social.id === "email";
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={
                    social.isPlaceholder
                      ? `${social.label} (placeholder link — update in src/data/profile.ts)`
                      : social.label
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#070510]/65 text-[#A49EB9] transition-colors duration-200 hover:border-white/[0.18] hover:text-[#F8F7FF]"
                >
                  <SocialIcon id={social.id} />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Enlarged Orbital Technology Constellation & Portrait Core */}
        <div className="order-1 flex w-full items-center justify-center lg:order-2 lg:justify-end">
          <OrbitalConstellation />
        </div>
      </div>
    </section>
  );
}
