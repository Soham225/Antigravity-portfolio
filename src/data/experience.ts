export type ResponsibilityIconId =
  | "server"
  | "database"
  | "palette"
  | "globe"
  | "search";

export interface ExperienceResponsibility {
  id: string;
  title: string;
  description: string;
  icon: ResponsibilityIconId;
  featured?: boolean;
}

export interface OrganisationalImplementation {
  id: string;
  badge: string;
  title: string;
  summary: string;
  capabilities: string[];
  tags: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  organizationType: string;
  /** Descriptive contribution scope without inventing a formal job title. */
  scopeLabel: string;
  /** Official organisation logo path (replaceable anytime). */
  logo?: string;
  logoAlt?: string;
  summary: string;
  responsibilities: ExperienceResponsibility[];
  implementation?: OrganisationalImplementation;
}

export const experienceSectionContent = {
  eyebrow: "EXPERIENCE & CONTRIBUTIONS",
  titlePrimary: "Experience & ",
  titleHighlight: "Contributions.",
  description:
    "Practical involvement across IT management, digital operations, data systems, creative communication, and organisational workflows.",
};

/**
 * Editable experience dataset.
 * Contains only verified responsibilities and contributions — no invented
 * job titles, dates, metrics, or employee counts.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: "mother-india-foundation",
    organization: "Mother India Foundation",
    organizationType: "Non-Profit Organisation",
    scopeLabel: "IT Management, Digital Operations & Organisational Support",
    logo: "/images/experience/mif-logo.png",
    logoAlt: "Mother India Foundation official logo",
    summary:
      "Contributed to the organisation's technology and digital operations, supporting IT management, data systems, website administration, creative communication and everyday organisational workflows.",
    responsibilities: [
      {
        id: "it-management",
        title: "IT Management & Technical Operations",
        description:
          "Involved in broader IT-related activities, technical problem-solving, maintaining digital workflows and supporting the organisation's day-to-day technology requirements.",
        icon: "server",
        featured: true,
      },
      {
        id: "data-systems",
        title: "Data Management & Administrative Systems",
        description:
          "Handled Excel-based data management, student information, marks, structured records, data entry and improving how the organisation manages and organises information.",
        icon: "database",
        featured: true,
      },
      {
        id: "creative-design",
        title: "Creative Design & Communication",
        description:
          "Created and worked with visual materials, banners, posters, communication graphics and other organisational design requirements using Canva.",
        icon: "palette",
      },
      {
        id: "website-admin",
        title: "Website Development & Digital Administration",
        description:
          "Helped develop, manage and deploy a website to support the organisation's online presence, alongside website administration and maintenance.",
        icon: "globe",
      },
      {
        id: "seo-presence",
        title: "SEO & Digital Presence",
        description:
          "Assisted with SEO-related improvements and supporting the organisation's online visibility and digital presence.",
        icon: "search",
      },
    ],
    implementation: {
      id: "soham-excel-implementation",
      badge: "Internal Organisational Application",
      title: "Soham Excel",
      summary:
        "An independently developed spreadsheet and data-management application used within Mother India Foundation to manage student information, marks and related organisational records.",
      capabilities: [
        "Interactive spreadsheet-style data management",
        "Student information and marks management",
        "Excel import and export",
        "Record creation, editing and management",
        "Password-based access",
        "AI-powered querying of the underlying data",
      ],
      tags: [
        "Spreadsheet System",
        "Excel Import / Export",
        "Password Access",
        "AI Data Querying",
      ],
    },
  },
];
