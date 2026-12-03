import portrait from "@/assets/bijen-gurung.webp";
import type { Profile } from "./types";

export const profile: Profile = {
  eyebrow: "Full-Stack Developer at DIGU · Nepal",
  availability: "Open to new opportunities",
  tagline: {
    before: "Building fast web products and ",
    highlight: "AI-powered tools",
    after: " with React, Next.js, NestJS and TypeScript.",
  },
  portrait: { src: portrait, alt: "Portrait of Bijen Gurung" },
  stats: [
    { value: "4+", label: "Years in production web development" },
    { value: "3", label: "Roles, intern to full-stack" },
    { value: "7", label: "Live client and personal projects" },
    { value: "2", label: "Anthropic Claude certifications" },
  ],
  about: {
    since: "Since 2014",
    lead: "I'm a full-stack developer who turns business requirements into reliable, well-structured web applications. My work spans the whole stack: responsive React interfaces, server-rendered Next.js apps, NestJS APIs and data models, third-party integrations and performance tuning.",
    body: "I started writing HTML and CSS in 2014 and have shipped production software professionally since 2022. Today I focus on building scalable products and applying AI engineering, from the Claude API and Agent SDK to MCP tooling, to help teams ship faster without cutting corners on quality.",
  },
};
