import { copy } from "@/content/copy";
import type { EducationEntry, Job, Role, YearMonth } from "@/content/types";
import { countLabel } from "./count";
import { joinParts } from "./separator";

/** Separator between the two ends of every date range on the page. */
const RANGE = " – ";

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/**
 * When the page was built. The page is static, so anything counted from "now" (years worked,
 * `dateModified`, the sitemap date, the footer's fallback year) refreshes on every deploy.
 */
export const builtAt = new Date();

/** The build year: the footer's fallback before its script swaps in the visitor's year. */
export const buildYear = builtAt.getUTCFullYear();

/** The build time as an ISO 8601 string, for schema.org `dateModified`. */
export const builtAtIso = builtAt.toISOString();

/** "2022-04" → { year: 2022, month: 4 }. */
function parseYearMonth(value: YearMonth): { year: number; month: number } {
  const [year, month] = value.split("-").map(Number);
  return { year: year!, month: month! };
}

/** "2022-04" → "Apr 2022". */
export function formatMonth(value: YearMonth): string {
  const { year, month } = parseYearMonth(value);
  return monthFormat.format(new Date(Date.UTC(year, month - 1)));
}

/** "Apr 2022 – Apr 2025", or "May 2025 – Present" when there is no end. */
export function formatRange(start: YearMonth, end?: YearMonth): string {
  return `${formatMonth(start)}${RANGE}${end ? formatMonth(end) : copy.present}`;
}

/** "2015 – 2022", or "2022 – Present" when there is no end. */
export function formatYearRange(start: number, end?: number): string {
  return `${start}${RANGE}${end ?? copy.present}`;
}

/** A role is current while it has no `end`. */
export const isCurrent = (role: Role) => role.end === undefined;

/** Earliest start and latest end over a set of roles; no end while any role is current. */
export function spanOf(roles: readonly Role[]): { start: YearMonth; end?: YearMonth } {
  const starts = roles.map((role) => role.start).sort();
  const ends = roles.flatMap((role) => (role.end ? [role.end] : [])).sort();
  return { start: starts[0]!, end: roles.some(isCurrent) ? undefined : ends.at(-1) };
}

/** Earliest start and latest end over every role in a list of jobs. */
const careerSpan = (jobs: readonly Job[]) => spanOf(jobs.flatMap((job) => job.roles));

/** The job holding the current role, if any. */
export function currentJob(jobs: readonly Job[]): Job | undefined {
  return jobs.find((job) => job.roles.some(isCurrent));
}

/** Line under a company name: dates, the role count when there are several, and the location. */
export function jobMeta(job: Job): string {
  const { start, end } = spanOf(job.roles);
  const count = job.roles.length > 1 ? countLabel(job.roles.length, copy.experience.roles) : null;
  return joinParts([formatRange(start, end), count, job.location]);
}

/** The year the first job started. */
export function careerStartYear(jobs: readonly Job[]): number {
  return parseYearMonth(careerSpan(jobs).start).year;
}

/** "2022 – Present": the years a list of jobs covers. */
export function careerYears(jobs: readonly Job[]): string {
  const { start, end } = careerSpan(jobs);
  return formatYearRange(parseYearMonth(start).year, end ? parseYearMonth(end).year : undefined);
}

/** Whole years from the first job's start to `now` (the build, by default). */
export function yearsWorked(jobs: readonly Job[], now = builtAt): number {
  const { year, month } = parseYearMonth(careerSpan(jobs).start);
  const months = (now.getUTCFullYear() - year) * 12 + (now.getUTCMonth() + 1 - month);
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
