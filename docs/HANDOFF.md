# Handoff

## Latest session

Switched keyword login and role assignment to the owner's Auth emails: `admin@gmail.com` and `bibek@gmail.com`. Remote SQL was not applied. Nothing was pushed or deployed.

The live URL serves the app login page. The live client still uses the previous example emails.

## Files

- `public/js/config.js`, `public/js/auth.js`, `public/js/main.js`, `public/index.html`
- `supabase/assign_roles.sql`, `supabase/README.md`
- `tests/public-site.test.js`
- Status, handoff, changelog, decisions, architecture, setup, and README docs

## Context

- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Design preview is hidden unless the URL has `preview`
- Open local preview with `http://127.0.0.1:4173/?preview=default`
- Friend preview: `?preview=default&role=friend`
- Other preview states: `empty`, `one`, `complete`, `overpay`, `missing`
- Design previews still use labeled synthetic data
- Latest local commit: `284a83eadac83ed5d1b757c074e380921dd9ce12`
- Local commits ahead of remote: 1
- Latest known remote commit: `caa77bc032e321bdee2761d4e2e3d26036689e72`
- Do not push or deploy unless the owner explicitly authorizes a release
- Do not apply production SQL without explicit approval
- Do not write real repayment amounts or keywords into the repo
- After this local change, the owner must re-run `supabase/assign_roles.sql` in the SQL editor

## Tests

- Local `npm run ci` passed: 28 tests, public 56 files, secret scan 114 files
- Local browser: login page, empty keyword, dummy keyword
- Dummy Auth probes for both Gmail emails returned invalid credentials
- Live two-user payment lifecycle was not tested

## Outstanding

- Confirm both Gmail users exist and are auto-confirmed
- Run updated `assign_roles.sql`
- After explicit production approval: finish remaining `docs/SUPABASE_SETUP.md` steps
- After explicit release approval: deploy and confirm live login uses the Gmail emails

## Next

Keep working locally. Follow `00-release-control.mdc`. Do not push or deploy.
