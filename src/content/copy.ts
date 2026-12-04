import type { Copy } from "./types";

const titles = {
  experience: "Experience",
  certifications: "Certifications",
  projects: "Selected projects",
  skills: "Skills",
  contact: "Contact",
} as const;

/** Interface copy that isn't about Bijen: titles, buttons and labels. Counts and dates are added by the components. */
export const copy = {
  skipLink: "Skip to content",
  /** Open end of a date range, for roles and schools. */
  present: "Present",
  newTab: "(opens in new tab)",
  header: { navLabel: "Primary", home: "home", resume: "Résumé" },
  nav: [
    { label: titles.experience, href: "#experience" },
    { label: titles.certifications, href: "#certifications" },
    { label: "Projects", href: "#projects" },
    { label: titles.skills, href: "#skills" },
    { label: titles.contact, href: "#contact" },
  ],
  theme: { toggle: "Toggle colour theme", toLight: "Switch to light theme", toDark: "Switch to dark theme" },
  footer: { backToTop: "Back to top", copyright: "©" },
  hero: {
    primary: { label: "Get in touch", href: "#contact" },
    secondary: { label: "View projects", href: "#projects" },
    statsLabel: "Highlights",
    pauseHint: "Click or tap to pause or resume",
    pauseLabel: "Pause the rotating phrase",
  },
  about: { title: "About", since: "Since" },
  experience: { title: titles.experience, current: "Current", roles: ["role", "roles"] },
  certifications: {
    title: titles.certifications,
    credentials: ["credential", "credentials"],
    skillsLabel: "Skills validated",
    verify: "Verify on Credly",
    validUntil: "Valid until",
    badge: "badge",
  },
  projects: {
    title: titles.projects,
    builds: ["build", "builds"],
    stackLabel: "Built with",
    visit: "visit",
    moreTitle: "More builds",
  },
  skills: { title: titles.skills, areas: ["area", "areas"] },
  education: { title: "Education" },
  /** Labels used only in /llms.txt. */
  llms: { links: "Links", portfolio: "Portfolio", pdf: "PDF", location: "Location", issued: "issued" },
  contact: {
    eyebrow: titles.contact,
    title: "Have a role or a project in mind? Let’s talk.",
    body: "Open to full-stack and AI engineering roles. Email is the fastest way to reach me.",
    resume: "Download résumé",
    email: "Email",
    location: "Based in",
    profile: "profile",
    badge: "badge on Credly",
    credly: "Credly",
  },
} as const satisfies Copy;
