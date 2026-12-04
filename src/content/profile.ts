import portrait from "@/assets/bijen-gurung.webp";
import { careerStartYear, currentJob, yearsWorked } from "@/lib/dates";
import { joinParts } from "@/lib/separator";
import { certificationNames, certifications } from "./certifications";
import { experience } from "./experience";
import { projectCount } from "./projects";
import { site } from "./site";
import type { Profile } from "./types";

const employer = currentJob(experience);
const employerName = employer?.shortName ?? employer?.company;
const since = careerStartYear(experience);
const backendServices = (employer?.roles ?? []).flatMap((role) => role.groups ?? []).filter((group) => group.backendService);

export const profile: Profile = {
  eyebrow: joinParts([employerName ? `${site.jobTitle} at ${employerName}` : site.jobTitle, site.location.countryName]),
  shareLine: "Fast web products and AI-powered tools with React, Next.js, NestJS and TypeScript.",
  tagline: {
    before: "Building fast web products and ",
    highlights: ["AI-powered tools", "agentic workflows", "MCP integrations"],
    after: " with Next.js, NestJS, PostgreSQL and TypeScript.",
  },
  portrait: { src: portrait, alt: "Portrait of Bijen Gurung" },
  stats: [
    { value: `${yearsWorked(experience)}+`, label: "Years in production web development" },
    { value: String(backendServices.length), label: employerName ? `Backend services built at ${employerName}` : "Backend services built" },
    { value: String(projectCount), label: "Live client and personal sites" },
    { value: String(certifications.length), label: "Anthropic Claude certifications" },
  ],
  about: {
    lead: `I'm a full-stack developer who turns business requirements into reliable, well-structured software. Today that means NestJS and PostgreSQL backends for a multi-tenant commerce platform and a real-time notification service, alongside the Next.js and React front ends I've shipped since ${since}.`,
    body: `I care about the parts users never see: payments people can trust, customer data that stays private, and tests that run against a real database. I build with Claude Code and the Agent SDK every day, and I hold Anthropic's Claude ${certificationNames(" and ")} certifications.`,
  },
};

/** The hero line as plain text, with the first highlight: for /llms.txt. */
export const taglineText = `${profile.tagline.before}${profile.tagline.highlights[0]}${profile.tagline.after}`;
