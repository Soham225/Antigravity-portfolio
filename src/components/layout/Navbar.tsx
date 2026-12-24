"use client";

import { useEffect, useRef, useState, useCallback, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { profile, type SocialLink } from "@/data/profile";
import { cn } from "@/lib/utils";

function NavSocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[18px] w-[18px]"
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
          className="h-[17px] w-[17px]"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "email":
      return <Mail className="h-[18px] w-[18px]" strokeWidth={1.85} />;
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track all section IDs for accurate active highlight across desktop & mobile
  useEffect(() => {
    const allIds = Array.from(
      new Set([
        ...profile.navigation.map((item) => item.sectionId),
        ...profile.mobileNavigation.map((item) => item.sectionId),
      ])
    );

    const targets = allIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.08, 0.25, 0.5],
      }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        clearTimeout(scrollTimerRef.current);
      }
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string, delayMs: number) => {
      if (scrollTimerRef.current !== null) {
        clearTimeout(scrollTimerRef.current);
      }

      const performScroll = () => {
        // Ensure scrolling is always unlocked before computing & executing scroll
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";

        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.replaceState(null, "", "#top");
          return;
        }

        const target = document.getElementById(sectionId);
        if (!target) return;

        const navEl = headerRef.current?.querySelector("nav");
        const navOffset = navEl ? navEl.getBoundingClientRect().height : 72;
        const targetTop = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - navOffset
        );

        window.scrollTo({ top: targetTop, behavior: "smooth" });
        window.history.replaceState(null, "", `#${sectionId}`);
      };

      if (delayMs > 0) {
        scrollTimerRef.current = setTimeout(performScroll, delayMs);
      } else {
        performScroll();
      }
    },
    []
  );

  const handleNavClick = useCallback(
    (
      event: MouseEvent<HTMLAnchorElement>,
      sectionId: string,
      fromMobile = false
    ) => {
      event.preventDefault();
      setActiveSection(sectionId);

      // Unlock body scroll synchronously so mobile Safari / Chrome do not cancel scrolling
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";

      if (fromMobile) {
        setMobileMenuOpen(false);
        // Brief delay lets the drawer begin collapsing so layout offsets settle cleanly
        scrollToSection(sectionId, 90);
      } else {
        scrollToSection(sectionId, 0);
      }
    },
    [scrollToSection]
  );

  const handleBrandClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setActiveSection("top");
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      setMobileMenuOpen(false);
      scrollToSection("top", mobileMenuOpen ? 80 : 0);
    },
    [mobileMenuOpen, scrollToSection]
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300 ease-out",
        scrolled || mobileMenuOpen
          ? "border-b border-[#B44AFF]/16 bg-[#03020A]/86 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.92)] backdrop-blur-lg"
          : "border-b border-white/[0.04] bg-[#020207]/42 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between px-6 sm:px-8 md:h-[74px] lg:px-10"
      >
        {/* Left — Circular Brand Emblem + Wordmark */}
        <a
          href="#top"
          onClick={handleBrandClick}
          className="group inline-flex items-center gap-3 py-1 transition-colors duration-200"
        >
          <BrandLogo size={32} />
          <span className="text-[13px] font-semibold tracking-[0.2em] text-[#F8F7FF] transition-colors duration-200 group-hover:text-white sm:text-[13.5px]">
            {profile.hero.eyebrowName}
          </span>
        </a>

        {/* Center — Subtle, Refined Desktop Navigation Links */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-3">
          {profile.navigation.map((item) => {
            const isActive = activeSection === item.sectionId;

            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={(event) =>
                    handleNavClick(event, item.sectionId, false)
                  }
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative inline-flex items-center px-3.5 py-2 text-[14px] font-medium tracking-[0.015em] transition-colors duration-200 lg:px-4 lg:text-[14.5px]",
                    isActive
                      ? "text-[#F8F7FF]"
                      : "text-[#ABA6C0] hover:text-[#F8F7FF]"
                  )}
                >
                  <span className="relative transition-[text-shadow] duration-200 group-hover:[text-shadow:0_0_14px_rgba(180,74,255,0.45)]">
                    {item.label}
                  </span>

                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute right-3.5 bottom-0.5 left-3.5 h-px bg-[#B44AFF]/80 lg:right-4 lg:left-4"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 bottom-0.5 left-3.5 h-px bg-[#B44AFF]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:right-4 lg:left-4"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right — Clean Frameless Social Links */}
        <div
          className="hidden items-center gap-2 md:flex lg:gap-2.5"
          aria-label="Header social links"
        >
          {profile.socials.map((social) => {
            const isEmail = social.id === "email";
            return (
              <a
                key={social.id}
                href={social.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#ABA6C0] transition-colors duration-200 hover:text-[#D8B4FE]"
              >
                <NavSocialIcon id={social.id} />
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-panel"
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#C8C3D9] transition-colors duration-200 hover:bg-white/[0.06] hover:text-[#F8F7FF] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-[21px] w-[21px]" strokeWidth={1.75} />
          ) : (
            <Menu className="h-[21px] w-[21px]" strokeWidth={1.75} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer — All 8 Verified Sections */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-68px)] overflow-y-auto overscroll-contain border-b border-white/[0.08] bg-[#04030C]/98 backdrop-blur-xl md:hidden"
          >
            <div className="px-6 pt-2 pb-6">
              <ul className="flex flex-col">
                {profile.mobileNavigation.map((item, idx) => {
                  const isActive = activeSection === item.sectionId;

                  return (
                    <motion.li
                      key={item.sectionId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{
                        duration: 0.16,
                        delay: idx * 0.02,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(event) =>
                          handleNavClick(event, item.sectionId, true)
                        }
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex min-h-[46px] touch-manipulation items-center justify-between border-b border-white/[0.05] text-[15.5px] font-medium tracking-[0.015em] transition-colors duration-200 last:border-b-0",
                          isActive
                            ? "text-[#FFFFFF]"
                            : "text-[#ABA6C0] hover:text-[#FFFFFF]"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Mobile Social Icons */}
              <div className="mt-4 flex items-center gap-4 border-t border-white/[0.07] pt-4">
                {profile.socials.map((social) => {
                  const isEmail = social.id === "email";
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#ABA6C0] transition-colors duration-200 hover:text-[#F8F7FF]"
                    >
                      <NavSocialIcon id={social.id} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
