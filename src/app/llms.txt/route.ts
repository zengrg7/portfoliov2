import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { featuredProjects, moreProjects } from "@/content/projects";
import { site } from "@/content/site";
import { education, skills } from "@/content/skills";

// Built once at build time from the same content as the page, so it never drifts from it.
export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): a plain Markdown summary of the page for AI assistants and search. */
export function GET() {
  const tagline = `${profile.tagline.before}${profile.tagline.highlights[0]}${profile.tagline.after}`;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${tagline} ${profile.about.lead}`,
    "",
    profile.about.body,
    "",
    "## Experience",
    "",
    ...experience.flatMap((job) =>
      job.roles.map((role) => `- ${role.title}, ${job.company} (${role.dates})`),
    ),
    "",
    "## Certifications",
    "",
    ...certifications.map((cert) => `- [${cert.name}](${cert.url}): ${cert.issuer}, issued ${cert.issued}`),
    "",
    "## Projects",
    "",
    ...featuredProjects.map((p) => `- [${p.name}](${p.url}): ${p.description} Built with ${p.stack.join(", ")}.`),
    ...moreProjects.map((p) => `- [${p.name}](${p.url}): ${p.description}`),
    "",
    "## Skills",
    "",
    ...skills.map((group) => `- ${group.group}: ${group.items.join(", ")}`),
    "",
    "## Education",
    "",
    ...education.map((entry) => `- ${entry.degree}, ${entry.school} (${entry.years})`),
    "",
    "## Links",
    "",
    `- [Portfolio](${site.url})`,
    `- [Résumé (PDF)](${new URL(site.resume.href, site.url)})`,
    `- [GitHub](${site.github.href})`,
    `- [LinkedIn](${site.linkedin.href})`,
    `- [X](https://x.com/${site.xHandle.slice(1)})`,
    `- Location: ${site.location.label}`,
    `- Email: ${site.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
