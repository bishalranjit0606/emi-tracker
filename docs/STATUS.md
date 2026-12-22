# Status

- Current phase: Local production-readiness QA. Remote Supabase setup is still unapplied.
- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Last updated: 2026-12-22

## Release tracking

- Current local branch: `main`
- Latest local commit: see `git rev-parse HEAD`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 8 before this QA commit
- Confirm with `git rev-parse HEAD` and `git rev-list --count origin/main..HEAD`
- Production readiness: not ready for live two-person use
- Deployment approval status: not authorized

## Completed

- Premium fintech design preview with labeled synthetic amounts, charts, proof review, and acceptance.
- Local Supabase client config, SQL setup files, and paisa math.
- Custom E brand mark, wordmark, favicons, and page titles.
- Local QA fixes for preview gating, skip links, edit proof, delete checks, accept gating, error retry, dialog layout, and Escape close.
- Local-only release control remains in force.

## In progress

- None

## Pending

- Keep development local until an explicit release
- Apply `supabase/setup.sql` on the confirmed project after explicit production approval
- Disable public signup
- Create the two Auth users and run `supabase/assign_roles.sql`
- Run live authorization, storage, and acceptance tests
- After release approval, confirm the live URL serves the app and the new favicon

## Test results

- Local `npm run ci` passed after QA fixes: 27 tests, public 56 files, secret scan 114 files
- Local browser: empty keyword, wrong keyword, preview dashboards, proof review, preview acceptance, file checks, and widths 320 to 1440
- Remote Auth health answered with the publishable key
- Remote tables `profiles`, `settings`, and `payments` are missing
- Remote bucket `payment-proofs` is missing
- Live Auth still allows public signup
- Live URL still serves the Jekyll README. App CSS, JS, and favicon return 404
- Live Auth users, sessions, RLS, storage privacy, and real payment lifecycle: not tested

## Known issues

- Live URL currently serves the Jekyll README
- Remote schema, users, bucket, and policies are not applied
- Live Auth currently allows public signup
- Proof cleanup is intentionally skipped
- GitHub CLI is logged out, so Actions were checked through the public API only

## Blockers

- Release is not authorized, so local work must not be pushed or deployed
- Production Supabase changes need explicit approval
- Pages is not currently serving `public/`
- Live login cannot succeed until Auth users and role rows exist

## Next action

Keep the work local. Do not push or deploy until an explicit release. After explicit production approval, follow `docs/SUPABASE_SETUP.md`.
