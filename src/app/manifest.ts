import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { brand } from "@/lib/brand";
import { brandIcons } from "@/lib/logo-image";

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
      ...brandIcons.map(({ file, size, maskable }) => ({
        src: `/brand/${file}`,
        sizes: `${size}x${size}`,
        type: "image/png",
        ...(maskable ? { purpose: "maskable" as const } : {}),
      })),
    ],
  };
}
