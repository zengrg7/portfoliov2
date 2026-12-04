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
  /**
   * Hero line. The underlined phrase cycles through `highlights`; the first one is what
   * screen readers, search engines and reduced-motion visitors get. Exactly three, because the
   * rotation keyframes in globals.css are timed for three. `pauseHint` is the tooltip on the
   * phrase; `pauseLabel` names its pause switch for assistive tech (the phrases are appended).
   */
  /** One line for link previews (the Open Graph image). */
  shareLine: string;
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

/** A calendar month as "YYYY-MM", for example "2022-04". */
export type YearMonth = `${number}-${number}`;

/**
 * A role lists plain `highlights`, or `groups` when the work spans several systems.
 * A role with no `end` is the current one. Date labels and counts are derived from these.
 */
export interface Role {
  title: string;
  start: YearMonth;
  end?: YearMonth;
  highlights?: string[];
  groups?: HighlightGroup[];
}

export interface Job {
  company: string;
  /** Shown after the dates and role count, for example "Nepal". */
  location?: string;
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
  /** Exactly four: the technologies a hiring manager scans for. */
  stack: [string, string, string, string];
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
  startYear: number;
  endYear: number;
  degree: string;
  school: string;
}

/** Fixed interface copy: section titles, button text, link labels and assistive-tech names. */
export interface Copy {
  skipLink: string;
  /** Appended to the accessible name of every link that opens in a new tab. */
  newTab: string;
  header: { navLabel: string; home: string; resume: string };
  theme: { toggle: string; toLight: string; toDark: string };
  footer: { backToTop: string };
  hero: {
    primary: { label: string; href: `#${string}` };
    secondary: { label: string; href: `#${string}` };
    statsLabel: string;
  };
  about: { title: string };
  experience: { title: string; current: string; present: string; roles: string };
  certifications: {
    title: string;
    credentials: [singular: string, plural: string];
    skillsLabel: string;
    verify: string;
    validUntil: string;
  };
  projects: { title: string; builds: string; stackLabel: string; visit: string; moreTitle: string };
  skills: { title: string; areas: string };
  education: { title: string };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    resume: string;
    email: string;
    location: string;
    profile: string;
    badge: string;
  };
}
