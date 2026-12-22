# Handoff

## Latest session

Added persistent-auth client code, private proof handling, payment acceptance, and immutability SQL. The live site stays a labeled design preview because Supabase config is incomplete and the migration has not been applied. Real repayment records and screenshots were not written into the public repo.

## Files

- `public/index.html`, `public/css/styles.css`, `public/js/`
- `public/assets/vendor/supabase.js`, `public/assets/vendor/LICENSE-supabase.md`
- `public/assets/images/sample-proof.svg`
- `public/assets/icons/phosphor/shield-check.svg`, `lock.svg`, `image.svg`, `arrows-clockwise.svg`
- `supabase/migrations/20261222_001_payments_acceptance.sql`, `supabase/README.md`
- `tests/money.test.js`, `tests/acceptance.test.js`, `tests/public-site.test.js`
- `docs/`, `CHANGELOG.md`, `README.md`, `AGENTS.md`
- `.cursor/rules/` and `.cursor/skills/`

## Context

- Design previews use labeled synthetic data only
- Preview states: default, `?preview=empty`, `one`, `complete`, `overpay`, `missing`
- Friend preview: `?role=friend` or the Friend preview button
- Chart.js loads only after the dashboard opens
- Supabase JS loads only when config is complete
- Do not commit real amounts, dates, remarks, keywords, or screenshots
- Do not mark the first live payment as accepted
- Use `https://ycuvnvchtbvqwgbkylch.supabase.co` later
- Public site is only `public/`
- GitHub CLI is logged out
- Live URL still shows the previous design preview until this work is pushed and deployed

## Tests

- Local `npm run ci` passed: HTML, CSS, JS, format, 24 tests, public 47 files, secret scan 90 files
- Browser review covered login, admin preview, friend review, proof viewer, confirm receipt, and preview acceptance
- Widths checked: 320, 360, 375, 390, 430, 768, 1440. No horizontal overflow on the checked dashboard
- Live auth, RLS, storage, and concurrency tests were not run
- Migration was not applied

## Outstanding

- Apply SQL on the live project
- Create two Auth users and `profiles` rows
- Add publishable key and emails to `public/js/config.js`
- Keep Auth sessions persistent and avoid a short inactivity timeout
- Attach the real first-payment screenshot later through the admin UI

## Next

Finish live Supabase setup. Follow `09-execution-discipline.mdc`. Do not claim live acceptance is operational until frontend, database, storage, and authorization are verified.
