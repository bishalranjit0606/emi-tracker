# Status

- Current phase: Phase 3 prep, live Supabase not connected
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
- GitHub CI passed on commit `9814e24`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51019851485
- Deploy workflow passed on commit `9814e24`: https://github.com/bishalranjit0606/emi-tracker/actions/runs/51019851494
- Live URL now shows the design preview: https://bishalranjitkar.com.np/emi-tracker/
- Payment acceptance requirements persisted. Friend is no longer strictly read-only.
- SQL migration written for roles, payments, proof storage, acceptance RPC, and immutability.
- Client modules added for session restore, proof checks, payments, and the screenshot viewer.
- Design preview now shows recorded, accepted, and pending sample amounts, proof review, and friend acceptance.
- Local `npm run ci` passed after the acceptance preview work: 24 tests.

## In progress

- None

## Pending

- Apply the SQL migration to the live Supabase project
- Create the two Auth users and profile roles
- Add the publishable key and Auth emails to client config
- Connect the live dashboard to Supabase
- Attach the real first-payment screenshot through the admin dashboard
- Run live authorization and concurrency tests

## Known issues

- First CI run failed because `package.json` was missing `devDependencies`. Fixed in `94aad34`.
- GitHub CLI is not logged in
- Sign-in, live payment saving, proof storage, and live acceptance are not connected yet
- Live authorization tests were not run

## Blockers

- Live Supabase setup needs the publishable key, two Auth emails, two keywords, and a confirmed SQL apply

## Next action

Apply the migration on the confirmed Supabase project, create the two users, then add the publishable key and emails to client config.
