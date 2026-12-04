import type { NextConfig } from "next";
import { brandIcons } from "./src/lib/brand";

/** The generated icons only, so a 404 for any other /brand/ path is not cached. */
const brandFiles = brandIcons.map(({ file }) => file.replaceAll(".", "\\.")).join("|");

// Sent with every response. No Content-Security-Policy with script-src: the theme script, JSON-LD
// and Next's inline RSC payload would need per-request nonces, which would make the page dynamic.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev only: lets a phone on the same Wi-Fi load the dev server's scripts via the LAN IP.
  allowedDevOrigins: [
    "192.168.*.*",
    "10.*.*.*",
    // 172.16.0.0/12: 172.16 to 172.31
    ...Array.from({ length: 16 }, (_, i) => `172.${16 + i}.*.*`),
  ],
  experimental: {
    // One page and a small Tailwind stylesheet: inlining it removes the only render-blocking request.
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // 95 keeps the small text on the certification badges sharp.
    qualities: [75, 95],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Fixed URLs that change rarely: cache for a day, then revalidate in the background.
      {
        source: `/brand/:file(${brandFiles})`,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/portrait.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/resume.pdf",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
