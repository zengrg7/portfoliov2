import type { NavItem, Site } from "./types";

export const site = {
  name: "Bijen Gurung",
  givenName: "Bijen",
  familyName: "Gurung",
  jobTitle: "Full-Stack Developer",
  url: "https://www.bijengurung.com.np",
  title: "Bijen Gurung · Full-Stack Developer (Next.js, AI) · Nepal",
  description:
    "Bijen Gurung is a full-stack developer in Nepal building fast web products and AI-powered tools with React, Next.js, NestJS and TypeScript. Claude certified.",
  keywords: [
    "Bijen Gurung",
    "Full-Stack Developer",
    "Next.js developer",
    "React developer",
    "NestJS developer",
    "TypeScript",
    "AI engineer",
    "Claude Certified",
    "Web developer Nepal",
    "Kathmandu",
  ],
  locale: "en_US",
  email: "bijeng695@gmail.com",
  location: { label: "Nepal", timezone: "UTC+5:45", country: "NP" },
  resume: { href: "/resume.pdf", fileName: "Bijen-Gurung-Resume.pdf" },
  github: { label: "GitHub", text: "zengrg7", href: "https://github.com/zengrg7" },
  linkedin: {
    label: "LinkedIn",
    text: "Bijen Gurung",
    href: "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
  },
  credly: {
    label: "Credly",
    text: "2 badges",
    href: "https://www.credly.com/badges/adaeba29-9f33-4976-ac45-bc262064963c",
  },
  sameAs: [
    "https://github.com/zengrg7",
    "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
    "https://www.facebook.com/zengrg777",
    "https://www.instagram.com/zengrg77",
  ],
} as const satisfies Site;

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const satisfies readonly NavItem[];
