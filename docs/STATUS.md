# Status

- Current phase: Local branding update complete. Remote Supabase setup is still unapplied.
- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Last updated: 2026-12-22

## Release tracking

- Current local branch: `main`
- Latest local commit: `2366cea25d3f222d4e3ee5e6418f2e6cc87d97e0`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 7
- Confirm with `git rev-parse HEAD` if a later local tracking commit exists
- Production readiness: not ready
- Deployment approval status: not authorized

## Completed

- Premium fintech design preview with labeled synthetic amounts, charts, proof review, and acceptance.
- Local Supabase client config, SQL setup files, and paisa math.
- Custom E brand mark, wordmark, favicons, and page titles.
- Local-only release control remains in force.

## In progress

- None

## Pending

- Keep development local until an explicit release
- Apply `supabase/setup.sql` on the confirmed project after explicit production approval
- Create the two Auth users and run `supabase/assign_roles.sql`
- Run live authorization tests
- After release approval, confirm the live URL serves the app and the new favicon

## Test results

- Local `npm run ci` passed: 26 tests, public 57 files, secret scan 115 files
- Local brand assets returned HTTP 200
- Local browser: login, preview dashboards, titles, invalid keyword, and widths 320 to 1440 checked
- Favicon readable at 16px and 32px. Header logo did not overlap logout at 320px
- Live favicon URL returned 404 because the new assets are not deployed
- Remote SQL: not applied

## Known issues

- Live URL currently serves the Jekyll README. App CSS, JS, and favicon return 404.
- Remote tables, users, bucket, and policies are unverified
- Live Auth currently allows public signup
- Proof cleanup is intentionally skipped

## Blockers

- Release is not authorized, so local work must not be pushed or deployed
- Production Supabase changes need explicit approval
- Pages is not currently serving `public/`

## Next action

Keep the work local. Do not push or deploy until an explicit release.
