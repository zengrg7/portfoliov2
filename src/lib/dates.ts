import { copy } from "@/content/copy";
import type { Job, Role, YearMonth } from "@/content/types";

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2022-04" → "Apr 2022". */
export function formatMonth(month: YearMonth): string {
  const [year, m] = month.split("-").map(Number);
  return monthFormat.format(new Date(Date.UTC(year!, m! - 1)));
}

/** "Apr 2022 – Apr 2025", or "May 2025 – Present" when there is no end. */
export function formatRange(start: YearMonth, end?: YearMonth): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : copy.experience.present}`;
}

/** Earliest start and latest end over a set of roles; no end while any role is current. */
export function spanOf(roles: readonly Role[]): { start: YearMonth; end?: YearMonth } {
  const starts = roles.map((role) => role.start).sort();
  const ends = roles.map((role) => role.end);
  const current = ends.some((end) => end === undefined);
  return { start: starts[0]!, end: current ? undefined : (ends as YearMonth[]).sort().at(-1) };
}

/** Line under a company name: dates, the role count when there are several, and the location. */
export function jobMeta(job: Job): string {
  const { start, end } = spanOf(job.roles);
  const count = job.roles.length > 1 ? `${job.roles.length} ${copy.experience.roles}` : null;
  return [formatRange(start, end), count, job.location].filter(Boolean).join(" · ");
}

/** "2022 – Present": the years a list of jobs covers. */
export function careerYears(jobs: readonly Job[]): string {
  const { start, end } = spanOf(jobs.flatMap((job) => job.roles));
  return `${start.slice(0, 4)} – ${end ? end.slice(0, 4) : copy.experience.present}`;
}
