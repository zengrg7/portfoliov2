import portrait from "@/assets/bijen-gurung.webp";
import { careerStartYear, currentJob, yearsWorked } from "@/lib/dates";
import { portraitAlt } from "@/lib/labels";
import { countLabel } from "@/lib/count";
import { joinParts } from "@/lib/separator";
import { certificationNames, certifications } from "./certifications";
import { experience } from "./experience";
import { projectCount } from "./projects";
import { site } from "./site";
import type { Profile } from "./types";

const employer = currentJob(experience);
const employerName = employer?.shortName ?? employer?.company;
const since = careerStartYear(experience);
const built = employer?.built ?? { backendServices: 0, frontEnds: 0 };
/** "Full-Stack Developer at DIGU", or the text alone when there is no current employer. */
const atEmployer = (text: string) => (employerName ? `${text} at ${employerName}` : text);

export const profile: Profile = {
  eyebrow: joinParts([atEmployer(site.jobTitle), site.location.countryName]),
  shareLine: "Fast web products and AI-powered tools with React, Next.js, NestJS and TypeScript.",
  tagline: {
    before: "Building fast web products and ",
    highlights: ["AI-powered tools", "agentic workflows", "MCP integrations"],
    after: " with Next.js, NestJS, PostgreSQL and TypeScript.",
  },
  portrait: { src: portrait, path: "/portrait.webp", alt: portraitAlt },
  stats: [
    { count: yearsWorked(experience), suffix: "+", label: "Years in production web development" },
    { count: built.backendServices, label: atEmployer("Backend services built") },
    { count: projectCount, label: "Live client and personal sites" },
    { count: certifications.length, label: "Anthropic Claude certifications" },
  ],
  about: {
    lead: `I'm a full-stack developer who turns business requirements into reliable, well-structured software. Today that means ${countLabel(built.backendServices, ["NestJS and PostgreSQL backend service", "NestJS and PostgreSQL backend services"])}, among them a multi-tenant commerce platform and a real-time notification service, and ${countLabel(built.frontEnds, ["front end", "front ends"])}, drawing on the Next.js and React work I've shipped since ${since}.`,
    body: `I care about the parts users never see: payments people can trust, customer data that stays private, and tests that run against a real database. I build with Claude Code and the Agent SDK every day, and I hold Anthropic's Claude ${certificationNames(" and ")} certifications.`,
  },
};

/** The hero line as plain text, with the first highlight: for /llms.txt. */
export const taglineText = `${profile.tagline.before}${profile.tagline.highlights[0]}${profile.tagline.after}`;
