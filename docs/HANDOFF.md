# Handoff

## Latest session

Built the Phase 2 design preview and persisted the premium fintech rules. Real repayment records were not written into the public repo. Auth and the database are still disconnected.

## Files

- `public/index.html`, `public/css/styles.css`, `public/js/*`
- `public/assets/` fonts, Phosphor icons, and original illustrations
- `AGENTS.md`, `README.md`, `CHANGELOG.md`
- `docs/DESIGN.md`, `docs/PROJECT.md`, `docs/DECISIONS.md`, `docs/ASSETS.md`, `docs/ARCHITECTURE.md`, `docs/STATUS.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md`
- `.cursor/rules/` and `.cursor/skills/` design files
- `tests/`

## Context

- Design previews use labeled synthetic data only
- Do not commit real amounts, dates, or remarks
- Do not start production auth or database work until that phase is requested
- Use `https://ycuvnvchtbvqwgbkylch.supabase.co` later
- Public site is only `public/`
- GitHub CLI is logged out
- Live URL currently serves the README because Pages is publishing the repo root

## Tests

- Local `npm run ci` passed: HTML, CSS, JS, format, 5 tests, public 30 files, secret scan 71 files
- Browser review covered login, dashboard, history, reaction, admin form, and logout
- Widths checked: 320, 360, 375, 390, 430, 768, 1440
- Remote CI for `c091926`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51016185024 success
- Remote Deploy for `c091926`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51016185016 success
- Live check: https://bishalranjitkar.com.np/emi-tracker/ shows README, not the app

## Outstanding

1. Open https://github.com/bishalranjit0606/emi-tracker/settings/pages
2. Set Source to GitHub Actions
3. Rerun the Deploy workflow
4. Confirm the live URL shows the design preview, not the README

## Next

Keep Phase 2 as a design preview until auth and database work is requested. Follow `09-execution-discipline.mdc`.
