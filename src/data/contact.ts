export interface ContactMethod {
  id: "email" | "phone" | "linkedin" | "github";
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export interface FooterNavItem {
  label: string;
  href: string;
}

export const contactData = {
  eyebrow: "GET IN TOUCH",
  titlePrimary: "Let's ",
  titleHighlight: "Connect.",
  description:
    "Have an opportunity, an interesting idea, or a project in mind? I'd be happy to connect and explore how we can make it happen.",
  primaryCtaLabel: "Get In Touch",
  email: "sohamdutta225@gmail.com",
  phone: "+91 9609646695",
  phoneHref: "tel:+919609646695",
  location: "Kolkata, India",
  linkedinUrl: "https://linkedin.com/in/soham225",
  githubUrl: "https://github.com/Soham225",
  methods: [
    {
      id: "email",
      label: "Email",
      value: "sohamdutta225@gmail.com",
      href: "mailto:sohamdutta225@gmail.com",
      external: false,
    },
    {
      id: "phone",
      label: "Phone",
      value: "+91 9609646695",
      href: "tel:+919609646695",
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/soham225",
      href: "https://linkedin.com/in/soham225",
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/Soham225",
      href: "https://github.com/Soham225",
      external: true,
    },
  ] satisfies ContactMethod[],
  formNote:
    "Submitting opens your default email app with your message pre-filled — no backend server is currently connected.",
};

export const footerData = {
  name: "Soham Dutta",
  role: "Technology Professional",
  navigation: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ] satisfies FooterNavItem[],
  githubUrl: contactData.githubUrl,
  linkedinUrl: contactData.linkedinUrl,
};
