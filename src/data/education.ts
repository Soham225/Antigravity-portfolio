export interface EducationEntry {
  id: string;
  level: "higher" | "secondary";
  institution: string;
  location?: string;
  degree: string;
  field?: string;
  board?: string;
  score?: string;
  period: string;
}

export const educationSectionContent = {
  eyebrow: "ACADEMIC BACKGROUND",
  titlePrimary: "Education & ",
  titleHighlight: "Foundation.",
  description:
    "Academic background in computer science, engineering, and foundational analytical studies.",
};

/**
 * Editable education dataset containing only verified details from Soham's resume.
 */
export const education: EducationEntry[] = [
  {
    id: "techno-india-university",
    level: "higher",
    institution: "Techno India University",
    location: "Kolkata",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    period: "2023 – Present",
  },
  {
    id: "class-xii",
    level: "secondary",
    institution: "Higher Secondary (Class XII)",
    degree: "Higher Secondary",
    board: "WBCHSE",
    score: "79%",
    period: "2021",
  },
  {
    id: "class-x",
    level: "secondary",
    institution: "Secondary (Class X)",
    degree: "Secondary",
    board: "WBBSE",
    score: "85%",
    period: "2019",
  },
];
