import { copy } from "@/content/copy";
import { site } from "@/content/site";

/** A path on this site as an absolute URL on the canonical origin (`site.url`). */
export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** "https://www.example.com/" → "example.com": a URL as a short label, without scheme, www or trailing slash. */
export function displayHost(url: string): string {
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
}

/** "Everest Vista, visit everestvista.vercel.app": the accessible name of a link to a live site. */
export const visitLabel = (name: string, url: string) => `${name}, ${copy.projects.visit} ${displayHost(url)}`;
