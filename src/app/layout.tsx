import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { joinParts } from "@/lib/separator";
import { THEME_COLOR, themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Fraunces is self-hosted because next/font/google can keep its optical-size (opsz) axis only
// with every weight (100 to 900): 149 KB of preloaded fonts racing the LCP portrait on mobile.
// These are Google Fonts' own latin files with the weight fixed at the two the page sets
// (600 upright for headings, 500 italic for the hero tagline) and opsz kept: 77 KB, same glyphs.
// To change a weight, download it from fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@…
const fraunces = localFont({
  src: [
    { path: "../assets/fonts/fraunces-600.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/fraunces-italic-500.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: joinParts(["%s", site.name]) },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: site.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: site.givenName,
    lastName: site.familyName,
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    site: site.x.text,
    creator: site.x.text,
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
  category: "technology",
  // Search console ownership tokens, set per deployment (see README). Absent: no tag.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  // Rendered to follow the OS; themeInitScript points both at the page's theme before paint,
  // and ThemeToggle keeps them in step when the theme changes.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={cn(inter.variable, fraunces.variable, jetbrains.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React hydrates. */}
      <body className="pat-grid" suppressHydrationWarning>
        {children}
        {/* The analytics script is served only on Vercel; elsewhere (next start) it would 404. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
