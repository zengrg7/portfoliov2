import { site } from "@/content/site";

/** A path on this site as an absolute URL on the canonical origin (`site.url`). */
export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** "https://www.example.com/" → "example.com": a URL as a short label, without scheme, www or trailing slash. */
export function displayHost(url: string): string {
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
}

