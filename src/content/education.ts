import type { EducationEntry } from "./types";

/** Newest first. The section label's year range is derived from these. */
export const education: EducationEntry[] = [
  {
    startYear: 2017,
    endYear: 2022,
    degree: "B.Sc. in Computer Science and Information Technology (CSIT)",
    school: "Amrit Campus, Tribhuvan University",
  },
  {
    startYear: 2015,
    endYear: 2017,
    degree: "Higher Secondary Education, Science",
    school: "Prasadi Academy",
  },
];

export const yearsOf = (entry: EducationEntry) => `${entry.startYear} – ${entry.endYear}`;
