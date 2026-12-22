# Status

- Current phase: Local Supabase client and SQL are prepared. Remote schema, Auth users, and live tests are not done.
- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Last updated: 2026-12-22

## Release tracking

- Current local branch: `main`
- Latest local commit: `5c3d2e8a343d9761181455488bb720cd684829d4`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 3
- Confirm with `git rev-parse HEAD` if a later local tracking commit exists
- Production readiness: not ready
- Deployment approval status: not authorized

## Completed

- Empty repo inspected. Remote is `bishalranjit0606/emi-tracker`. Branch is `main`.
- Persistent docs, Cursor rules, and project skills added.
- Premium fintech design preview built with labeled synthetic amounts, Manrope, and Phosphor icons.
- Donut and cumulative journey charts added with local Chart.js 4.6.3.
- Login and admin inputs use one field boundary.
- Versioned SQL written for viewer roles, arrangement IDs, payments, proof storage, acceptance RPC, and immutability.
- Client config now has the `.co` URL, publishable key, and the two internal Auth emails.
- Keyword login, session restore, viewer role lookup, proof upload, and acceptance RPC wiring exist in the client.
- Dashboard math uses paisa sums.
- Design preview still uses labeled synthetic data.
- Setup steps are in `docs/SUPABASE_SETUP.md`.
- Local-only release control remains in force.

## In progress

- None

## Pending

- Keep development local until an explicit release
- Apply `supabase/setup.sql` on the confirmed project after explicit production approval
- Create the two Auth users and run `supabase/assign_roles.sql`
- Run `supabase/verify.sql`
- Run live authorization, acceptance, and storage tests
- Attach the real first-payment screenshot through the admin dashboard
- Set GitHub Pages source to GitHub Actions only, then confirm the live URL shows the app, after release approval

## Test results

- Local `npm run ci` passed: 25 tests, public 47 files, secret scan 99 files
- Anonymous API checks: `profiles`, `settings`, `payments`, and `accept_payment` returned not found. Bucket `payment-proofs` was not found. Public signup is still enabled
- Local browser: invalid keyword showed `Incorrect keyword.`; preview admin/friend flows, proof viewer, preview acceptance, and logout worked
- Local mobile overflow checks passed at 320, 360, 375, 390, 430, 768, and 1440px
- Live authenticated authorization, acceptance, and storage tests: not run
- Remote SQL: not applied

## Known issues

- Live URL `https://bishalranjitkar.com.np/emi-tracker/` currently serves the Jekyll README. App CSS and JS return 404.
- GitHub CLI is not logged in
- Remote tables, users, bucket, and policies are unverified
- Live Auth currently allows public signup
- Live authorization tests were not run
- Proof cleanup is intentionally skipped. Unused uploads stay in the private bucket
- Memes and GIF reactions are not added yet
- Review dialog actions sit low on a 375px phone and need a scroll

## Blockers

- Release is not authorized, so local work must not be pushed or deployed
- Production Supabase changes need explicit approval
- Pages is not currently serving `public/`
- Live use needs Auth users, role rows, and applied SQL

## Next action

Keep the work local. After explicit production approval, follow `docs/SUPABASE_SETUP.md`. Do not push or deploy until an explicit release.
