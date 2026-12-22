# Status

- Current phase: Local development. Readiness audit complete. Live Supabase not connected.
- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Last updated: 2026-12-22

## Release tracking

- Current local branch: `main`
- Latest local commit: `fac15b82100724a57b667cbf03aeb52627df2a09`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 2
- Confirm with `git rev-parse HEAD` if a later local tracking commit exists
- Production readiness: not ready
- Deployment approval status: not authorized

## Completed

- Empty repo inspected. Remote is `bishalranjit0606/emi-tracker`. Branch is `main`.
- Persistent docs, Cursor rules, and project skills added.
- Premium fintech design preview built with labeled synthetic amounts, Manrope, and Phosphor icons.
- Donut and cumulative journey charts added with local Chart.js 4.6.3.
- Login and admin inputs use one field boundary.
- SQL written for roles, payments, proof storage, acceptance RPC, and immutability.
- Client modules added for session restore, proof checks, payments, and the screenshot viewer.
- Design preview shows recorded, accepted, and pending sample amounts, proof review, and friend acceptance.
- Local `npm run ci` passed during the readiness audit: 24 tests, public 47 files, secret scan 91 files.
- Local browser audit covered login, preview dashboard, empty state, friend review, proof viewer, and preview acceptance.
- Readiness audit recorded in `docs/AUDIT.md`.
- Local-only release control added. Automatic push and deploy after tasks are no longer allowed.

## In progress

- None

## Pending

- Keep development local until an explicit release
- Set GitHub Pages source to GitHub Actions only, then confirm the live URL shows the app, after release approval
- Apply the SQL migration to the live Supabase project after explicit approval
- Create the two Auth users and profile roles
- Add the publishable key and Auth emails to client config
- Connect the live dashboard to Supabase
- Attach the real first-payment screenshot through the admin dashboard
- Run live authorization and concurrency tests

## Test results

- Last full local CI: passed, 24 tests, public 47 files, secret scan 94 files
- Last full local CI during the audit: passed, 24 tests
- Live auth, RLS, storage, and concurrency tests: not run

## Known issues

- Live URL `https://bishalranjitkar.com.np/emi-tracker/` currently serves the Jekyll README. App CSS and JS return 404.
- GitHub CLI is not logged in
- Sign-in, live payment saving, proof storage, and live acceptance are not connected yet
- Live authorization tests were not run
- Memes and GIF reactions are not added yet
- Review dialog actions sit low on a 375px phone and need a scroll

## Blockers

- Release is not authorized, so local work must not be pushed or deployed
- Pages is not currently serving `public/`
- Live Supabase setup needs a confirmed project, publishable key, two Auth emails, two keywords, a reviewed SQL apply, and explicit production approval

## Next action

Continue local development only. Do not push or deploy. After release approval, restore GitHub Pages so the live URL serves `public/`, then confirm the Supabase project before any production migration.
