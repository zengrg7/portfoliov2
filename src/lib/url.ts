import { site } from "@/content/site";

/** A path on this site as an absolute URL on the canonical origin (`site.url`). */
export const absoluteUrl = (path: string) => new URL(path, site.url).toString();
