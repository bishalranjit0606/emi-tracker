# Decisions

## 2026-12-22 — Static vanilla stack

- Decision: Use HTML, CSS, JavaScript, Supabase, and GitHub Pages.
- Reason: The app is small, personal, and should stay easy to host.
- Alternatives: React, Next.js, a custom backend.
- Consequences: No build step is required for the site itself.

## 2026-12-22 — Publish only `public/`

- Decision: GitHub Pages deploys the `public/` directory.
- Reason: Docs, rules, and SQL must not become the website.
- Alternatives: Deploy the repo root, or a generated `_site` folder.
- Consequences: Site files must use relative paths.

## 2026-12-22 — Supabase host uses `.co`

- Decision: Use `https://ycuvnvchtbvqwgbkylch.supabase.co`.
- Reason: The provided `.com` host does not resolve. The `.co` host answers for this project ref.
- Alternatives: Keep the unresolved `.com` URL.
- Consequences: Client config in a later phase must use the `.co` URL.

## 2026-12-22 — No database changes in Phase 1

- Decision: Leave the live Supabase project unchanged for now.
- Reason: Phase 1 is repo foundation only.
- Alternatives: Create tables early.
- Consequences: Auth and schema work starts in Phase 3.

## 2026-12-22 — Light playful visual direction

- Decision: Light cream money-diary look, with anti-SaaS rules.
- Reason: The product is personal and should feel friendly.
- Alternatives: Dark finance dashboard.
- Consequences: Future UI work must follow `docs/DESIGN.md`.

## 2026-12-22 — Persistent agent execution discipline

- Decision: Require the execution, UI review, functional review, docs, git, and completion-report rules in every session.
- Reason: Future agents must implement, verify, and record work without relying on chat history.
- Alternatives: Keep the shorter Phase 1 workflow only.
- Consequences: `AGENTS.md` and `.cursor/rules/09-execution-discipline.mdc` are mandatory reading. UI checks now include 1440px.
