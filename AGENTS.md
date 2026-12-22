# AGENTS.md

Primary entry point for coding agents working on EMI Tracker.

## Purpose

Personal installment tracker for two friends. One person records repayments. The other person can view progress. Currency is NPR. Timezone is Asia/Kathmandu.

## Stack

- Vanilla HTML, CSS, and JavaScript
- Supabase Auth and database
- GitHub Pages and GitHub Actions
- No React, Next.js, Vue, Tailwind, Docker, or app backend

## Read first

1. `docs/PROJECT.md`
2. `docs/STATUS.md`
3. `docs/HANDOFF.md`
4. Relevant files in `docs/`
5. Existing code in `public/`

Then check Git status and continue from the real repo state.

## Constraints

- Work in this repo root. Do not create a nested app.
- Do not invent payment records.
- Do not commit secrets, passwords, service role keys, or login keywords.
- Do not change Supabase until the current phase allows it.
- Keep the UI light, playful, and mobile-first. See `docs/DESIGN.md`.
- Use project skills in `.cursor/skills/` when the task matches.

## Workflow

Follow `.cursor/rules/01-development-workflow.mdc`.

After meaningful work, update status, handoff, changelog, and other docs that changed. Then run checks and commit.

## Done means

- The requested work is implemented
- Relevant checks actually ran
- Docs match the real state
- No secret files were added
