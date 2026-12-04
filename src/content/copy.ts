import type { Copy } from "./types";

/** Interface copy that isn't about Bijen: titles, buttons and labels. Counts and dates are added by the components. */
export const copy = {
  skipLink: "Skip to content",
  newTab: "(opens in new tab)",
  header: { navLabel: "Primary", home: "home", resume: "Résumé" },
  theme: { toggle: "Toggle colour theme", toLight: "Switch to light theme", toDark: "Switch to dark theme" },
  footer: { backToTop: "Back to top" },
  hero: {
    primary: { label: "Get in touch", href: "#contact" },
    secondary: { label: "View projects", href: "#projects" },
    statsLabel: "Highlights",
  },
  about: { title: "About" },
  experience: { title: "Experience", current: "Current", present: "Present", roles: "roles" },
  certifications: {
    title: "Certifications",
    credentials: ["credential", "credentials"],
    skillsLabel: "Skills validated",
    verify: "Verify on Credly",
    validUntil: "Valid until",
  },
  projects: {
    title: "Selected projects",
    builds: "builds",
    stackLabel: "Built with",
    visit: "visit",
    moreTitle: "More builds",
  },
  skills: { title: "Skills", areas: "areas" },
  education: { title: "Education" },
  contact: {
    eyebrow: "Contact",
    title: "Have a role or a project in mind? Let’s talk.",
    body: "Open to full-stack and AI engineering roles. Email is the fastest way to reach me.",
    resume: "Download résumé",
    email: "Email",
    location: "Based in",
    profile: "profile",
    badge: "badge on Credly",
  },
} as const satisfies Copy;
