# Sutradhara

Website of Sutradhara Artelier.

## Stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Tailwind CSS v4
- Hosting: [Vercel](https://vercel.com), deployed from GitHub

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Script              | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the dev server                      |
| `npm run build`     | Production build                          |
| `npm run lint`      | ESLint                                    |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run format`    | Prettier (with Tailwind class sorting)    |

## Environment variables

All keys are listed in `.env.example`. Set them in `.env.local` for local work and in Vercel → Project → Settings → Environment Variables for deploys. Never commit `.env.local`.

## Deployment

Vercel is connected to this GitHub repo:

- Every PR gets a preview URL.
- Merge to `main` deploys production.

First-time setup: Vercel dashboard → Add New → Project → import `sutradhara-sohan/Sutradhara` → Deploy (defaults are correct; see `vercel.json`).

## Working with Claude Code

- `CLAUDE.md` — project rules for Claude.
- `AGENTS.md` — Next.js-managed agent notes (points to version-matched docs in `node_modules/next/dist/docs/`).
- `.claude/settings.json` + `.claude/hooks/` — permissions and hooks (env guard, auto-format, lint + typecheck on stop).
- `docs/TASKS.md` — backlog. `docs/PROGRESS.md` — session log.

Workflow: open an issue → branch `<issue>-<slug>` → PR with `Closes #<issue>` → review Vercel preview → merge.
