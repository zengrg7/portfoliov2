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
  /** `label` ("City, Country") is shown on the page; `city`, `countryName` and `country` (ISO 3166 code) feed structured data. */
  location: { label: string; city: string; countryName: string; country: string; timezone: string };
  /** X (Twitter) profile. `text` is the handle with the @, also used for twitter:site and twitter:creator. */
  x: SocialLink & { text: `@${string}` };
  resume: { href: string; fileName: string };
  /** Profiles listed in Contact and /llms.txt, in order. Adding one here adds it everywhere. */
  profiles: SocialLink[];
  /** Profiles not shown on the page, listed only in schema.org sameAs so search engines can match the person. */
  otherProfiles: string[];
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

/** A hero stat: the number counts up from 0, any suffix ("+") stays put. */
export interface Stat {
  count: number;
  suffix?: string;
  label: string;
}

export interface Profile {
  eyebrow: string;
  /** One line for link previews (the Open Graph image). */
  shareLine: string;
  /**
   * Hero line. The underlined phrase cycles through `highlights`; the first one is what
   * screen readers, search engines and reduced-motion visitors get. Exactly three, because the
   * rotation keyframes in globals.css are timed for three.
   */
  tagline: {
    before: string;
    highlights: [string, string, string];
    after: string;
  };
  /** `path` is the fixed URL src/app/portrait.webp serves the same image at, for the sitemap and JSON-LD. */
  portrait: { src: StaticImageData; path: `/${string}`; alt: string };
  stats: Stat[];
  about: { lead: string; body: string };
}

/** Bullets about one system or body of work inside a role, under a short label. */
export interface HighlightGroup {
  label: string;
  /** The client's live site, for client work that is public; the label links to it. */
  url?: string;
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
  /** How the company is named in running text, for example "DIGU". Defaults to `company`. */
  shortName?: string;
  /** Shown after the dates and role count, for example "Nepal". */
  location?: string;
  /** How many backend services and front ends were built at the company; the hero and About read the current job's. */
  built?: { backendServices: number; frontEnds: number };
  roles: Role[];
}

export interface Certification {
  name: string;
  /** Short link text with the level, for example "Architect Foundations". */
  shortName: string;
  /** The role certified, without the level, for example "Architect". */
  role: string;
  issuer: string;
  issued: YearMonth;
  expires: YearMonth;
  url: string;
  badge: StaticImageData;
  description: string;
  skills: string[];
}

/** A live site. Its one-line label joins `kind` and `context` (see `projectLabel`). */
export interface Project {
  name: string;
  /** What it is, for example "Trekking company". */
  kind: string;
  /** Where or whose: the client's country, or "Personal". */
  context: string;
  description: string;
  url: string;
  image: StaticImageData;
}

export interface FeaturedProject extends Project {
  summary: string;
  /** Exactly four: the technologies a hiring manager scans for. */
  stack: [string, string, string, string];
}

export type MoreProject = Project;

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

/** A noun in its two forms, for counts: ["role", "roles"]. */
export type CountNoun = readonly [singular: string, plural: string];

/** Fixed interface copy: section titles, button text, link labels and assistive-tech names. */
export interface Copy {
  skipLink: string;
  /** Open end of a date range, for roles and schools. */
  present: string;
  /** Appended to the accessible name of every link that opens in a new tab. */
  newTab: string;
  header: { navLabel: string; home: string; resume: string };
  /** Header links to the sections, in page order. */
  nav: readonly NavItem[];
  theme: { toggle: string; toLight: string; toDark: string };
  footer: { backToTop: string; copyright: string };
  hero: {
    primary: NavItem;
    secondary: NavItem;
    statsLabel: string;
    /** Tooltip on the rotating phrase. */
    pauseHint: string;
    /** Accessible name of the phrase's pause switch; the phrases are appended. */
    pauseLabel: string;
    /** Start of the portrait's alt text; the name follows. */
    portrait: string;
  };
  about: { title: string; since: string };
  experience: { title: string; current: string; roles: CountNoun };
  certifications: {
    title: string;
    credentials: CountNoun;
    skillsLabel: string;
    verify: string;
    validUntil: string;
    /** Appended to a certification's name for its badge image's alt text. */
    badge: string;
  };
  projects: { title: string; builds: CountNoun; stackLabel: string; visit: string; moreTitle: string };
  skills: { title: string; areas: CountNoun };
  education: { title: string };
  /** Labels used only in /llms.txt. */
  llms: { links: string; portfolio: string; pdf: string; location: string; issued: string };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    resume: string;
    email: string;
    location: string;
    profile: string;
    badge: string;
    /** Term for the row of Credly badge links. */
    credly: string;
  };
}
