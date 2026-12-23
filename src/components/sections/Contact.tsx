"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { contactData, type ContactMethod } from "@/data/contact";
import { cn } from "@/lib/utils";

const EASE_COSMIC = [0.22, 1, 0.36, 1] as const;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function ContactIcon({ id }: { id: ContactMethod["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-[18px] w-[18px] text-[#C084FC]" strokeWidth={1.8} />;
    case "phone":
      return <Phone className="h-[18px] w-[18px] text-[#86EFAC]" strokeWidth={1.8} />;
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[17px] w-[17px] text-[#93C5FD]"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-[18px] w-[18px] text-[#EAE6F7]"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
  }
}

/**
 * Builds a properly encoded mailto: fallback URL.
 * Swap this helper for a free email endpoint (e.g. Formspree, Web3Forms, or
 * Resend via a Next.js Route Handler) whenever backend email delivery is configured.
 */
function buildMailtoHref(values: FormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  );
  return `mailto:${contactData.email}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoLaunched, setMailtoLaunched] = useState(false);
  const [copiedId, setCopiedId] = useState<"email" | "phone" | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Please enter your name.";
    if (!data.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.subject.trim()) next.subject = "Please add a subject.";
    if (data.message.trim().length < 10) {
      next.message = "Please include a short message (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (mailtoLaunched) setMailtoLaunched(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMailtoLaunched(false);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(values);
    window.location.href = href;
    setMailtoLaunched(true);
  };

  const handleCopyValue = async (id: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable — mailto:/tel: links remain directly usable.
    }
  };

  const inputBaseClass =
    "w-full rounded-xl border bg-[#06040F]/85 px-4 py-3 text-[14px] text-[#F8F7FF] placeholder:text-[#746E8C] transition-colors duration-200 focus:border-[#B44AFF]/65 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B44AFF]/55";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 px-6 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Subtle section boundary hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[min(92%,1180px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#B44AFF]/28 to-transparent"
      />

      {/* Whisper-soft closing cosmic horizon glow (no distracting planet shape) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-10 h-[440px] w-[440px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 255, 0.14) 0%, rgba(2, 2, 7, 0) 72%)",
          filter: "blur(72px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-56 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 68% 90% at 50% 100%, rgba(88, 28, 135, 0.22) 0%, rgba(30, 58, 138, 0.09) 42%, rgba(2, 2, 7, 0) 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          {/* Left Column — Heading, CTA & Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.72, ease: EASE_COSMIC }}
          >
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#F0ABFC] to-[#9333FF] shadow-[0_0_8px_rgba(180,74,255,0.85)]"
              />
              <span className="text-[11.5px] font-medium tracking-[0.2em] text-[#C4B5FD] uppercase">
                {contactData.eyebrow}
              </span>
            </div>

            <h2
              id="contact-heading"
              className="text-balance text-[clamp(2.05rem,3.8vw,3.3rem)] leading-[1.09] font-semibold tracking-[-0.032em] text-[#F8F7FF]"
            >
              <span>{contactData.titlePrimary}</span>
              <span className="text-cosmic-gradient block sm:inline">
                {contactData.titleHighlight}
              </span>
            </h2>

            <p className="mt-5 max-w-[48ch] text-[15.5px] leading-[1.74] text-[#B0ACC4] sm:text-[16.5px]">
              {contactData.description}
            </p>

            {/* Primary CTA — opens default email app */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${contactData.email}`}
                className="btn-shine-primary group inline-flex h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C22CE] via-[#9333FF] to-[#A855F7] px-6 text-[14.5px] font-medium text-[#FFFFFF] shadow-[0_8px_26px_-10px_rgba(147,51,255,0.62),inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                <Mail className="relative z-10 h-4 w-4" strokeWidth={1.9} />
                <span className="relative z-10">{contactData.primaryCtaLabel}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#9E98B5]">
                <MapPin className="h-3.5 w-3.5 text-[#B44AFF]" strokeWidth={1.85} />
                {contactData.location}
              </span>
            </div>

            {/* Direct Verified Contact Methods */}
            <div className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {contactData.methods.map((method) => (
                <div
                  key={method.id}
                  className="group flex items-center justify-between gap-3 py-4"
                >
                  <a
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-[#0B0718]/80 transition-colors duration-200 group-hover:border-[#B44AFF]/40">
                      <ContactIcon id={method.id} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#9A94B2] uppercase">
                        {method.label}
                      </p>
                      <p className="truncate text-[14.5px] font-medium text-[#EAE6F7] transition-colors duration-200 group-hover:text-white">
                        {method.value}
                      </p>
                    </div>
                  </a>

                  {method.id === "email" || method.id === "phone" ? (
                    <button
                      type="button"
                      onClick={() => handleCopyValue(method.id as "email" | "phone", method.value)}
                      aria-label={
                        copiedId === method.id
                          ? `${method.label} copied`
                          : `Copy ${method.label.toLowerCase()}`
                      }
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.025] text-[#B8B2CE] transition-colors duration-200 hover:border-[#B44AFF]/40 hover:text-white"
                    >
                      {copiedId === method.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-300" strokeWidth={2.2} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.85} />
                      )}
                    </button>
                  ) : (
                    <a
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${method.label} in new tab`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#9E98B5] transition-colors duration-200 hover:text-[#D8B4FE]"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Minimal Validated Contact Form (Honest Mailto Fallback) */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.985 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.74, delay: 0.1, ease: EASE_COSMIC }}
            className="rounded-3xl border border-white/[0.09] bg-[#080513]/78 p-6 backdrop-blur-md sm:p-8 lg:p-9"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[12.5px] font-medium text-[#D7D2E8]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(event) => handleChange("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={cn(
                      inputBaseClass,
                      errors.name ? "border-rose-400/60" : "border-white/[0.1]"
                    )}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-rose-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[12.5px] font-medium text-[#D7D2E8]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(event) => handleChange("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={cn(
                      inputBaseClass,
                      errors.email ? "border-rose-400/60" : "border-white/[0.1]"
                    )}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-rose-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-[12.5px] font-medium text-[#D7D2E8]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  value={values.subject}
                  onChange={(event) => handleChange("subject", event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                  className={cn(
                    inputBaseClass,
                    errors.subject ? "border-rose-400/60" : "border-white/[0.1]"
                  )}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[12.5px] font-medium text-[#D7D2E8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share a brief overview of your message, opportunity, or project..."
                  value={values.message}
                  onChange={(event) => handleChange("message", event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={cn(
                    inputBaseClass,
                    "resize-y",
                    errors.message ? "border-rose-400/60" : "border-white/[0.1]"
                  )}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-shine-primary group inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C22CE] via-[#9333FF] to-[#A855F7] px-6 text-[14.5px] font-medium text-[#FFFFFF] shadow-[0_8px_26px_-10px_rgba(147,51,255,0.62),inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                <span className="relative z-10">Send Message</span>
                <Send
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                />
              </button>

              {mailtoLaunched ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#B44AFF]/28 bg-[#9333FF]/[0.1] px-4 py-3 text-[12.5px] leading-[1.55] text-[#E6DCF9]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B4FE]" strokeWidth={1.9} />
                  <span>
                    Your email client was launched with your message pre-filled to{" "}
                    <span className="font-medium text-white">{contactData.email}</span>.
                    Please send it from your email app to complete delivery.
                  </span>
                </div>
              ) : (
                <p className="text-[12px] leading-[1.6] text-[#8E88A8]">
                  {contactData.formNote}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
