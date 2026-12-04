import { copy } from "@/content/copy";
import { projectLabel } from "@/content/projects";
import { site } from "@/content/site";
import type { Certification, Project, SocialLink } from "@/content/types";
import { displayHost } from "./url";

/*
 * Accessible names and alt text built from content and interface copy, in one place so their
 * wording and punctuation stay consistent. NewTabLink adds the new-tab note to link names.
 */

/** "Everest Vista, visit everestvista.vercel.app": a link to a live site. */
export const visitLabel = (name: string, url: string) => `${name}, ${copy.projects.visit} ${displayHost(url)}`;

/** "ZenGPT, AI chat app · Personal": a More builds row. */
export const projectLinkLabel = (project: Project) => `${project.name}, ${projectLabel(project)}`;

/** "Verify on Credly: Claude Certified Architect": a certification's verify link. */
export const verifyLabel = (cert: Certification) => `${copy.certifications.verify}: ${cert.name}`;

/** "GitHub profile, zengrg7": a profile link in Contact. */
export const profileLinkLabel = (profile: SocialLink) => `${profile.label} ${copy.contact.profile}, ${profile.text}`;

/** "Claude Certified Architect badge on Credly": a badge link in Contact. */
export const badgeLinkLabel = (cert: Certification) => `${cert.name} ${copy.contact.badge}`;

/** "Claude Certified Architect badge": a badge image. */
export const badgeAlt = (cert: Certification) => `${cert.name} ${copy.certifications.badge}`;

/** "Bijen Gurung, back to top": the logo link to the top of the page. `label` names where it goes. */
export const homeLinkLabel = (label: string) => `${site.name}, ${label}`;

/** "Pause the rotating phrase: …, …, …": the tagline's pause switch, naming every phrase for voice control. */
export const phrasePauseLabel = (phrases: readonly string[]) => `${copy.hero.pauseLabel}: ${phrases.join(", ")}`;

/** "Bijen Gurung, Full-Stack Engineer": the Open Graph image. */
export const ogImageAlt = `${site.name}, ${site.jobTitle}`;

/** "Portrait of Bijen Gurung". */
export const portraitAlt = `${copy.hero.portrait} ${site.name}`;
