import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { brandIcons } from "@/lib/logo-image";
import { joinParts } from "@/lib/separator";
import { THEME_COLOR } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: joinParts([site.name, site.jobTitle]),
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: THEME_COLOR.light,
    theme_color: THEME_COLOR.light, // matches the light theme-color tag in layout.tsx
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
