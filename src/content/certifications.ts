import architectBadge from "@/assets/certifications/claude-certified-architect.png";
import developerProfessionalBadge from "@/assets/certifications/claude-certified-developer-professional.png";
import developerBadge from "@/assets/certifications/claude-certified-developer.png";
import type { Certification } from "./types";

/** The words every certification's name starts with. */
const PREFIX = "Claude Certified";

export const certifications: Certification[] = [
  {
    name: `${PREFIX} Developer – Professional`,
    shortName: "Developer Professional",
    role: "Developer",
    issuer: "Anthropic",
    issued: "2026-12",
    expires: "2027-12",
    url: "https://www.credly.com/badges/fd783fc7-6179-4cf3-b052-9f9cf3553d5a",
    badge: developerProfessionalBadge,
    description:
      "Running Claude-powered systems in production: durable multi-agent orchestration, release-gating evaluations, incident response, and control of cost, latency and security.",
    skills: ["Multi-agent orchestration", "LLM evaluation", "LLM observability", "AI agent security"],
  },
  {
    name: `${PREFIX} Architect – Foundations`,
    shortName: "Architect Foundations",
    role: "Architect",
    issuer: "Anthropic",
    issued: "2026-11",
    expires: "2027-11",
    url: "https://www.credly.com/badges/adaeba29-9f33-4976-ac45-bc262064963c",
    badge: architectBadge,
    description:
      "Designing and building production-grade applications with Claude using Claude Code, the Claude Agent SDK, the Claude API and MCP.",
    skills: ["AI system design", "Multi-agent orchestration", "Tool and MCP design", "Context management"],
  },
  {
    name: `${PREFIX} Developer – Foundations`,
    shortName: "Developer Foundations",
    role: "Developer",
    issuer: "Anthropic",
    issued: "2026-09",
    expires: "2027-09",
    url: "https://www.credly.com/badges/bf4a1552-1e4b-4b56-a731-00e1861d65f3",
    badge: developerBadge,
    description:
      "Building, integrating and shipping production applications and agents on Claude with the Claude API, Claude Code, custom tools and MCP servers.",
    skills: ["Agent development", "MCP server development", "Eval and debugging", "Application security"],
  },
];

/** "A, B and C": the certifications' short names as a list. */
export const certificationNames = new Intl.ListFormat("en-GB").format(certifications.map((cert) => cert.shortName));

/** "Claude Certified Developer & Architect": each role once, for the Open Graph image. */
export const certificationLine = `${PREFIX} ${[...new Set(certifications.map((cert) => cert.role))].join(" & ")}`;
