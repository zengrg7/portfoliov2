import type { NavItem, Site } from "./types";

export const site = {
  name: "Bijen Gurung",
  givenName: "Bijen",
  familyName: "Gurung",
  jobTitle: "Full-Stack Developer",
  url: "https://www.bijengurung.com.np",
  title: "Bijen Gurung · Full-Stack Developer (Next.js, AI) · Nepal",
  description:
    "Bijen Gurung is a Claude-certified full-stack developer in Nepal building Next.js web apps, NestJS and PostgreSQL backends, and AI-powered tools.",
  keywords: [
    "Bijen Gurung",
    "Full-Stack Developer",
    "Next.js developer",
    "React developer",
    "NestJS developer",
    "PostgreSQL",
    "TypeScript",
    "AI engineer",
    "Claude Certified",
    "Web developer Nepal",
    "Kathmandu",
  ],
  locale: "en_US",
  email: "bijeng695@gmail.com",
  location: {
    label: "Kathmandu, Nepal",
    city: "Kathmandu",
    countryName: "Nepal",
    country: "NP",
    timezone: "UTC+5:45",
  },
  resume: { href: "/resume.pdf", fileName: "Bijen-Gurung-Resume.pdf" },
  github: { label: "GitHub", text: "zengrg7", href: "https://github.com/zengrg7" },
  linkedin: {
    label: "LinkedIn",
    text: "Bijen Gurung",
    href: "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
  },
  x: { label: "X", text: "@zengrg77", href: "https://x.com/zengrg77" },
  // Links come from each certification's own Credly URL; the badges sit on two accounts.
  credly: { label: "Credly" },
  sameAs: [
    "https://github.com/zengrg7",
    "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
    "https://www.facebook.com/zengrg777",
    "https://www.instagram.com/zengrg77",
    "https://x.com/zengrg77",
  ],
} as const satisfies Site;

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const satisfies readonly NavItem[];
