import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#B4552F"/><g fill="none" stroke="#FAF9F5" stroke-width="5.5"><path d="M14.5 10.5V40.5"/><circle cx="22" cy="31.5" r="7.5"/><circle cx="42" cy="31.5" r="7.5"/><path d="M49.5 22.5V44A7.5 7.5 0 0 1 42 51.5H36"/></g></svg>`;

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
          backgroundColor: "#FAF9F5",
          backgroundImage:
            "radial-gradient(60% 80% at 95% 0%, rgba(217,119,87,0.18), transparent 70%), linear-gradient(rgba(31,30,29,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(31,30,29,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
          color: "#1F1E1D",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={`data:image/svg+xml;utf8,${encodeURIComponent(mark)}`} width={72} height={72} alt="" />
          <span style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#B4552F", fontWeight: 600 }}>
            {site.jobTitle} · {site.location.label}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</span>
          <span style={{ fontSize: 40, color: "#5E5D59", lineHeight: 1.25, maxWidth: 940 }}>
            Fast web products and AI-powered tools with React, Next.js, NestJS and TypeScript.
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5E5D59" }}>
          <span>bijengurung.com.np</span>
          <span>Claude Certified Architect &amp; Developer</span>
        </div>
      </div>
    ),
    size,
  );
}
