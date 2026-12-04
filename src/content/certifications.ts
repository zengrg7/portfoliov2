import architectBadge from "@/assets/certifications/claude-certified-architect.png";
import developerBadge from "@/assets/certifications/claude-certified-developer.png";
import type { Certification } from "./types";

/** The words every certification's name starts with. */
const PREFIX = "Claude Certified";

export const certifications: Certification[] = [
  {
    name: `${PREFIX} Architect – Foundations`,
    shortName: "Architect",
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
    shortName: "Developer",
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

/** "Architect and Developer": the certifications' short names, joined. */
export const certificationNames = (joiner: string) => certifications.map((cert) => cert.shortName).join(joiner);

/** "Claude Certified Architect & Developer", for the Open Graph image. */
export const certificationLine = `${PREFIX} ${certificationNames(" & ")}`;
