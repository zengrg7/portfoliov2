import type { EducationEntry, SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Python", "HTML", "CSS"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Responsive design"],
  },
  {
    group: "Backend",
    items: ["NestJS", "Node.js", "REST APIs", "WebSockets", "Background jobs", "Webhooks"],
  },
  { group: "Data", items: ["PostgreSQL", "Prisma", "MongoDB"] },
  {
    group: "AI engineering",
    items: ["Claude API", "Claude Agent SDK", "Claude Code", "MCP", "Vercel AI SDK", "Prompt engineering"],
  },
  {
    group: "Auth and integrations",
    items: ["Auth0", "Better Auth", "Stripe", "eSewa", "Cybersource", "SendGrid", "Firebase Cloud Messaging", "CRM integrations"],
  },
  {
    group: "Cloud and delivery",
    items: ["Azure", "Docker", "Vercel", "CI/CD", "OpenTelemetry", "Git"],
  },
  {
    group: "Quality and performance",
    items: ["Automated testing", "Playwright", "Code review", "SSR and ISR", "Caching", "Core Web Vitals", "Technical SEO"],
  },
];

export const education: EducationEntry[] = [
  {
    years: "2017 – 2022",
    degree: "B.Sc. in Computer Science and Information Technology (CSIT)",
    school: "Amrit Campus, Tribhuvan University",
  },
  {
    years: "2015 – 2017",
    degree: "Higher Secondary Education, Science",
    school: "Prasadi Academy",
  },
];
