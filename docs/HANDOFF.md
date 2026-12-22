# Handoff

## Latest session

Added the two required repayment charts to the Phase 2 design preview. Real repayment records were not written into the public repo. Auth and the database are still disconnected.

## Files

- `public/index.html`, `public/css/styles.css`, `public/js/main.js`, `public/js/money.js`, `public/js/preview-data.js`, `public/js/charts.js`
- `public/assets/vendor/chart.umd.min.js`, `public/assets/vendor/LICENSE-chart.js.md`
- `tests/money.test.js`, `tests/public-site.test.js`, `scripts/validate-public.mjs`
- `docs/PROJECT.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/DECISIONS.md`, `docs/ASSETS.md`, `docs/STATUS.md`, `docs/HANDOFF.md`
- `CHANGELOG.md`, `README.md`, `AGENTS.md`
- `.cursor/rules/` and `.cursor/skills/` chart and design files

## Context

- Design previews use labeled synthetic data only
- Preview states: default, `?preview=empty`, `one`, `complete`, `overpay`, `missing`
- Chart.js loads only after the dashboard opens
- Do not commit real amounts, dates, or remarks
- Do not start production auth or database work until that phase is requested
- Use `https://ycuvnvchtbvqwgbkylch.supabase.co` later
- Public site is only `public/`
- GitHub CLI is logged out
- Live URL currently serves the README because Pages is publishing the repo root

## Tests

- Local `npm run ci` passed: HTML, CSS, JS, format, 13 tests, public 33 files, secret scan 74 files
- Browser review covered login, default charts, empty, one payment, complete, overpay, missing payable, journey tap detail, sample payment re-render, and logout
- Widths checked: 320, 360, 375, 390, 430, 768, 1440
- Login screen did not load Chart.js
- Remote CI for `10c6210`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51018246717 success
- Remote Deploy for `10c6210`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51018246749 success
- Live check: https://bishalranjitkar.com.np/emi-tracker/ still shows the README, not the app

## Outstanding

1. Open https://github.com/bishalranjit0606/emi-tracker/settings/pages
2. Set Source to GitHub Actions
3. Rerun the Deploy workflow
4. Confirm the live URL shows the design preview, not the README

## Next

Keep Phase 2 as a design preview until auth and database work is requested. Follow `09-execution-discipline.mdc`.
