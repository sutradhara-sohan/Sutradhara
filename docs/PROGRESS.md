# Progress log

Newest entry first. One entry per session.

## 2026-12-13 — Remove Jekyll workflow

- Removed `.github/workflows/jekyll-gh-pages.yml`. The site is Next.js and deploys on Vercel.

## 2026-11-28 — Dev setup (#2)

- Scaffolded Next.js 16.4 (App Router, TypeScript, Tailwind v4, ESLint) with npm.
- Placeholder landing page: name, tagline, optional contact email from `NEXT_PUBLIC_CONTACT_EMAIL`.
- Added `vercel.json`, `.env.example`, Prettier config.
- Added Claude setup: `CLAUDE.md`, project `.claude/settings.json`, hooks (env guard, format, lint+typecheck on stop).
- Next: owner imports repo into Vercel; then brand and content.
