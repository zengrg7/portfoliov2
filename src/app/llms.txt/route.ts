import { certifications } from "@/content/certifications";
import { copy } from "@/content/copy";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { profile, taglineText } from "@/content/profile";
import { featuredProjects, moreProjects } from "@/content/projects";
import { site } from "@/content/site";
import { skills } from "@/content/skills";
import { formatMonth, formatRange, yearsOf } from "@/lib/dates";
import { absoluteUrl } from "@/lib/url";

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
    `## ${copy.experience.title}`,
    "",
    ...experience.flatMap((job) =>
      job.roles.map((role) => `- ${role.title}, ${job.company} (${formatRange(role.start, role.end)})`),
    ),
    "",
    `## ${copy.certifications.title}`,
    "",
    ...certifications.map((cert) => `- [${cert.name}](${cert.url}): ${cert.issuer}, ${copy.llms.issued} ${formatMonth(cert.issued)}`),
    "",
    `## ${copy.projects.title}`,
    "",
    ...featuredProjects.map((p) => `- [${p.name}](${p.url}): ${p.description} ${copy.projects.stackLabel} ${p.stack.join(", ")}.`),
    ...moreProjects.map((p) => `- [${p.name}](${p.url}): ${p.description}`),
    "",
    `## ${copy.skills.title}`,
    "",
    ...skills.map((group) => `- ${group.group}: ${group.items.join(", ")}`),
    "",
    `## ${copy.education.title}`,
    "",
    ...education.map((entry) => `- ${entry.degree}, ${entry.school} (${yearsOf(entry)})`),
    "",
    `## ${copy.llms.links}`,
    "",
    `- [${copy.llms.portfolio}](${site.url})`,
    `- [${copy.header.resume} (${copy.llms.pdf})](${absoluteUrl(site.resume.href)})`,
    ...site.profiles.map((profile) => `- [${profile.label}](${profile.href})`),
    `- ${copy.llms.location}: ${site.location.label}`,
    `- ${copy.contact.email}: ${site.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
