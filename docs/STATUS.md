# Status

- Current phase: Phase 2, design preview
- Last updated: 2026-12-22

## Completed

- Empty repo inspected. Remote is `bishalranjit0606/emi-tracker`. Branch is `main`.
- Persistent docs, Cursor rules, and project skills added.
- Temporary placeholder page added in `public/`.
- Local `npm run ci` passed.
- Browser check of the placeholder at 320, 360, 375, 390, 430, 768, and 1280px. No horizontal overflow.
- Foundation pushed to `origin/main`.
- GitHub CI passed on commit `94aad34`.
- Persistent agent execution discipline added to `AGENTS.md` and Cursor rules.
- GitHub CI passed on commit `3ed1bd3`.
- Premium fintech design requirements persisted in docs, rules, and skills.
- Design preview built with labeled synthetic amounts, Manrope, and Phosphor icons.
- Browser check of login and dashboard at 320, 360, 375, 390, 430, 768, and 1440px.
- Second visual refinement: remaining sits above progress, history sits above the reaction, and long NPR values no longer crowd on small phones.
- GitHub CI passed on commit `c091926`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51016185024
- Deploy workflow passed on commit `c091926`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51016185016
- Repayment donut and cumulative journey charts added to the design preview with local Chart.js 4.6.3.
- Chart math tests cover empty, one, grouped, out-of-order, edited, deleted, decimal, 100%, overpay, and missing payable cases.
- Browser check of chart states and widths 320, 360, 375, 390, 430, 768, and 1440px.
- GitHub CI passed on commit `10c6210`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51018246717
- Deploy workflow passed on commit `10c6210`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51018246749
- Login and admin inputs now use one field boundary, with focused, invalid, filled, and disabled states checked in the browser.

## In progress

- Live Pages URL currently serves the repo README, not the `public/` app

## Pending

- Set GitHub Pages source to GitHub Actions
- Verify the live design preview
- Phase 3 Supabase
- Connect charts to authenticated payment records in the integration phase

## Known issues

- First CI run failed because `package.json` was missing `devDependencies`. Fixed in `94aad34`.
- GitHub CLI is not logged in
- `https://bishalranjitkar.com.np/emi-tracker/` currently shows the README. `/css/styles.css` returns 404. `/public/index.html` is reachable, which means Pages is publishing the repo root
- Sign-in and payment saving are not connected yet

## Blockers

- Repo Settings → Pages must use GitHub Actions as the source

## Next action

Set Pages source to GitHub Actions, rerun Deploy, and confirm the live URL shows the design preview with charts.
