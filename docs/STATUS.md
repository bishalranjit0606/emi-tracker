# Status

- Current phase: Local Auth email switch. Remote SQL and role rows still need owner setup.
- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Last updated: 2026-12-22

## Release tracking

- Current local branch: `main`
- Latest local commit: pending this session's commit
- Latest known remote commit: `caa77bc032e321bdee2761d4e2e3d26036689e72`
- Local commits ahead of remote: 0 before this session
- Confirm with `git rev-parse HEAD` if a later local tracking commit exists
- Production readiness: not ready for live two-person use
- Deployment approval status: not authorized

## Completed

- Premium fintech design preview with labeled synthetic amounts, charts, proof review, and acceptance.
- Local Supabase client config, SQL setup files, and paisa math.
- Custom E brand mark, wordmark, favicons, and page titles.
- Local QA fixes for preview gating, skip links, edit proof, delete checks, accept gating, error retry, dialog layout, and Escape close.
- Keyword login and `assign_roles.sql` now use the owner's Auth emails.

## In progress

- None

## Pending

- Keep development local until an explicit release
- Apply `supabase/setup.sql` on the confirmed project if it is not already applied
- Disable public signup
- Confirm the two Auth users exist and are auto-confirmed
- Run the updated `supabase/assign_roles.sql`
- Run live authorization, storage, and acceptance tests
- After release approval, deploy the Gmail login config and confirm live login

## Test results

- Local `npm run ci` passed: 28 tests, public 56 files, secret scan 114 files
- Local browser: login page loaded the new Auth emails, empty keyword showed a validation error, dummy keyword showed Incorrect keyword
- Live custom URL serves the app login page
- Live GitHub Pages `config.js` still uses the previous example emails
- Dummy Auth probes for the two Gmail emails returned invalid credentials
- Live Auth users, sessions, RLS, storage privacy, and real payment lifecycle: not tested

## Known issues

- Live site still uses the previous Auth emails until an explicit release
- Remote schema, users, bucket, and policies were not changed from this repo
- Proof cleanup is intentionally skipped
- GitHub CLI is logged out, so Actions were not rechecked in this session

## Blockers

- Release is not authorized, so local work must not be pushed or deployed
- Production Supabase changes need explicit approval
- Live login cannot succeed on the current live client until the Gmail config is released
- Role rows still need the updated `assign_roles.sql` after the Gmail users exist

## Next action

Owner should confirm the two Gmail Auth users, then run the updated `assign_roles.sql`. Do not push or deploy until an explicit release.
