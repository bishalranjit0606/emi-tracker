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
- Status: Superseded on 2026-12-22 by the premium fintech direction below.

## 2026-12-22 — Persistent agent execution discipline

- Decision: Require the execution, UI review, functional review, docs, git, and completion-report rules in every session.
- Reason: Future agents must implement, verify, and record work without relying on chat history.
- Alternatives: Keep the shorter Phase 1 workflow only.
- Consequences: `AGENTS.md` and `.cursor/rules/09-execution-discipline.mdc` are mandatory reading. UI checks now include 1440px.

## 2026-12-22 — Premium fintech design direction

- Decision: Replace the pastel diary look with a premium consumer fintech UI plus a smaller playful money personality.
- Reason: The product needs to feel like a real finance app, while staying personal.
- Alternatives: Keep the cream pastel look, or copy a bank brand.
- Consequences: `docs/DESIGN.md`, rules, and skills now require this standard. Manrope and Phosphor Icons are the chosen type and icon systems.

## 2026-12-22 — Keep real repayment records out of the public repo

- Decision: Do not commit real amounts, dates, or remarks. Design previews use labeled synthetic data.
- Reason: The repository and GitHub Pages site are public.
- Alternatives: Hardcode the live figures in the frontend.
- Consequences: Real records are entered later through a private setup step or the admin dashboard. Remaining balance and progress stay calculated values.

## 2026-12-22 — Two repayment charts with local Chart.js

- Decision: Add a repayment overview donut and a cumulative journey chart. Use vendored Chart.js 4.6.3.
- Reason: Charts should make paid, remaining, and repayment over time easier to read. Chart.js was the preferred library, and a local pinned file avoids a CDN.
- Alternatives: Native SVG, D3, or no charts.
- Consequences: Chart code loads only after the dashboard opens. Design previews keep using labeled synthetic data. Production chart data waits for authenticated Supabase records.

## 2026-12-22 — Recipient acceptance and immutable records

- Decision: The friend can accept pending payments. Accepted payments, proof, and acceptance fields cannot be changed through the application.
- Reason: The site is now a mutually acknowledged repayment record.
- Alternatives: Keep the friend strictly read-only.
- Consequences: Acceptance uses a friend-only database function. Admin edits stop after acceptance. Total payable locks after the first acceptance. The database owner still has infrastructure-level control.

## 2026-12-22 — Persistent keyword sessions

- Decision: Keep Supabase sessions in the browser by default, with automatic token refresh and no remember-me checkbox.
- Reason: Both users should stay signed in across refreshes and later visits.
- Alternatives: Session-only login, or a remember-me toggle.
- Consequences: Clearing site data, revoked sessions, or auth failures still require sign-in again. Keywords are never stored.

## 2026-12-22 — Keep live site in preview until Supabase is configured

- Decision: Ship the client and SQL, but leave the publishable key and Auth emails empty until the owner adds them.
- Reason: The live database has not been migrated, and the public site must not depend on unapplied schema.
- Alternatives: Connect the live project in this session.
- Consequences: The public site stays a labeled design preview. Live auth, storage, and acceptance are not operational yet.
- Status: Superseded on 2026-12-22 by local client config below. Remote schema is still unapplied.

## 2026-12-22 — Local-only development until explicit release

- Decision: Keep new work local. Allow local commits. Do not push or deploy until the owner explicitly authorizes a release.
- Reason: The app is still under active development. Individual task completion is not a release.
- Alternatives: Keep pushing and deploying after every verified task.
- Consequences: Existing remote commits, workflows, Pages settings, and the custom domain stay in place. Production Supabase changes still need explicit approval. `.cursor/rules/00-release-control.mdc` overrides older push and deploy instructions.

## 2026-12-22 — Secondary text color refinement

- Decision: Use `#5C6A62` instead of `#65736B` for secondary text.
- Reason: The darker value is safer for contrast on porcelain and white.
- Alternatives: Keep `#65736B`.
- Consequences: Tokens in CSS and `docs/DESIGN.md` use the refined value.

## 2026-12-22 — Viewer role and retained proof objects

- Decision: Store the recipient role as `viewer`. Keep old proof objects instead of deleting them from the app.
- Reason: The implementation spec uses `viewer`. Deleting storage objects can race with acceptance and destroy evidence.
- Alternatives: Keep the `friend` role name, or delete unused pending proofs immediately.
- Consequences: UI still says friend. Database role is `viewer`. Unused uploads stay in the private bucket until a later safe cleanup exists.

## 2026-12-22 — Local client config without remote migration

- Decision: Put the publishable key and internal Auth emails in client config, and keep remote SQL unapplied until explicit production approval.
- Reason: The local app can be prepared without changing the live database.
- Alternatives: Leave config empty until the remote schema exists.
- Consequences: Local sign-in can reach Supabase Auth. Live ledger reads still fail until tables, users, and roles exist. Do not deploy this frontend until the remote setup is verified.

## 2026-12-22 — Custom E brand mark

- Decision: Replace the wallet-in-rounded-square mark with an original geometric E lockup and matching favicons.
- Reason: The old mark looked like a stock app icon. The product needs a recognizable fintech identity.
- Alternatives: Keep the wallet icon, or use a Phosphor wallet as the logo.
- Consequences: Logo files live in `public/assets/brand/`. The login wallet illustration stays as personality art. Future agents must not swap the custom mark for a generic icon.

## 2026-12-22 — Hide design preview on the normal login screen

- Decision: Show Open design preview only when the URL includes `preview`.
- Reason: The two real users should see the private login, not sample amounts.
- Alternatives: Keep the preview button on every login screen.
- Consequences: Local design review uses `?preview=default`. Production login stays keyword-only.

## 2026-12-22 — Use the owner's Auth emails for keyword login

- Decision: Map keyword login to `admin@gmail.com` and `bibek@gmail.com`.
- Reason: Those are the Auth users the owner already created.
- Alternatives: Keep the unused `emi-tracker.example` emails and recreate users.
- Consequences: `public/js/config.js` and `supabase/assign_roles.sql` must stay in sync. Those emails are visible in the public client. Keywords stay out of the repo. The live site keeps the old emails until an explicit release.
