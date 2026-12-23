import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

/**
 * Circular coding-inspired brand emblem for Soham Dutta:
 * Perfectly circular frame with generous internal padding around a
 * centered < / > symbol in restrained violet, purple, and cool-blue gradients.
 */
export function BrandLogo({ className, size = 32 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(
        "aspect-square shrink-0 rounded-full transition-[filter] duration-200 group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.38)]",
        className
      )}
    >
      <defs>
        <linearGradient
          id="sd-circle-frame"
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#C084FC" stopOpacity="0.52" />
          <stop offset="52%" stopColor="#9333FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient
          id="sd-circle-left"
          x1="10"
          y1="15"
          x2="16"
          y2="25"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5EDFF" />
          <stop offset="55%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#9333FF" />
        </linearGradient>
        <linearGradient
          id="sd-circle-slash"
          x1="22"
          y1="12.5"
          x2="18"
          y2="27.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F0ABFC" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient
          id="sd-circle-right"
          x1="24"
          y1="15"
          x2="30"
          y2="25"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
      </defs>

      {/* Perfectly circular outer emblem */}
      <circle
        cx="20"
        cy="20"
        r="18.75"
        fill="#080514"
        stroke="url(#sd-circle-frame)"
        strokeWidth="1.25"
      />

      {/* Centered < / > symbol with comfortable internal breathing room */}
      <path
        d="M15.4 16L10.8 20L15.4 24"
        stroke="url(#sd-circle-left)"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.9 13.4L18.1 26.6"
        stroke="url(#sd-circle-slash)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24.6 16L29.2 20L24.6 24"
        stroke="url(#sd-circle-right)"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
