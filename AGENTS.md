# AGENTS.md

Single-page portfolio for Bijen Gurung: Next.js App Router, React Server Components, Tailwind CSS v4. Package manager is **pnpm**; scripts live in `package.json`.

## Content and presentation

- Every word, link, date and image shown on the page lives in `src/content/*.ts`, typed by `src/content/types.ts`. Edit copy there; components only render it.
- Section components in `src/components/sections/` are server components. Client code is limited to `src/components/layout/ThemeToggle.tsx` and `AutoHideHeader.tsx`; keep it that way so the page ships almost no JavaScript.
- Counts in section labels ("7 builds", "2 credentials", "6 areas") are derived from the content arrays. Adding an item updates them.
- Images are static imports from `src/assets/` so `next/image` gets real dimensions and blur placeholders. `public/` holds only files served at a fixed URL: `resume.pdf` and `brand/` icons for the manifest.

## Writing copy

- Experience bullets are ATS-friendly: open with a verb, name the outcome, plain keywords.
- Keep employer work generic. Name the kind of system and the result, never internal project names, proprietary architecture, private workflows or business logic.
- Project stacks list 4 technologies each, the ones a hiring manager scans for.

## Design system

- Tokens are CSS custom properties in `src/app/globals.css` (`:root` for light, `[data-theme="dark"]` for dark), exposed to Tailwind through `@theme inline` as `bg`, `surface`, `surface-2`, `fg`, `muted`, `line`, `line-strong`, `accent*`, `panel-*`. Use those names; a raw hex in a component is a token that belongs in `globals.css`.
- Theme comes from `data-theme` on `<html>`, set before paint by `themeInitScript` in `src/lib/theme.ts` (saved choice, then OS preference). Theme-dependent markup swaps in CSS, not React state, so server and client HTML match.
- The page wrapper in `src/app/page.tsx` is a size container: fluid sizes use `cqi` and breakpoints use `@max-[…px]:` container variants.
- Effects Tailwind can't express (grid pattern, glows, numbered section labels, project click targets, motion) are named classes in `globals.css` under `@layer components`.
- Motion is CSS only and every animation has a `prefers-reduced-motion` fallback in `globals.css`.
- The design source is the "Portfolio Redesign" canvas artifact. Match it when changing layout.

## SEO

- Metadata and viewport: `src/app/layout.tsx`. Structured data (WebSite, ProfilePage, Person with credentials): `src/lib/structured-data.ts`. Sitemap, robots, manifest and the Open Graph image are file conventions in `src/app/`.
- `site.url` in `src/content/site.ts` is the canonical origin used by all of them.

## Done means

`pnpm lint`, `pnpm typecheck` and `pnpm build` pass, and the change is checked in a browser at desktop and 390px width, in light and dark themes, with no console errors.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
