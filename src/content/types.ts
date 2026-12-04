import type { StaticImageData } from "next/image";

/** A link to an external profile or page. */
export interface SocialLink {
  label: string;
  /** Visible text, for example a handle. */
  text: string;
  href: string;
}

export interface Site {
  name: string;
  givenName: string;
  familyName: string;
  jobTitle: string;
  /** Canonical production origin, no trailing slash. */
  url: string;
  title: string;
  description: string;
  keywords: string[];
  locale: string;
  email: string;
  /** `label` is shown on the page; `city`, `countryName` and `country` (ISO 3166 code) feed structured data. */
  location: { label: string; city: string; countryName: string; country: string; timezone: string };
  /** X (Twitter) profile. `text` is the handle with the @, also used for twitter:site and twitter:creator. */
  x: SocialLink & { text: `@${string}` };
  resume: { href: string; fileName: string };
  github: SocialLink;
  linkedin: SocialLink;
  credly: { label: string };
  /** Every public profile, used for schema.org sameAs. */
  sameAs: string[];
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  eyebrow: string;
  availability: string | null;
  /**
   * Hero line. The underlined phrase cycles through `highlights`; the first one is what
   * screen readers, search engines and reduced-motion visitors get. Exactly three, because the
   * rotation keyframes in globals.css are timed for three. `pauseHint` is the tooltip on the
   * phrase; `pauseLabel` names its pause switch for assistive tech (the phrases are appended);
   * the switch also stops the availability dot's pulse.
   */
  tagline: {
    before: string;
    highlights: [string, string, string];
    after: string;
    pauseHint: string;
    pauseLabel: string;
  };
  portrait: { src: StaticImageData; alt: string };
  stats: Stat[];
  about: { since: string; lead: string; body: string };
}

/** Bullets about one system or body of work inside a role, under a short label. */
export interface HighlightGroup {
  label: string;
  items: string[];
}

/** A role lists plain `highlights`, or `groups` when the work spans several systems. */
export interface Role {
  title: string;
  dates: string;
  current?: boolean;
  highlights?: string[];
  groups?: HighlightGroup[];
}

export interface Job {
  company: string;
  meta: string;
  roles: Role[];
}

export interface Certification {
  name: string;
  /** Short link text, for example "Architect". */
  shortName: string;
  issuer: string;
  issued: string;
  expires: string;
  /** ISO date, used for structured data. */
  issuedISO: string;
  url: string;
  badge: StaticImageData;
  description: string;
  skills: string[];
}

export interface FeaturedProject {
  name: string;
  category: string;
  description: string;
  summary: string;
  stack: string[];
  url: string;
  image: StaticImageData;
}

export interface MoreProject {
  name: string;
  kind: string;
  description: string;
  url: string;
  image: StaticImageData;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface EducationEntry {
  years: string;
  degree: string;
  school: string;
}
