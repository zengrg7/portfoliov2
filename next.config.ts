import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev only: lets a phone on the same Wi-Fi load the dev server's scripts via the LAN IP.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // 95 keeps the small text on the certification badges sharp.
    qualities: [75, 95],
  },
};

export default nextConfig;
