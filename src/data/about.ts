export type AboutDimensionIconId =
  | "code"
  | "sparkles"
  | "database"
  | "server"
  | "palette";

export interface AboutDimension {
  id: string;
  title: string;
  description: string;
  icon: AboutDimensionIconId;
  tag: string;
}

export interface ApproachItem {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface AboutHighlight {
  id: string;
  label: string;
}

export interface ContextNote {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  scopePoints: string[];
  disclaimer: string;
}

export interface SpreadsheetConceptRow {
  id: string;
  code: string;
  item: string;
  category: string;
  qty: string;
  status: "Active" | "Low Stock" | "Review";
}

export interface AboutData {
  eyebrow: string;
  headlinePrimary: string;
  headlineHighlight: string;
  lead: string;
  bio: string;
  highlightsLabel: string;
  highlights: AboutHighlight[];
  dimensions: AboutDimension[];
  approachEyebrow: string;
  approachTitle: string;
  approachItems: ApproachItem[];
  orgContext: ContextNote;
  spreadsheetConcept: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
    appName: string;
    columns: string[];
    rows: SpreadsheetConceptRow[];
    aiPrompt: string;
    aiResponse: string;
    capabilities: string[];
  };
}

export const aboutData: AboutData = {
  eyebrow: "GET TO KNOW ME",
  headlinePrimary: "Beyond Technology. ",
  headlineHighlight: "Into Possibilities.",
  lead: "I'm Soham Dutta, a technology professional focused on building practical digital solutions, intelligent applications, and systems that solve real-world problems.",
  bio: "Rather than limiting my work to a single technical silo, I connect software development, AI integration, structured data management, IT operations, and thoughtful digital presentation to deliver tools that are useful, reliable, and easy to work with.",

  highlightsLabel: "Key Focus Areas",
  highlights: [
    { id: "ai-apps", label: "AI-powered application development" },
    { id: "spreadsheet-software", label: "Interactive spreadsheet software" },
    { id: "web-management", label: "Website implementation and management" },
    { id: "data-automation", label: "Data management and automation" },
    { id: "it-ops", label: "IT and digital operations" },
  ],

  dimensions: [
    {
      id: "tech-dev",
      title: "Technology & Development",
      description:
        "Building responsive applications and practical digital solutions using modern web, software, and backend technologies.",
      icon: "code",
      tag: "Applications",
    },
    {
      id: "ai-automation",
      title: "AI & Automation",
      description:
        "Integrating AI capabilities such as the Gemini API into applications and designing intelligent workflows that reduce repetitive manual work.",
      icon: "sparkles",
      tag: "Workflows",
    },
    {
      id: "data-systems",
      title: "Data & Systems",
      description:
        "Working across Microsoft Excel, structured data management, import/export workflows, and interactive spreadsheet-style software.",
      icon: "database",
      tag: "Information",
    },
    {
      id: "it-operations",
      title: "IT & Digital Operations",
      description:
        "Supporting day-to-day technical tasks, website deployment, ongoing maintenance, basic SEO setup, and digital administration within an organisational setting.",
      icon: "server",
      tag: "Operations",
    },
    {
      id: "creative-digital",
      title: "Creative & Digital Work",
      description:
        "Combining Canva, responsive UI implementation, and clear website presentation to produce functional and visually cohesive digital experiences.",
      icon: "palette",
      tag: "Presentation",
    },
  ],

  approachEyebrow: "HOW I WORK",
  approachTitle: "Practical Approach",
  approachItems: [
    {
      id: "problem-solving",
      step: "01",
      title: "Practical problem-solving",
      description:
        "Understanding the actual workflow bottleneck before choosing tools or writing code.",
    },
    {
      id: "useful-solutions",
      step: "02",
      title: "Useful, functional solutions",
      description:
        "Prioritising reliability, clarity, and real operational value over unnecessary complexity.",
    },
    {
      id: "continuous-learning",
      step: "03",
      title: "Adopting new technologies",
      description:
        "Evaluating and implementing modern platforms, APIs, and AI tools where they fit best.",
    },
    {
      id: "connecting-systems",
      step: "04",
      title: "Connecting tools & systems",
      description:
        "Bridging spreadsheets, interfaces, databases, and automation into cohesive pipelines.",
    },
    {
      id: "usability-efficiency",
      step: "05",
      title: "Usability & efficiency",
      description:
        "Shaping interfaces and processes so everyday users can work faster with less friction.",
    },
  ],

  orgContext: {
    id: "mif-it-support",
    eyebrow: "ORGANISATIONAL CONTEXT",
    title: "Mother India Foundation — IT & Website Support",
    description:
      "Supported IT-related operations during a period when the organisation's existing website encountered issues, providing practical technical assistance alongside general digital and administrative work.",
    scopePoints: [
      "Temporary website development and management",
      "Deployment and ongoing maintenance",
      "Basic SEO implementation",
      "IT operations, data, and administrative support",
    ],
    disclaimer: "",
  },

  spreadsheetConcept: {
    eyebrow: "PRODUCT SHOWCASE",
    title: "Soham Excel — Interactive Spreadsheet Software",
    description:
      "Independently built private application combining spreadsheet-style data management, drag-and-drop organisation, Excel import/export, password-based access and handover, and Gemini-powered AI assistance over structured records.",
    disclaimer: "",
    appName: "Soham Excel · Workspace",
    columns: ["ID", "Item", "Category", "Qty", "Status"],
    rows: [
      {
        id: "r1",
        code: "OPS-101",
        item: "Field Intake Forms",
        category: "Operations",
        qty: "140",
        status: "Active",
      },
      {
        id: "r2",
        code: "OPS-102",
        item: "Volunteer Kits",
        category: "Logistics",
        qty: "68",
        status: "Active",
      },
      {
        id: "r3",
        code: "SUP-103",
        item: "Printed Manuals",
        category: "Materials",
        qty: "14",
        status: "Low Stock",
      },
      {
        id: "r4",
        code: "DIG-104",
        item: "Survey Tablets",
        category: "Hardware",
        qty: "22",
        status: "Active",
      },
      {
        id: "r5",
        code: "SUP-105",
        item: "Backup Drives",
        category: "Hardware",
        qty: "06",
        status: "Low Stock",
      },
    ],
    aiPrompt: "Which records need restocking?",
    aiResponse:
      "2 items are below threshold: Printed Manuals (SUP-103, qty 14) and Backup Drives (SUP-105, qty 06).",
    capabilities: [
      "Drag & Drop",
      "Import / Export .xlsx",
      "Password Handover",
      "Gemini AI Query",
    ],
  },
};
