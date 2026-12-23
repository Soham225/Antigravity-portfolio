export type SkillIconId =
  | "c"
  | "java"
  | "python"
  | "javascript"
  | "typescript"
  | "html"
  | "css"
  | "tailwind"
  | "react"
  | "nextjs"
  | "redux"
  | "nodejs"
  | "postgresql"
  | "mysql"
  | "prisma"
  | "neon"
  | "supabase"
  | "sql"
  | "springboot"
  | "golang"
  | "gemini"
  | "ai-integration"
  | "prompt"
  | "ai-workflow"
  | "automation"
  | "excel"
  | "spreadsheet"
  | "data-entry"
  | "data-processing"
  | "interactive-data"
  | "import-export"
  | "canva"
  | "uiux"
  | "responsive"
  | "web-mgmt"
  | "seo"
  | "content";

export interface SkillItem {
  id: string;
  name: string;
  icon: SkillIconId;
}

export interface SkillCategory {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface SkillsSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  categories: SkillCategory[];
}

/**
 * Editable skills & capabilities dataset.
 * Update items freely to keep aligned with your latest resume and experience.
 * No subjective percentages or arbitrary proficiency meters are used.
 */
export const skillsData: SkillsSectionContent = {
  eyebrow: "WHAT I WORK WITH",
  title: "Skills & Capabilities",
  description:
    "A combination of technical knowledge, practical implementation, and digital problem-solving.",

  categories: [
    {
      id: "programming",
      tabLabel: "Programming",
      title: "Programming & Development",
      description:
        "Core languages used for software logic, scripting, and application development.",
      items: [
        { id: "c", name: "C", icon: "c" },
        { id: "java", name: "Java", icon: "java" },
        { id: "python", name: "Python", icon: "python" },
        { id: "javascript", name: "JavaScript", icon: "javascript" },
        { id: "typescript", name: "TypeScript", icon: "typescript" },
      ],
    },
    {
      id: "web",
      tabLabel: "Web",
      title: "Web Technologies",
      description:
        "Modern frontend and runtime tools for building responsive, fast interfaces.",
      items: [
        { id: "html", name: "HTML", icon: "html" },
        { id: "css", name: "CSS", icon: "css" },
        { id: "tailwind", name: "Tailwind CSS", icon: "tailwind" },
        { id: "react", name: "React", icon: "react" },
        { id: "nextjs", name: "Next.js", icon: "nextjs" },
        { id: "redux", name: "Redux", icon: "redux" },
        { id: "nodejs", name: "Node.js", icon: "nodejs" },
      ],
    },
    {
      id: "databases",
      tabLabel: "Databases & Backend",
      title: "Databases & Backend",
      description:
        "Relational databases, ORMs, cloud data platforms, and backend services.",
      items: [
        { id: "postgresql", name: "PostgreSQL", icon: "postgresql" },
        { id: "mysql", name: "MySQL", icon: "mysql" },
        { id: "prisma", name: "Prisma", icon: "prisma" },
        { id: "neon", name: "Neon", icon: "neon" },
        { id: "supabase", name: "Supabase", icon: "supabase" },
        { id: "sql", name: "SQL", icon: "sql" },
        { id: "springboot", name: "Spring Boot", icon: "springboot" },
        { id: "golang", name: "Golang", icon: "golang" },
      ],
    },
    {
      id: "ai-automation",
      tabLabel: "AI & Automation",
      title: "AI & Automation",
      description:
        "Practical application-level AI integration and workflow automation.",
      items: [
        { id: "gemini", name: "Gemini API", icon: "gemini" },
        { id: "ai-integration", name: "AI App Integration", icon: "ai-integration" },
        { id: "prompt", name: "Prompt Engineering", icon: "prompt" },
        { id: "ai-workflow", name: "AI-Assisted Workflows", icon: "ai-workflow" },
        { id: "automation", name: "Automation Tools", icon: "automation" },
      ],
    },
    {
      id: "data-productivity",
      tabLabel: "Data & Productivity",
      title: "Data & Productivity",
      description:
        "Structured spreadsheet systems, organisation, and reliable data workflows.",
      items: [
        { id: "excel", name: "Microsoft Excel", icon: "excel" },
        { id: "spreadsheet", name: "Spreadsheet Management", icon: "spreadsheet" },
        { id: "data-entry", name: "Data Entry & Organisation", icon: "data-entry" },
        { id: "data-processing", name: "Data Processing", icon: "data-processing" },
        {
          id: "interactive-data",
          name: "Interactive Data Management",
          icon: "interactive-data",
        },
        {
          id: "import-export",
          name: "Excel Import / Export",
          icon: "import-export",
        },
      ],
    },
    {
      id: "design-digital",
      tabLabel: "Design & Digital",
      title: "Design & Digital Tools",
      description:
        "Visual presentation, responsive layout execution, and web operations.",
      items: [
        { id: "canva", name: "Canva", icon: "canva" },
        { id: "uiux", name: "UI/UX Implementation", icon: "uiux" },
        { id: "responsive", name: "Responsive Design", icon: "responsive" },
        { id: "web-mgmt", name: "Website Management", icon: "web-mgmt" },
        { id: "seo", name: "SEO Fundamentals", icon: "seo" },
        { id: "content", name: "Digital Content Prep", icon: "content" },
      ],
    },
  ],
};

/** Backwards-compatible alias matching existing imports from Phase 1. */
export const skillCategories: SkillCategory[] = skillsData.categories;
