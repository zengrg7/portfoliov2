import type { Site } from "./types";

const github = { label: "GitHub", text: "zengrg7", href: "https://github.com/zengrg7" } as const;
const linkedin = {
  label: "LinkedIn",
  text: "Bijen Gurung",
  href: "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
} as const;
const x = { label: "X", text: "@zengrg77", href: "https://x.com/zengrg77" } as const;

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
  x,
  profiles: [github, linkedin, x],
  otherProfiles: ["https://www.facebook.com/zengrg777", "https://www.instagram.com/zengrg77"],
  // Links come from each certification's own Credly URL; the badges sit on two accounts.
  credly: { label: "Credly" },
} as const satisfies Site;

/** Every public profile, for schema.org sameAs. */
export const sameAs = [...site.profiles.map((profile) => profile.href), ...site.otherProfiles];
