import alpineClub from "@/assets/projects/alpine-club-of-himalaya.jpg";
import bondspotless from "@/assets/projects/bondspotless.jpg";
import ecommercery from "@/assets/projects/ecommercery.png";
import femaleGuide from "@/assets/projects/female-guide-kathmandu.jpg";
import lakheyWears from "@/assets/projects/lakhey-wears.png";
import leafHolidays from "@/assets/projects/leaf-holidays.png";
import zengpt from "@/assets/projects/zengpt.png";
import type { FeaturedProject, MoreProject } from "./types";

/** Top three. The first one renders as the lead; the rest as index rows. */
export const featuredProjects: FeaturedProject[] = [
  {
    name: "Female Guide Kathmandu",
    category: "Trekking company · Nepal",
    description:
      "For a women-led trekking company in Nepal. Trip search by destination, activity and duration, tours across Nepal, Tibet and Bhutan, and a B2B partner section.",
    summary:
      "Trip search and tours across Nepal, Tibet and Bhutan for a women-led trekking company.",
    stack: ["Next.js", "MongoDB", "Cloudinary", "Docker"],
    url: "https://femaleguidekathmandu.com",
    image: femaleGuide,
  },
  {
    name: "Alpine Club of Himalaya",
    category: "Travel company · Nepal",
    description:
      "Booking site for a Nepal travel company. Secure online payments, plus an admin panel where the client edits every package and page.",
    summary:
      "Booking site with online payments and an admin panel where the client edits every package and page.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Docker"],
    url: "https://alpineclubofhimalaya.com",
    image: alpineClub,
  },
  {
    name: "Bondspotless",
    category: "Cleaning company · Australia",
    description:
      "Site for an Australian cleaning company. ISR builds a page for every service location, and an admin dashboard collects enquiries and job applications.",
    summary:
      "ISR page for every service location, plus an admin dashboard for enquiries and job applications.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Vercel"],
    url: "https://bondspotless.com.au",
    image: bondspotless,
  },
];

export const moreProjects: MoreProject[] = [
  {
    name: "ZenGPT",
    kind: "AI chat app · Personal",
    description: "Real-time streaming chatbot built on the Vercel AI SDK and Gemini Flash.",
    url: "https://zengpt-ashy.vercel.app/",
    image: zengpt,
  },
  {
    name: "Lakhey Wears",
    kind: "E-commerce · Personal",
    description: "Clothing storefront with product browsing, cart and secure checkout.",
    url: "https://lakhey-wears.vercel.app",
    image: lakheyWears,
  },
  {
    name: "Leaf Holidays",
    kind: "Travel website · Personal",
    description: "Package browsing, trip booking and online payments for a travel agency.",
    url: "https://leafholidays.vercel.app",
    image: leafHolidays,
  },
  {
    name: "Ecommercery",
    kind: "Full-stack · Personal",
    description: "My first full-stack build: API routes and a working storefront on Next.js.",
    url: "https://ecommerce-peach-iota.vercel.app/",
    image: ecommercery,
  },
];
