import { joinParts } from "@/lib/separator";
import type { Site } from "./types";

const github = { label: "GitHub", text: "zengrg7", href: "https://github.com/zengrg7" } as const;
const linkedin = {
  label: "LinkedIn",
  text: "Bijen Gurung",
  href: "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
} as const;
const x = { label: "X", text: "@zengrg77", href: "https://x.com/zengrg77" } as const;

const name = "Bijen Gurung";
const jobTitle = "Full-Stack Developer";
const city = "Kathmandu";
const countryName = "Nepal";

export const site = {
  name,
  givenName: "Bijen",
  familyName: "Gurung",
  jobTitle,
  url: "https://www.bijengurung.com.np",
  title: joinParts([name, `${jobTitle} (Next.js, AI)`, countryName]),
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
    label: `${city}, ${countryName}`,
    city,
    countryName,
    country: "NP",
    timezone: "UTC+5:45",
  },
  resume: { href: "/resume.pdf", fileName: "Bijen-Gurung-Resume.pdf" },
  x,
  profiles: [github, linkedin, x],
  otherProfiles: ["https://www.facebook.com/zengrg777", "https://www.instagram.com/zengrg77"],
} as const satisfies Site;

/** Every public profile, for schema.org sameAs. */
export const sameAs = [...site.profiles.map((profile) => profile.href), ...site.otherProfiles];
