export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  /** True when the URL still needs to be replaced with a live profile link. */
  isPlaceholder: boolean;
}

export interface HeroContent {
  eyebrowName: string;
  eyebrowRole: string;
  headlinePrimary: string;
  headlineSecondaryPrefix: string;
  headlineHighlight: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface ProfileData {
  name: string;
  role: string;
  shortBio: string;
  location?: string;
  siteUrl: string;
  portrait: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  navigation: NavItem[];
  mobileNavigation: NavItem[];
  hero: HeroContent;
  socials: SocialLink[];
}

export const profile: ProfileData = {
  name: "Soham",
  role: "Technology | AI | Digital Systems",
  shortBio:
    "Working across technology, AI-powered applications, automation, software, data management, and digital systems.",
  // PLACEHOLDER: Replace with your live deployed domain once configured.
  siteUrl: "https://example.com",

  portrait: {
    src: "/images/soham-portrait.webp",
    alt: "Portrait of Soham",
    width: 828,
    height: 1104,
  },

  navigation: [
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],

  mobileNavigation: [
    { label: "Home", href: "#top", sectionId: "top" },
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Education", href: "#education", sectionId: "education" },
    { label: "Certifications", href: "#certifications", sectionId: "certifications" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],

  hero: {
    eyebrowName: "SOHAM",
    eyebrowRole: "TECHNOLOGY | AI | DIGITAL SYSTEMS",
    headlinePrimary: "Building Digital Solutions.",
    headlineSecondaryPrefix: "Creating ",
    headlineHighlight: "Real-World Impact.",
    description:
      "I'm Soham, working across technology, digital systems, AI-powered applications, and data-driven solutions. I build, implement, and manage technology that addresses practical challenges.",
    primaryCta: {
      label: "Explore My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Get In Touch",
      href: "#contact",
    },
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Soham225",
      isPlaceholder: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/soham225",
      isPlaceholder: false,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:sohamdutta225@gmail.com",
      isPlaceholder: false,
    },
  ],
};
