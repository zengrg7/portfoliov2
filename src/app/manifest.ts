import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { brand } from "@/lib/brand";
import { brandIcons } from "@/lib/logo-image";
import { joinParts } from "@/lib/separator";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: joinParts([site.name, site.jobTitle]),
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: brand.paper,
    theme_color: brand.paper, // matches the light theme-color tag in layout.tsx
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
