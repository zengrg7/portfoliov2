import type { EducationEntry, SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Responsive design", "Tailwind CSS", "shadcn/ui", "Material UI", "Bootstrap"],
  },
  {
    group: "Backend and data",
    items: ["NestJS", "REST APIs", "API routes", "Server Actions", "MongoDB", "Webhooks", "CRM integrations"],
  },
  {
    group: "AI engineering",
    items: ["Claude API", "Claude Code", "Claude Agent SDK", "MCP", "Vercel AI SDK", "Gemini", "Prompt engineering"],
  },
  { group: "Performance and SEO", items: ["SSR", "ISR", "Caching", "Core Web Vitals", "Technical SEO"] },
  {
    group: "Tooling and practices",
    items: ["Git", "Docker", "Vercel", "VPS deployment", "Automated testing", "Code review", "Agile"],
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
