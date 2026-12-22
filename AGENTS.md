# AGENTS.md

Primary entry point for coding agents working on EMI Tracker.

## Purpose

Personal installment tracker for two friends. The admin records repayments and attaches proof. The friend reviews proof and accepts payments. Accepted records stay locked through the application. Currency is NPR. Timezone is Asia/Kathmandu.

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

## Execution discipline

Follow `.cursor/rules/09-execution-discipline.mdc` in every session.

- Do not assume unspecified requirements or silently change the stack
- Do not add dependencies without a reason
- Do not drop requested features, leave TODO stand-ins, or ship dead controls
- Do not use mock data instead of real functionality
- Do not stop at a plan when implementation was requested
- Ask only when a truly important decision is missing
- Never invent test, deploy, or completion results

Before coding: read context, inspect the repo, list tasks, name affected files, and set acceptance criteria.

During coding: stay in scope, keep working features, inspect the real UI when possible, and fix issues you find.

## Constraints

- Work in this repo root. Do not create a nested app.
- Do not invent payment records.
- Do not commit secrets, passwords, service role keys, login keywords, or real repayment amounts.
- Do not change the live Supabase project until migrations are reviewed and the target project is confirmed.
- Accepted payment records and their proof must never be modified or deleted through the application. Acceptance must be explicitly performed by the authorized recipient and recorded using a trusted server timestamp.
- Design previews use labeled synthetic data only.
- Every screen must meet premium consumer fintech design standards while retaining a playful, personal, money-themed identity. Use professional SVG icons instead of emojis. Financial clarity comes first; memes, pictures and illustrations provide personality.
- Follow `docs/DESIGN.md`.
- Use only the repayment donut and cumulative journey charts. Load local Chart.js after the dashboard opens.
- Use project skills in `.cursor/skills/` when the task matches.

## Workflow

Follow `.cursor/rules/01-development-workflow.mdc`.

After meaningful work, update status, handoff, changelog, and other docs that changed. Then run checks and commit.

## Done means

- The requested work is implemented, reviewed, tested, documented, and committed
- Relevant checks actually ran
- Docs match the real state
- No secret files were added
- Any verification limits are reported plainly

End with: what changed, files, tests and real results, visual checks, commit hash, push status, deploy status, remaining issues, manual steps, and the next task.
