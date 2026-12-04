import { logoMarkSvg } from "@/lib/brand";

export const contentType = "image/svg+xml";

/** Favicon for modern browsers, as SVG so it stays sharp at every size. */
export default function Icon() {
  return new Response(logoMarkSvg(), { headers: { "Content-Type": contentType } });
}
