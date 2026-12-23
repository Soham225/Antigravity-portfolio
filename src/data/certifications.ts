export type CertificationIconId = "ai" | "analytics" | "credential" | "api";

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  partner?: string;
  issuedDate: string;
  icon: CertificationIconId;
  /** Path to actual uploaded certificate image under /public/images/certifications/. */
  image?: string;
  imageAlt?: string;
  /** Leave undefined when no external verification URL is provided. */
  verificationUrl?: string;
}

export const certificationsSectionContent = {
  eyebrow: "CREDENTIALS",
  titlePrimary: "Certifications & ",
  titleHighlight: "Internships.",
  description:
    "Verified virtual internships, micro-credentials, and technical certifications.",
};

/**
 * Editable certifications dataset using verified details read directly from
 * the uploaded certificate images.
 */
export const certifications: CertificationEntry[] = [
  {
    id: "eduskills-ai-ml",
    title: "Virtual Internship in Artificial Intelligence & Machine Learning",
    issuer: "EduSkills · AICTE",
    partner: "Supported by Google for Developers",
    issuedDate: "Oct – Dec 2024 · 10 Weeks",
    icon: "ai",
    image: "/images/certifications/eduskills-ai-ml.jpg",
    imageAlt:
      "AICTE EduSkills AI-ML Virtual Internship certificate awarded to Soham Dutta",
  },
  {
    id: "eduskills-data-analytics",
    title: "Data Analytics Process Automation — Virtual Internship",
    issuer: "EduSkills · AICTE",
    partner: "Supported by Alteryx SparkED",
    issuedDate: "Oct – Dec 2024 · 10 Weeks",
    icon: "analytics",
    image: "/images/certifications/eduskills-data-analytics.jpg",
    imageAlt:
      "AICTE EduSkills Data Analytics Process Automation Virtual Internship certificate awarded to Soham Dutta",
  },
  {
    id: "alteryx-ml-fundamentals",
    title: "Alteryx Machine Learning Fundamentals — Micro-Credential",
    issuer: "Alteryx",
    issuedDate: "Issued Nov 16, 2024",
    icon: "credential",
    image: "/images/certifications/alteryx-ml-fundamentals.jpg",
    imageAlt:
      "Alteryx Machine Learning Fundamentals Micro-Credential certificate awarded to Soham Dutta",
  },
  {
    id: "postman-api-expert",
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    issuedDate: "Awarded Sep 9, 2024",
    icon: "api",
    image: "/images/certifications/postman-api-expert.jpg",
    imageAlt:
      "Postman API Fundamentals Student Expert certificate awarded to Soham Dutta",
  },
];
