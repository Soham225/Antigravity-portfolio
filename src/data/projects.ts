export type ProjectTier = "flagship" | "featured";

export interface Project {
  id: string;
  title: string;
  category: string;
  tier: ProjectTier;
  description: string;
  highlights: string[];
  technologies: string[];
  /** Optional path to project preview image under /public/images/projects/. */
  image?: string;
  imageAlt?: string;
  /** Subtle host label rendered in the minimal browser frame bar. */
  previewHost?: string;
  isConceptualImage?: boolean;
  /** Uses the interactive Soham Excel conceptual spreadsheet mockup component. */
  useSpreadsheetMockup?: boolean;
  featured: boolean;
  /** Verified repository URL (omitted when private / unavailable). */
  githubUrl?: string;
  /** Verified live deployment URL (omitted when private / unavailable). */
  liveUrl?: string;
  statusLabel?: string;
  conceptNote?: string;
}

export interface StudentConceptRow {
  id: string;
  rollNo: string;
  student: string;
  math: number;
  science: number;
  english: number;
  status: "Verified" | "Review";
}

export const sohamExcelConcept = {
  appName: "Soham Excel · Records Workspace",
  columns: ["Roll", "Student (Sample)", "Math", "Science", "English", "Status"],
  rows: [
    {
      id: "s1",
      rollNo: "101",
      student: "Sample Student A",
      math: 88,
      science: 84,
      english: 90,
      status: "Verified",
    },
    {
      id: "s2",
      rollNo: "102",
      student: "Sample Student B",
      math: 76,
      science: 81,
      english: 79,
      status: "Verified",
    },
    {
      id: "s3",
      rollNo: "103",
      student: "Sample Student C",
      math: 92,
      science: 89,
      english: 86,
      status: "Verified",
    },
    {
      id: "s4",
      rollNo: "104",
      student: "Sample Student D",
      math: 64,
      science: 68,
      english: 71,
      status: "Review",
    },
    {
      id: "s5",
      rollNo: "105",
      student: "Sample Student E",
      math: 81,
      science: 79,
      english: 83,
      status: "Verified",
    },
  ] satisfies StudentConceptRow[],
  aiPrompt: "Which records are flagged for review?",
  aiResponse:
    "1 record is marked for review: Sample Student D (Roll 104, avg 67.7).",
};

export const projectsSectionContent = {
  eyebrow: "SELECTED WORK",
  titlePrimary: "Things I've ",
  titleHighlight: "Built.",
  description:
    "Verified applications, digital platforms, and practical tools developed to address real-world requirements.",
  featuredHeading: "Featured Applications",
};

/**
 * Confirmed projects sourced directly from Soham Dutta's resume, verified
 * hyperlinks, uploaded screenshots, and Soham Excel documentation.
 */
export const projects: Project[] = [
  {
    id: "soham-excel",
    title: "Soham Excel",
    category: "Custom Data Management & AI-Powered Spreadsheet Platform",
    tier: "flagship",
    featured: true,
    useSpreadsheetMockup: true,
    isConceptualImage: true,
    statusLabel: "Private Application · Organisational Use",
    description:
      "Independently built spreadsheet-management software used within Mother India Foundation for managing student information, academic marks, and related organisational records — combining Excel compatibility, flexible organisation, and Gemini-powered AI assistance.",
    highlights: [
      "Spreadsheet-style editing with add, remove & drag-and-drop organisation",
      "Student records, academic marks & Microsoft Excel import / export",
      "Password-based access and handover",
      "Integrated Gemini AI assistance for querying structured records",
    ],
    technologies: [
      "Spreadsheet Management",
      "Excel Import / Export",
      "Gemini API",
      "Data Organisation",
    ],
  },
  {
    id: "hirenest",
    title: "HireNest",
    category: "B2B SaaS Job Marketplace",
    tier: "featured",
    featured: true,
    image: "/images/projects/hirenest.jpg",
    imageAlt:
      "HireNest B2B SaaS Job Marketplace screenshot showing job filters, listings, and pagination",
    previewHost: "soham-hirenest.vercel.app",
    isConceptualImage: false,
    description:
      "Full-stack B2B marketplace for job posting and applicant tracking with role-based access control, billing, and edge protection.",
    highlights: [
      "RBAC job posting & applicant tracking dashboards",
      "Stripe subscription billing & Inngest background jobs",
      "Arcjet rate-limiting & bot protection, deployed on Vercel",
    ],
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "ShadCN/UI",
      "Stripe",
      "Inngest",
      "Arcjet",
    ],
    liveUrl: "https://soham-hirenest.vercel.app",
    githubUrl: "https://github.com/Soham225/hirenest",
  },
  {
    id: "axon",
    title: "AXON",
    category: "AI-Powered Ticket Management System",
    tier: "featured",
    featured: true,
    image: "/images/projects/axon.jpg",
    imageAlt:
      "AXON AI-Powered Ticket Management System screenshot showing hero overview and navigation",
    previewHost: "axon-roan.vercel.app",
    isConceptualImage: false,
    description:
      "Multi-role ticketing platform for Users, Moderators, and Admins with AI-automated routing and real-time updates.",
    highlights: [
      "Gemini 2.5 Flash routing engine via Next.js Server Actions",
      "Pusher real-time updates & NodeMailer email notifications",
      "BetterAuth, Inngest jobs, Prisma ORM & Neon PostgreSQL",
    ],
    technologies: [
      "Next.js",
      "Gemini 2.5 Flash",
      "Prisma",
      "Neon PostgreSQL",
      "BetterAuth",
      "Pusher",
    ],
    liveUrl: "https://axon-roan.vercel.app",
    githubUrl: "https://github.com/Soham225/axon",
  },
  {
    id: "terra-indica",
    title: "Terra-Indica",
    category: "E-Commerce Plant Marketplace",
    tier: "featured",
    featured: true,
    image: "/images/projects/terra-indica.jpg",
    imageAlt:
      "Conceptual interface visual for Terra-Indica E-Commerce Plant Marketplace",
    previewHost: "terra-indica.vercel.app",
    isConceptualImage: false,
    description:
      "Responsive plant e-commerce storefront featuring detailed product pages, shopping cart management, checkout, and order history.",
    highlights: [
      "Product catalog & cart controls built with React and Vite",
      "Quantity, item removal & dynamic summaries via Context API",
      "Responsive checkout & order history with React Router",
    ],
    technologies: [
      "React",
      "Vite",
      "Context API",
      "React Router",
      "Responsive Design",
    ],
    liveUrl: "https://terra-indica.vercel.app",
    githubUrl: "https://github.com/Soham225/Terra-Indica",
  },
];
