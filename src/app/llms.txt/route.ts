import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { education, yearsOf } from "@/content/education";
import { profile, taglineText } from "@/content/profile";
import { featuredProjects, moreProjects } from "@/content/projects";
import { site } from "@/content/site";
import { skills } from "@/content/skills";
import { formatRange } from "@/lib/dates";

// Built once at build time from the same content as the page, so it never drifts from it.
export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): a plain Markdown summary of the page for AI assistants and search. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${taglineText} ${profile.about.lead}`,
    "",
    profile.about.body,
    "",
    "## Experience",
    "",
    ...experience.flatMap((job) =>
      job.roles.map((role) => `- ${role.title}, ${job.company} (${formatRange(role.start, role.end)})`),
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
    ...education.map((entry) => `- ${entry.degree}, ${entry.school} (${yearsOf(entry)})`),
    "",
    "## Links",
    "",
    `- [Portfolio](${site.url})`,
    `- [Résumé (PDF)](${new URL(site.resume.href, site.url)})`,
    `- [GitHub](${site.github.href})`,
    `- [LinkedIn](${site.linkedin.href})`,
    `- [X](${site.x.href})`,
    `- Location: ${site.location.label}`,
    `- Email: ${site.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
