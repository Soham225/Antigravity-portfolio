import Image from "next/image";

/**
 * Full-section seamless Milky Way spiral galaxy background for the About section.
 * Positioned centrally behind both columns between the intro and capability rows.
 * `mix-blend-screen` sits directly on the outer masked container (no nested
 * stacking-context trap), so pure black pixels dissolve 100% invisibly into
 * the live cosmic starfield canvas with zero rectangular frame on any browser.
 */
export function AboutGalaxyBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-screen select-none"
      >
        <div
          className="cosmic-drift-slow absolute top-[36%] left-1/2 aspect-[16/9] w-[142vw] max-w-[660px] -translate-x-1/2 -translate-y-1/2 sm:top-[37%] sm:w-[118vw] sm:max-w-[840px] lg:top-[39%] lg:left-[47%] lg:w-[980px] lg:max-w-none xl:w-[1180px] 2xl:w-[1320px]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 46% 43% at 50% 50%, #000 30%, rgba(0,0,0,0.65) 56%, transparent 88%)",
            maskImage:
              "radial-gradient(ellipse 46% 43% at 50% 50%, #000 30%, rgba(0,0,0,0.65) 56%, transparent 88%)",
          }}
        >
          <Image
            src="/images/cosmic/milky-way-galaxy.jpg"
            alt=""
            fill
            sizes="(max-width: 640px) 660px, (max-width: 1024px) 840px, 1320px"
            className="object-cover opacity-[0.42] brightness-[0.88] contrast-[1.15] sm:opacity-[0.48] lg:opacity-[0.58]"
          />
        </div>
      </div>

      {/* Foreground readability scrims kept outside blend-mode context */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 42% 48% at 22% 30%, rgba(2, 2, 7, 0.56) 0%, rgba(2, 2, 7, 0) 72%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, rgba(2, 2, 7, 0.9) 0%, rgba(2, 2, 7, 0) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              "linear-gradient(to top, rgba(2, 2, 7, 0.92) 0%, rgba(2, 2, 7, 0) 100%)",
          }}
        />
      </div>
    </>
  );
}

/**
 * Full-section seamless Gargantua-inspired violet black hole background for
 * the Contact section. Centered behind the overall Contact composition between
 * the left contact details and the right form panel.
 * `mix-blend-screen` is placed on the outer container so pure black disappears
 * cleanly against the live starfield with zero rectangular borders.
 */
export function ContactBlackHoleBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-screen select-none"
      >
        <div
          className="cosmic-drift-slow absolute top-[45%] left-1/2 aspect-[16/9] w-[148vw] max-w-[600px] -translate-x-1/2 -translate-y-1/2 sm:top-[47%] sm:w-[120vw] sm:max-w-[820px] lg:top-[50%] lg:left-[47%] lg:w-[920px] lg:max-w-none xl:w-[1080px] 2xl:w-[1220px]"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 45% 43% at 50% 50%, #000 32%, rgba(0,0,0,0.62) 58%, transparent 88%)",
            maskImage:
              "radial-gradient(ellipse 45% 43% at 50% 50%, #000 32%, rgba(0,0,0,0.62) 58%, transparent 88%)",
          }}
        >
          <Image
            src="/images/cosmic/violet-black-hole.jpg"
            alt=""
            fill
            sizes="(max-width: 640px) 600px, (max-width: 1024px) 820px, 1220px"
            className="object-cover opacity-[0.44] brightness-[0.9] contrast-[1.16] sm:opacity-[0.5] lg:opacity-[0.6]"
          />
        </div>
      </div>

      {/* Foreground readability scrims kept outside blend-mode context */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 40% 54% at 22% 48%, rgba(2, 2, 7, 0.58) 0%, rgba(2, 2, 7, 0) 74%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, rgba(2, 2, 7, 0.92) 0%, rgba(2, 2, 7, 0) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, rgba(2, 2, 7, 0.88) 0%, rgba(2, 2, 7, 0) 100%)",
          }}
        />
      </div>
    </>
  );
}
