import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { brand } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.jobTitle}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: brand.paper,
    theme_color: brand.accent,
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
