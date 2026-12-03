import type { Job } from "./types";

/**
 * Work history, newest first. Keep bullets ATS-friendly: start with a strong verb,
 * name the outcome, and keep company-internal names, systems and processes out.
 */
export const experience: Job[] = [
  {
    company: "DIGU, LLC",
    meta: "May 2025 – Present",
    roles: [
      {
        title: "Full-Stack Developer",
        dates: "May 2025 – Present",
        current: true,
        highlights: [
          "Build CRM integrations that publish marketing content to the website and capture inbound leads.",
          "Automate contact sync between the project-management tool and the CRM using event-driven webhooks, replacing manual re-entry.",
          "Implement server-side caching for frequently requested data, reducing server load and speeding up page responses.",
          "Refactor legacy modules and remove redundant code, making the codebase faster to change and easier to maintain.",
          "Use AI-assisted development to speed up delivery, with every change still going through code review and testing.",
          "Work with cross-functional teammates in agile sprints to plan, build and ship features to production.",
        ],
      },
    ],
  },
  {
    company: "I.T. Sansaar",
    meta: "Apr 2022 – Apr 2025 · 3 roles · Nepal",
    roles: [
      {
        title: "Full-Stack Developer",
        dates: "Jan 2024 – Apr 2025",
        highlights: [
          "Delivered full-stack Next.js applications for clients in travel, e-commerce and services, owning features from data model to UI.",
          "Improved performance and SEO with server-side rendering, incremental static regeneration and dynamic routing.",
          "Designed MongoDB schemas and APIs, reviewed teammates’ code and added automated tests to raise release quality.",
        ],
      },
      {
        title: "Front-End Developer",
        dates: "Aug 2022 – Dec 2023",
        highlights: [
          "Built responsive React interfaces and helped migrate client projects to Next.js.",
          "Integrated REST APIs with backend engineers and contributed to UI and UX decisions in design reviews.",
        ],
      },
      {
        title: "Front-End Intern",
        dates: "Apr 2022 – Jul 2022",
        highlights: [
          "Built UI components in JavaScript and React under senior mentorship, and took part in code reviews, testing and documentation.",
        ],
      },
    ],
  },
];
