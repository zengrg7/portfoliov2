import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bijengurung.com.np"),
  title: {
    default: "Bijen Gurung | Full Stack Developer",
    template: "%s | Bijen Gurung",
  },
  description:
    "Bijen Gurung is a Full Stack Developer specializing in React, Next.js, Node.js, TypeScript, and MongoDB.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bijen Gurung | Full Stack Developer",
    description:
      "Portfolio of Bijen Gurung, a Full Stack Developer specializing in modern web applications.",
    url: "https://www.bijengurung.com.np",
    siteName: "Bijen Gurung",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bijen Gurung | Full Stack Developer",
    description: "Portfolio of Bijen Gurung, Full Stack Developer.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bijen Gurung",
  url: "https://www.bijengurung.com.np",
  jobTitle: "Full Stack Developer",
  sameAs: [
    "https://github.com/zengrg7",
    "https://www.linkedin.com/in/bijen-gurung-b1067618b/",
    "https://www.facebook.com/zengrg777",
    "https://www.instagram.com/zengrg77",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth" lang="en">
      <body className={`${inter.className} max-w-[1920px] mx-auto bg-navy`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
