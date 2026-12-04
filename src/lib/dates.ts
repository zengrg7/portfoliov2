import { copy } from "@/content/copy";
import type { EducationEntry, Job, Role, YearMonth } from "@/content/types";
import { countLabel } from "./count";

/** Separator between the two ends of every date range on the page. */
const RANGE = " – ";

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const yearOf = (month: YearMonth) => Number(month.slice(0, 4));

/** "2022-04" → "Apr 2022". */
export function formatMonth(month: YearMonth): string {
  const [year, m] = month.split("-").map(Number);
  return monthFormat.format(new Date(Date.UTC(year!, m! - 1)));
}

/** "Apr 2022 – Apr 2025", or "May 2025 – Present" when there is no end. */
export function formatRange(start: YearMonth, end?: YearMonth): string {
  return `${formatMonth(start)}${RANGE}${end ? formatMonth(end) : copy.experience.present}`;
}

/** "2015 – 2022", or "2022 – Present" when there is no end. */
export function formatYearRange(start: number, end?: number): string {
  return `${start}${RANGE}${end ?? copy.experience.present}`;
}

/** Earliest start and latest end over a set of roles; no end while any role is current. */
export function spanOf(roles: readonly Role[]): { start: YearMonth; end?: YearMonth } {
  const starts = roles.map((role) => role.start).sort();
  const ends = roles.map((role) => role.end);
  const current = ends.some((end) => end === undefined);
  return { start: starts[0]!, end: current ? undefined : (ends as YearMonth[]).sort().at(-1) };
}

/** The job holding the current role (the one with no `end`), if any. */
export function currentJob(jobs: readonly Job[]): Job | undefined {
  return jobs.find((job) => job.roles.some((role) => role.end === undefined));
}

/** Line under a company name: dates, the role count when there are several, and the location. */
export function jobMeta(job: Job): string {
  const { start, end } = spanOf(job.roles);
  const count = job.roles.length > 1 ? countLabel(job.roles.length, copy.experience.roles) : null;
  return [formatRange(start, end), count, job.location].filter(Boolean).join(" · ");
}

/** The year the first job started. */
export function careerStartYear(jobs: readonly Job[]): number {
  return yearOf(spanOf(jobs.flatMap((job) => job.roles)).start);
}

/** "2022 – Present": the years a list of jobs covers. */
export function careerYears(jobs: readonly Job[]): string {
  const { start, end } = spanOf(jobs.flatMap((job) => job.roles));
  return formatYearRange(yearOf(start), end ? yearOf(end) : undefined);
}

/**
 * Whole years from the first job's start to `now`. Counted at build time: the static page
 * refreshes it on every deploy.
 */
export function yearsWorked(jobs: readonly Job[], now = new Date()): number {
  const [year, month] = spanOf(jobs.flatMap((job) => job.roles)).start.split("-").map(Number);
  const months = (now.getUTCFullYear() - year!) * 12 + (now.getUTCMonth() + 1 - month!);
  return Math.floor(months / 12);
}

/** "2017 – 2022" for one school. */
export const yearsOf = (entry: EducationEntry) => formatYearRange(entry.startYear, entry.endYear);

/** "2015 – 2022": the years a list of schools covers. */
export function educationYears(entries: readonly EducationEntry[]): string {
  return formatYearRange(
    Math.min(...entries.map((entry) => entry.startYear)),
    Math.max(...entries.map((entry) => entry.endYear)),
  );
}
