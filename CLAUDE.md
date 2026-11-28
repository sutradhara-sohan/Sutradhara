# Sutradhara — Claude rules

Website for Sutradhara Artelier. Next.js (App Router) + TypeScript + Tailwind v4, deployed on Vercel from GitHub.

@AGENTS.md

## Commands

| Task       | Command                                         |
| ---------- | ----------------------------------------------- |
| Dev server | `npm run dev` (http://localhost:3000)           |
| Build      | `npm run build`                                 |
| Lint       | `npm run lint`                                  |
| Typecheck  | `npm run typecheck` (runs `next typegen` first) |
| Format     | `npm run format`                                |

## Rules

1. Read the matching guide in `node_modules/next/dist/docs/` before you use a Next.js API. This Next.js version is newer than your training data.
2. Use Server Components. Add `"use client"` only for interactivity.
3. Use Tailwind classes. Theme tokens live in `src/app/globals.css` (`@theme`).
4. Do not add a dependency if the platform or a few lines of code can do the job. Say why in the PR when you add one.
5. Do not read or edit `.env`, `.env.local` or other secret env files. A hook blocks this. Add new keys to `.env.example` and tell the user to set them locally and in Vercel.
6. `NEXT_PUBLIC_*` values go into the client bundle. Never put secrets in them.
7. For UI changes, run the dev server and check the page in the browser before you say the work is done.

## Git flow

- One GitHub issue per task. Branch name: `<issue-number>-<short-slug>` (example: `2-create-dev-setup`).
- Open a PR to `main` with `Closes #<n>`. Vercel builds a preview URL for each PR. Merge to `main` deploys production.
- Commit and PR text: no AI attribution lines (no `Co-Authored-By`, no "Generated with" footer).
- Do not push to `main` directly.

## Hooks (`.claude/hooks/`)

- `guard-env.mjs` (PreToolUse) — blocks secret env file access.
- `format.mjs` (PostToolUse) — runs Prettier on edited files.
- `check.mjs` (Stop) — runs lint + typecheck; failure sends errors back to Claude.

## Skills

Plugins are declared in `.claude/settings.json` (`extraKnownMarketplaces` + `enabledPlugins`). Claude Code asks to install them when you trust this folder.

| Skill set         | Source                                                                                | Use for                                       |
| ----------------- | ------------------------------------------------------------------------------------- | --------------------------------------------- |
| ponytail          | DietrichGebert/ponytail                                                               | Smallest correct change; no over-building     |
| mattpocock-skills | mattpocock/skills                                                                     | TypeScript and engineering workflows          |
| i-have-adhd       | ayghri/i-have-adhd                                                                    | Answer-first, scannable replies               |
| superpowers       | obra/superpowers                                                                      | Brainstorm, plan, TDD, debugging, code review |
| agent-skills      | addyosmani/agent-skills                                                               | Spec-to-ship engineering lifecycle            |
| impeccable        | pbakaus/impeccable                                                                    | UI design quality                             |
| diagram-design    | cathrynlavery/diagram-design                                                          | Diagrams                                      |
| humanizer         | blader/humanizer                                                                      | Remove AI tone from text                      |
| asd-ste100        | danyuchn/asd-ste100-skill                                                             | ASD-STE100 Simplified Technical English       |
| security-audit    | cloudflare/security-audit-skill (vendored in `.claude/skills/`, MIT)                  | Security review before release                |
| graphify          | safishamsi/graphify (global install: `uv tool install graphifyy && graphify install`) | Codebase knowledge graph                      |

### Writing text

For docs, README, PR text and site copy: write in ASD-STE100 style (short sentences, active voice, one instruction per sentence), then run humanizer so the text reads naturally. Site copy must keep the brand voice; the owner approves final copy.

## Session routine

1. Read `docs/TASKS.md` and the last entry of `docs/PROGRESS.md`.
2. Do the work on an issue branch.
3. At the end, add a dated entry to `docs/PROGRESS.md` and update `docs/TASKS.md`.
