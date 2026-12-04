# Bijen Gurung · Portfolio

Personal portfolio at [bijengurung.com.np](https://www.bijengurung.com.np). Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run it

Requires Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Production build                |
| `pnpm start`     | Serve the production build      |
| `pnpm lint`      | ESLint (flat config)            |
| `pnpm typecheck` | TypeScript, no emit             |

## Editing content

All copy, links and images live in `src/content/`. See [AGENTS.md](AGENTS.md) for how the project is organised.

## Deployment settings

Hosted on Vercel. Set these environment variables in the Vercel project (Settings → Environment Variables, Production). Each is optional; when one is unset its tag is left out.

| Variable                   | Value                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `GOOGLE_SITE_VERIFICATION` | The `content` value of Google Search Console's HTML tag method for `https://www.bijengurung.com.np` |
| `BING_SITE_VERIFICATION`   | The `content` value of Bing Webmaster Tools' `msvalidate.01` meta tag                    |

Vercel sets `VERCEL` itself; the page loads Vercel Web Analytics only when it is present.
