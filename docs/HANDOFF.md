# Handoff

## Latest session

Prepared local Supabase integration: SQL setup, client config, viewer roles, proof storage wiring, paisa math, and setup docs. Remote SQL was not applied. Auth users were not created. Nothing was pushed or deployed.

The live URL still serves the GitHub Jekyll README, not the app. The last audit remains in `docs/AUDIT.md`.

## Files

- `public/js/config.js`, `auth.js`, `api.js`, `main.js`, `money.js`, `acceptance.js`, `preview-data.js`
- `public/index.html`
- `supabase/setup.sql`, `assign_roles.sql`, `verify.sql`
- `supabase/migrations/20261222_002_viewer_arrangement_storage.sql`
- `docs/SUPABASE_SETUP.md` and other project memory files
- `tests/acceptance.test.js`, `tests/money.test.js`, `tests/public-site.test.js`

## Context

- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Design previews use labeled synthetic data only
- Preview states: default, `?preview=empty`, `one`, `complete`, `overpay`, `missing`
- Friend preview: `?role=friend` or the Friend preview button. Internal role is `viewer`
- Chart.js loads only after the dashboard opens
- Supabase JS loads when client config is complete
- Client config uses `https://ycuvnvchtbvqwgbkylch.supabase.co`
- Internal emails: `admin@emi-tracker.example` and `viewer@emi-tracker.example`
- Do not commit real amounts, dates, remarks, keywords, or screenshots
- Do not mark the first live payment as accepted
- Public site is only `public/`
- GitHub CLI is logged out
- Latest local commit: `6f974f15d54cae4f7718a7a29574010481d88002`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 4
- Remote migration apply, Auth users, roles, bucket, and policies were not confirmed
- Do not push or deploy unless the owner explicitly authorizes a release

## Tests

- Local `npm run ci` passed: 25 tests, public 47 files, secret scan 99 files
- Anonymous API checks found no `profiles`, `settings`, `payments`, `accept_payment`, or `payment-proofs` bucket
- Live Auth still has public signup enabled
- Local browser covered invalid keyword, preview roles, proof, preview acceptance, logout, and phone widths
- Authenticated authorization tests were not run
- Migration was not applied

## Outstanding

- After explicit production approval: follow `docs/SUPABASE_SETUP.md`
- Create two Auth users and assign roles
- Verify schema, policies, functions, and bucket
- Run live authorization tests with synthetic records only
- Attach the real first-payment screenshot later through the admin UI
- After explicit release approval: restore GitHub Pages so the live URL serves `public/`

## Next

Keep working locally. Follow `00-release-control.mdc`. Do not claim live acceptance is operational until remote schema, users, storage, and authorization are verified. Do not push or deploy.
