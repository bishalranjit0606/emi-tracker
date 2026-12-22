# Handoff

## Latest session

Ran local production-readiness QA. Fixed issues that could be solved in the repo. Remote SQL was not applied. Nothing was pushed or deployed.

The live URL still serves the GitHub Jekyll README. Live Auth, tables, and the private proof bucket are not ready.

## Files

- `public/index.html`, `public/css/styles.css`
- `public/js/main.js`, `public/js/api.js`, `public/js/viewer.js`
- `tests/money.test.js`, `tests/public-site.test.js`
- Removed unused `public/assets/icons/mark.svg`
- Status, handoff, changelog, roadmap, decisions, architecture, design, assets, audit, setup, and release checklist docs

## Context

- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Design preview is hidden unless the URL has `preview`
- Open local preview with `http://127.0.0.1:4173/?preview=default`
- Friend preview: `?preview=default&role=friend`
- Other preview states: `empty`, `one`, `complete`, `overpay`, `missing`
- Design previews still use labeled synthetic data
- Latest local commit: `f11dd776fb450dd552bbc9bfdd8aba3c90d6d52d`
- Local commits ahead of remote: 10
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Do not push or deploy unless the owner explicitly authorizes a release
- Do not apply production SQL without explicit approval
- Do not write real repayment amounts into the repo

## Tests

- Local `npm run ci` passed: 27 tests, public 56 files, secret scan 114 files
- Local browser checked login, preview dashboards, proof review, preview acceptance, edit proof, file rejection, and phone to desktop widths
- Remote probe: Auth health OK, tables missing, bucket missing, public signup still on
- Live CSS, JS, and favicon returned 404
- Live two-user payment lifecycle was not tested

## Outstanding

- After explicit production approval: follow `docs/SUPABASE_SETUP.md`
- After explicit release approval: deploy and confirm the live app and favicon

## Next

Keep working locally. Follow `00-release-control.mdc`. Do not push or deploy.
