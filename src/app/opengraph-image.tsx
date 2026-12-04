import { ImageResponse } from "next/og";
import { certificationLine } from "@/content/certifications";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { brand, logoMarkDataUrl } from "@/lib/brand";
import { ogImageAlt } from "@/lib/labels";
import { joinParts } from "@/lib/separator";
import { displayHost } from "@/lib/url";

export const alt = ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const host = displayHost(site.url);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: brand.paper,
          backgroundImage: `radial-gradient(60% 80% at 95% 0%, ${brand.ogGlow}, transparent 70%), linear-gradient(${brand.ogGrid} 1px, transparent 1px), linear-gradient(90deg, ${brand.ogGrid} 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
          color: brand.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoMarkDataUrl()} width={72} height={72} alt="" />
          <span style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: brand.accent, fontWeight: 600 }}>
            {joinParts([site.jobTitle, site.location.label])}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</span>
          <span style={{ fontSize: 40, color: brand.muted, lineHeight: 1.25, maxWidth: 940 }}>{profile.shareLine}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: brand.muted }}>
          <span>{host}</span>
          <span>{certificationLine}</span>
        </div>
      </div>
    ),
    size,
  );
}
