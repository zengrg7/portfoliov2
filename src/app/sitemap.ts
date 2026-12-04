import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [new URL(profile.portrait.src.src, site.url).toString()],
    },
  ];
}
