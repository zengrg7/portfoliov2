# AGENTS.md

Single-page portfolio for Bijen Gurung: Next.js App Router, React Server Components, Tailwind CSS v4. Package manager is **pnpm**; scripts live in `package.json`.

## Content and presentation

- Every word, link, date and image shown on the page lives in `src/content/*.ts`, typed by `src/content/types.ts`. Edit copy there; components only render it. Interface copy (section titles, header nav, buttons, link, alt-text and assistive-tech labels) is in `src/content/copy.ts`, with the section ids (`anchors`, linked through `hash`) that both the sections and every in-page link use. Accessible names and alt text that combine content with that copy are built in `src/lib/labels.ts`, not in components.
- Dates are data, not labels: roles and certifications have `YearMonth` months and education has start and end years. `src/lib/dates.ts` is the only place that formats them or works them out: section ranges, "Since" year, years worked, role counts and the current role (the one with no `end`, via `isCurrent` and `currentJob`). Anything counted from "now" uses its `builtAt`. Counts with a noun go through `countLabel` in `src/lib/count.ts`, and one-line labels joined with " · " go through `joinParts` (or `SEP`) in `src/lib/separator.ts`. Lists separated in CSS (`.dot-list`, `.proj-stack`) draw their own `·` and are not labels.
- Public profiles live once in `site.profiles`; Contact, `/llms.txt` and schema.org `sameAs` read that list. `site.otherProfiles` is for `sameAs` only.
- Links that open in a new tab use `NewTabLink`, which adds the new-tab note to the accessible name.
- Section components in `src/components/sections/` are server components. Client code is limited to `src/components/layout/ThemeToggle.tsx`, `AutoHideHeader.tsx`, `ScrollReveal.tsx` and `CursorGlow.tsx`; keep it that way so the page ships almost no JavaScript. They check reduced motion with `prefersReducedMotion` from `src/lib/motion.ts`.
- Counts in section labels ("6 builds", "2 credentials", "8 areas") and the hero's project and certification stats are derived from the content arrays. Adding an item updates them.
- Images are static imports from `src/assets/` so `next/image` gets real dimensions and blur placeholders. Fraunces is self-hosted from `src/assets/fonts/` (Google's files with the weight fixed and the `opsz` axis kept, which `next/font/google` can't do), so it stays small next to the LCP portrait; `layout.tsx` says how to add a weight. `public/` holds only `resume.pdf`, served at a fixed URL. The portrait also has a fixed URL, `/portrait.webp` (a static route that reads the same asset), for the sitemap and JSON-LD.

## Writing copy

- Experience bullets are ATS-friendly: open with a verb, name the outcome, plain keywords.
- Keep employer work generic. Name the kind of system and the result, never internal project names, proprietary architecture, private workflows or business logic. Client projects that are live on the public web may be named (a public preview URL counts until the production domain launches), with the work described in standard terms.
- Project stacks list 4 technologies each, the ones a hiring manager scans for.

## Design system

- Where CSS variables can't reach (Open Graph image, manifest, browser theme colour), brand colours and the logo paths come from `src/lib/brand.ts`, which mirrors the tokens. Its `og*` values are stronger versions of `--glow` and `--grid` for preview thumbnails. `ThemeToggle` points the `theme-color` tags at the page's theme, not just the OS preference. Every app icon is generated from it at build time (`icon.tsx`, `apple-icon.tsx`, `/brand/[file]` for the manifest); only `favicon.ico` is a static export.
- Tokens are CSS custom properties in `src/app/globals.css` (`:root` for light, `[data-theme="dark"]` for dark), exposed to Tailwind through `@theme inline` as `bg`, `surface`, `surface-2`, `fg`, `muted`, `line`, `line-strong`, `accent*`, `panel-*`. Use those names; a raw hex in a component is a token that belongs in `globals.css`.
- Theme comes from `data-theme` on `<html>`, set before paint by `themeInitScript` in `src/lib/theme.ts` (saved choice, then OS preference). Theme-dependent markup swaps in CSS, not React state, so server and client HTML match. The footer year works the same way: an inline script in `SiteFooter.tsx` replaces the build year with the visitor's current year, so no client component is needed.
- The page wrapper in `src/app/page.tsx` is a size container: fluid sizes use `cqi` and breakpoints use `@max-[…px]:` container variants.
- Effects Tailwind can't express (grid pattern, glows, numbered section labels, project click targets, motion) and repeated utility sets (`.eyebrow` for small uppercase labels, `.display-heading` for the display face on headings and big numbers, `.page-gutter` for the centred page column) are named classes in `globals.css` under `@layer components`.
- Motion uses the timing tokens in `globals.css` (`--ease-*`, `--dur-*`, `--stagger*`; a few effect-local steps such as the hero sequence, typewriter and rotator timings are documented beside them, and the hero sequence is timed off the name's length) and every animated class is listed once in the shared `prefers-reduced-motion`/print block there, which shows each effect in its final state. A second, reduced-motion-only block removes hover transforms and transitions, which don't affect print. `--ease-spring*` are CSS `linear()` springs with cubic-bezier fallbacks. Add `reveal` to a block to have it rise into view (a `reveal-*` class picks the move); `ScrollReveal.tsx` triggers it and also draws the Experience `.story-rail` lines, which only ever draw forward. Titles go through `MaskedWords` so they rise word by word. The theme switch is a View Transitions circle reveal from the toggle.
- The design source is the "Portfolio Redesign" canvas artifact. Match it when changing layout.

## SEO

- Metadata and viewport: `src/app/layout.tsx`. Structured data (WebSite, ProfilePage, Person with credentials): `src/lib/structured-data.ts`. Sitemap, robots, manifest and the Open Graph image are file conventions in `src/app/`.
- `src/app/llms.txt/route.ts` builds `/llms.txt` from the content files at build time, so AI assistants get the same facts as the page.
- Security and cache headers live in `next.config.ts`. CSS is inlined (`experimental.inlineCss`), so the page has no render-blocking stylesheet request.
- Search console verification tags come from the `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` env vars (see README).
- `site.url` in `src/content/site.ts` is the canonical origin used by all of them; `absoluteUrl` in `src/lib/url.ts` turns a path into a URL on it, and `displayHost` turns a URL into a short label.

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
