import type { Job } from "./types";

/**
 * Work history, newest first. Keep bullets ATS-friendly: start with a strong verb,
 * name the outcome, and keep company-internal names, systems and processes out.
 * Client projects that are live on the public web may be named.
 * Date labels, role counts and the current badge are derived from `start` and `end`.
 * Mark each group that is a backend service with `backendService`: the hero counts them.
 */
export const experience: Job[] = [
  {
    company: "DIGU, LLC",
    shortName: "DIGU",
    roles: [
      {
        title: "Full-Stack Developer",
        start: "2025-05",
        groups: [
          {
            label: "E-commerce platform",
            backendService: true,
            items: [
              "Build core backend features for a multi-tenant e-commerce platform with NestJS, PostgreSQL and Prisma: catalog, inventory, orders and checkout.",
              "Integrate eSewa wallet payments and refunds, so a customer is never charged twice for one order.",
              "Secure checkout so prices and stock levels stay correct, even when many customers order at once.",
              "Design role-based access control for store owners and staff.",
              "Add CI checks that run the build, unit tests and database tests on every pull request.",
            ],
          },
          {
            label: "Notification service",
            backendService: true,
            items: [
              "Build a NestJS service that turns platform events into email, push and real-time in-app notifications with SendGrid, Firebase Cloud Messaging and Socket.IO.",
              "Set up staging and production deployment pipelines for the service.",
            ],
          },
          {
            label: "Company website and CRM",
            items: [
              "Build CRM integrations that publish marketing content to the website and capture inbound leads.",
              "Automate data sync between business tools, replacing manual re-entry.",
              "Add server-side caching for frequently requested data, reducing server load and speeding up responses.",
            ],
          },
          {
            label: "Across projects",
            items: [
              "Use AI-assisted development with Claude Code, with every change still going through code review and automated tests.",
              "Plan, build and ship features in agile sprints with cross-functional teammates.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "I.T. Sansaar",
    location: "Nepal",
    roles: [
      {
        title: "Full-Stack Developer",
        start: "2024-01",
        end: "2025-04",
        groups: [
          {
            label: "Alpine Club of Himalaya",
            url: "https://alpineclubofhimalaya.com",
            items: [
              "Built a Next.js booking site with an admin CMS where the client edits every package, page, blog post and team profile.",
              "Integrated HBL bank card payments with signed and encrypted gateway messages.",
              "Migrated content from the client’s old WordPress site and shipped the app in Docker.",
            ],
          },
          {
            label: "Female Guide Kathmandu",
            url: "https://femaleguidekathmandu.com",
            items: [
              "Built trip search by destination, activity and duration for tours across Nepal, Tibet and Bhutan, plus a B2B partner section.",
              "Integrated Cybersource card checkout with webhook-based payment confirmation.",
              "Added ISR with cache invalidation on every content save, per-page metadata and structured data for SEO.",
            ],
          },
          {
            label: "Trekking services company",
            items: [
              "Built an admin dashboard and public website on Next.js, PostgreSQL, Prisma and Better Auth.",
              "Built a visual page editor with device-frame previews, undo history and a save queue.",
              "Added online payments, staff payment checks and redirects that keep old URLs working.",
            ],
          },
          {
            label: "Explore Himalaya Nepal",
            url: "https://dev.explorehimalayanepal.com",
            items: ["Built a travel website on Next.js and MongoDB."],
          },
          {
            label: "Everest Vista",
            url: "https://everestvista.vercel.app",
            items: [
              "Built a trekking booking site and admin panel on Next.js, MongoDB, Prisma and Auth.js, where staff manage packages, departure dates, bookings and reviews.",
              "Integrated Stripe Checkout with webhook-confirmed payments, plus customer refund requests tracked from the booking history.",
              "Sent booking, inquiry and password-reset emails to customers and staff with React Email and Resend.",
            ],
          },
          {
            label: "Across projects",
            items: [
              "Owned features from data model to UI, designing MongoDB and PostgreSQL schemas and the APIs on top.",
              "Reviewed teammates’ code and added automated tests to raise release quality.",
            ],
          },
        ],
      },
      {
        title: "Front-End Developer",
        start: "2022-08",
        end: "2023-12",
        highlights: [
          "Built responsive React interfaces and helped migrate client projects to Next.js.",
          "Integrated REST APIs with backend engineers and contributed to UI and UX decisions in design reviews.",
        ],
      },
      {
        title: "Front-End Intern",
        start: "2022-04",
        end: "2022-07",
        highlights: [
          "Built UI components in JavaScript and React under senior mentorship, and took part in code reviews, testing and documentation.",
        ],
      },
    ],
  },
];
