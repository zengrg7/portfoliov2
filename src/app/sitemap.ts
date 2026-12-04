import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { builtAt } from "@/lib/dates";
import { absoluteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: builtAt,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl(profile.portrait.src.src)],
    },
  ];
}
