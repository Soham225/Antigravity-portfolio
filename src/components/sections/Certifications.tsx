"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BarChart3,
  Braces,
  ExternalLink,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import {
  certifications,
  certificationsSectionContent,
  type CertificationEntry,
  type CertificationIconId,
} from "@/data/certifications";
import { TiltCard } from "@/components/ui/TiltCard";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;

function CertificationIcon({ id }: { id: CertificationIconId }) {
  switch (id) {
    case "ai":
      return <Sparkles className="h-[17px] w-[17px] text-[#E879F9]" strokeWidth={1.8} />;
    case "analytics":
      return <BarChart3 className="h-[17px] w-[17px] text-[#93C5FD]" strokeWidth={1.8} />;
    case "credential":
      return <Award className="h-[17px] w-[17px] text-[#C084FC]" strokeWidth={1.8} />;
    case "api":
      return <Braces className="h-[17px] w-[17px] text-[#F0ABFC]" strokeWidth={1.8} />;
  }
}

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(
    null
  );

  // Close lightbox on Escape key and lock background scrolling while open
  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative scroll-mt-20 px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Subtle section divider hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Restrained violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-[-10%] h-[380px] w-[380px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 255, 0.13) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(72px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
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
              {certificationsSectionContent.eyebrow}
            </span>
          </div>

          <h2
            id="certifications-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#F8F7FF]"
          >
            <span>{certificationsSectionContent.titlePrimary}</span>
            <span className="text-cosmic-gradient">
              {certificationsSectionContent.titleHighlight}
            </span>
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.72] text-[#A4A0B8] sm:text-[16.5px]">
            {certificationsSectionContent.description}
          </p>
        </motion.div>

        {/* Symmetrical 2x2 Credential Grid with Subtle 3D Tilt */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -26 : 26,
                y: 12,
              }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.64,
                delay: idx * 0.08,
                ease: EASE_COSMIC,
              }}
              className="h-full"
            >
              <TiltCard maxTilt={2.4} className="rounded-2xl">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080513]/76 backdrop-blur-md transition-colors duration-300 hover:border-[#B44AFF]/34">
                  {/* Framed Certificate Preview (object-contain preserves portrait & landscape certs intact) */}
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`Inspect ${cert.title} certificate`}
                      className="relative z-30 flex aspect-[16/10] w-full cursor-pointer items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#0C0818] p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B44AFF]"
                    >
                      <div className="relative h-full w-full">
                        <Image
                          src={cert.image}
                          alt={cert.imageAlt ?? cert.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] bg-[#06040D]/80 text-[#E5DDF5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </span>
                    </button>
                  )}

                  {/* Credential Details */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03]">
                          <CertificationIcon id={cert.icon} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-[#C4B5FD]">
                            {cert.issuer}
                          </p>
                          {cert.partner && (
                            <p className="truncate text-[11px] text-[#958FAD]">
                              {cert.partner}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-4 flex-1 text-[17px] leading-[1.35] font-semibold tracking-[-0.015em] text-[#F8F7FF] sm:text-[18px]">
                      {cert.title}
                    </h3>

                    <div className="relative z-30 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                      <span className="font-mono text-[11px] text-[#9E98B5]">
                        {cert.issuedDate}
                      </span>

                      <div className="flex items-center gap-2">
                        {cert.image && (
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-[11.5px] font-medium text-[#DFDAEE] transition-colors duration-200 hover:border-[#B44AFF]/45 hover:text-white"
                          >
                            <Maximize2 className="h-3 w-3" strokeWidth={1.9} />
                            <span>View Certificate</span>
                          </button>
                        )}
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#B44AFF]/36 bg-[#9333FF]/[0.14] px-3 py-1.5 text-[11.5px] font-medium text-[#F3E8FF] transition-colors duration-200 hover:border-[#C084FC]/60"
                          >
                            <ExternalLink className="h-3 w-3" strokeWidth={1.9} />
                            <span>Verify</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Accessible Full-Size Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && selectedCert.image && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020207]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_COSMIC }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#080513] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.98)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-[#F8F7FF]">
                    {selectedCert.title}
                  </p>
                  <p className="truncate text-[11.5px] text-[#A4A0B8]">
                    {selectedCert.issuer} · {selectedCert.issuedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.1] text-[#D5D0E6] transition-colors hover:border-[#B44AFF]/50 hover:text-white"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-[#04030A] p-4 sm:p-6">
                <div className="relative h-[68vh] w-full max-w-3xl">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.imageAlt ?? selectedCert.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 900px"
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
