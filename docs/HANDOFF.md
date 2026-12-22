# Handoff

## Latest session

Replaced the generic wallet logo with an original geometric E brand mark, designed wordmark, and favicon set. Login, admin preview, and friend preview now use the new lockup. Nothing was pushed or deployed.

The live URL still serves the GitHub Jekyll README, so the new favicon is not live yet.

## Files

- `public/assets/brand/*`
- `public/index.html`, `public/css/styles.css`, `public/js/main.js`
- `docs/brand-preview/` local comparison pages, not part of the website. Serve the repo root to open them.
- `docs/DESIGN.md`, `docs/ASSETS.md`, `docs/DECISIONS.md`, `docs/STATUS.md`, `docs/HANDOFF.md`
- Cursor rules and skills for the permanent brand rule

## Context

- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Brand assets: `public/assets/brand/`
- Header logo height 32px. Login logo height 44px
- Favicon paths are relative and cache-busted with `?v=20261222`
- Design previews still use labeled synthetic data
- Latest local commit: `e3011e916c0da8f139d44d3336c689a3c4bd039a`
- Local commits ahead of remote: 6
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Do not push or deploy unless the owner explicitly authorizes a release
- Do not replace the custom logo with a stock icon

## Tests

- Local `npm run ci` passed: 26 tests, public 57 files, secret scan 115 files
- Local brand files returned HTTP 200
- Live `/emi-tracker/assets/brand/favicon.svg` returned 404
- Browser checked login, preview dashboards, titles, invalid keyword, and phone widths
- Favicon stayed readable at 16px and 32px. Header logo did not overlap logout at 320px

## Outstanding

- After explicit production approval: follow `docs/SUPABASE_SETUP.md`
- After explicit release approval: deploy and confirm the live favicon

## Next

Keep working locally. Follow `00-release-control.mdc`. Do not push or deploy.
