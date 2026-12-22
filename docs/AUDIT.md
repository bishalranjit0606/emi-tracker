# Readiness audit

Date: 2026-12-22

This audit inspects the real repository, local preview, live URL, and unauthenticated Supabase endpoints. Documentation alone was not trusted.

## Follow-up on 2026-12-22

A later local QA pass found the client config now includes the project URL, publishable key, and the two internal Auth emails. Remote tables and the private proof bucket are still missing. Public signup is still enabled. The live URL still serves the Jekyll README. Local QA fixes were made after that pass. This original audit text below is historical and is no longer the current client-config state.

No production database changes were made. No service role key or database password was requested. No real payment records, keywords, tokens, or private screenshots are recorded here.

## Executive summary

The local app is a labeled design preview with payment proof, friend review, and preview acceptance. Client modules and a SQL migration exist for live auth, storage, and acceptance. Live Supabase is not connected. The publishable key and Auth emails are empty.

The live URL currently serves the GitHub Jekyll README, not the app. App CSS and JS return 404 on that URL.

The project is not ready for live payment use. Current development is local only. Do not push or deploy until the owner explicitly authorizes a release. After that approval, restore GitHub Pages so `public/` is served, then apply the reviewed SQL on the confirmed project.

## Repository state

- Branch: `main`
- Tracking: up to date with `origin/main`
- Working tree at audit start: clean
- Remote: `https://github.com/bishalranjit0606/emi-tracker.git`
- Latest commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Message: `docs: record acceptance rules and disconnected live Supabase setup`
- Uncommitted changes at audit start: none
- GitHub CLI: logged out

### Structure

- `.cursor/rules/` and `.cursor/skills/`
- `docs/`
- `public/` site files
- `supabase/migrations/20261222_001_payments_acceptance.sql`
- `tests/money.test.js`, `tests/acceptance.test.js`, `tests/public-site.test.js`
- `scripts/scan-secrets.mjs`, `scripts/validate-public.mjs`
- `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`

### Frontend files

- `public/index.html`
- `public/css/styles.css`
- `public/js/acceptance.js`, `api.js`, `auth.js`, `charts.js`, `config.js`, `main.js`, `money.js`, `preview-data.js`, `proof.js`, `viewer.js`
- Local Chart.js 4.6.3 and Supabase JS 2.121.0 in `public/assets/vendor/`
- `public/.nojekyll` exists
- No `CNAME` file in the repo. The custom domain is configured on GitHub.

### Tests and workflows

- Tests cover money math, preview acceptance rules, proof signatures, and markup
- No live Auth, RLS, storage, or concurrency tests
- CI runs HTML, CSS, JS, format, tests, public path, and secret checks
- Deploy uploads `public/` after CI

## Feature status matrix

Status meanings:

- Implemented and verified: present in code and checked in this audit
- Implemented but unverified: present in code, not live-tested
- Partially implemented: some real code exists, live path is incomplete
- UI only: visible control without live behavior
- Not implemented: missing
- Blocked: cannot be completed until an external setup step

### Authentication

| Feature                            | Status                     | Evidence                                                                                                                                 |
| ---------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Single-keyword login               | Partially implemented      | `public/index.html` login form. `public/js/auth.js` `loginWithKeyword`. Live submit currently shows that sign-in is not connected.       |
| Separate admin and friend accounts | Partially implemented      | `loginWithKeyword` tries `adminEmail` then `friendEmail`. Both emails are empty in `public/js/config.js`. Remote users were not visible. |
| Supabase Auth integration          | Partially implemented      | Client is created only when config is complete. Config is incomplete, so the client is not initialized.                                  |
| Persistent sessions                | Implemented but unverified | `persistSession: true` and `storage: window.localStorage` in `public/js/auth.js`. Not live-tested.                                       |
| Automatic token refresh            | Implemented but unverified | `autoRefreshToken: true` in `public/js/auth.js`. Not live-tested.                                                                        |
| Session restoration                | Partially implemented      | Boot view in `public/index.html`. `restoreSession` in `auth.js`. `start()` in `main.js` skips restore while config is incomplete.        |
| Logout                             | Partially implemented      | Preview logout returns to login. Live path calls `supabase.auth.signOut()`. Live logout was not tested.                                  |
| Trusted role detection             | Partially implemented      | `resolveRole` reads `profiles.role`. Preview role buttons are local only.                                                                |
| Disabled public registration       | Partially implemented      | No sign-up UI in `public/`. Remote Auth sign-up setting could not be checked.                                                            |

### Dashboard

These dashboard items were verified on the local preview at `http://localhost:4173/` with labeled sample data. They are not live on the public URL.

| Feature                    | Status                   | Evidence                                                                                                 |
| -------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------- |
| Total payable              | Implemented and verified | `#payable-amount` in `index.html`, `renderLedger` in `main.js`. Local preview showed the sample payable. |
| Total recorded payments    | Implemented and verified | `#paid-amount`. Local preview showed recorded paid from sample payments.                                 |
| Total accepted payments    | Implemented and verified | `#accepted-amount`.                                                                                      |
| Pending payment amount     | Implemented and verified | `#pending-amount`.                                                                                       |
| Remaining balance          | Implemented and verified | Recorded remaining and confirmed remaining in the summary.                                               |
| Repayment percentage       | Implemented and verified | Donut center `#donut-percent`.                                                                           |
| Donut chart                | Implemented and verified | `#donut-chart`, `public/js/charts.js`. Chart.js loads after the dashboard opens.                         |
| Cumulative repayment chart | Implemented and verified | `#journey-chart`.                                                                                        |
| Payment history            | Implemented and verified | `#history-list`, `renderHistory`.                                                                        |
| Loading states             | Implemented and verified | `#loading-state`. Seen briefly while opening the preview.                                                |
| Empty states               | Implemented and verified | `?preview=empty` showed no payments, empty journey, and NPR 0.00 paid.                                   |
| Error states               | Partially implemented    | `#error-state` exists. Live load failure was not exercised because live data is disconnected.            |

### Admin functionality

Preview actions change in-memory sample data only. Live writes are coded and inactive.

| Feature                       | Status                   | Evidence                                                                                                                                         |
| ----------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Configure total payable       | Partially implemented    | Payable form in `index.html`. Preview save in `main.js`. Live `savePayable` in `api.js`. Sample ledger with an accepted payment locks the field. |
| Add payments                  | Partially implemented    | Payment form and preview insert. Live `createPayment` exists.                                                                                    |
| Edit pending payments         | Partially implemented    | Edit button fills the form. Live `updatePendingPayment` exists.                                                                                  |
| Delete pending payments       | Partially implemented    | Delete button with confirm. Live `deletePendingPayment` exists.                                                                                  |
| Upload screenshot             | Partially implemented    | File, camera, and drop zone. Preview keeps a local object URL. Live upload is in `api.js`.                                                       |
| Preview screenshot            | Implemented and verified | Local proof viewer opened the labeled sample proof.                                                                                              |
| Replace pending proof         | Partially implemented    | Edit can replace the selected file in preview. Live replace is in `updatePendingPayment`.                                                        |
| View accepted payment records | Implemented and verified | Accepted sample row shows status, timestamp, and View proof. No Edit or Delete on that row.                                                      |

### Friend functionality

| Feature                           | Status                   | Evidence                                                                                                       |
| --------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| View dashboard                    | Implemented and verified | Friend preview hides the admin form and shows the same sample summary.                                         |
| View payment history              | Implemented and verified | Friend history shows pending and accepted sample rows.                                                         |
| Open payment screenshots          | Implemented and verified | View proof opened the sample proof viewer.                                                                     |
| Review pending payments           | Implemented and verified | Accept payment opened the review dialog with sample amount, date, remark, and status.                          |
| Confirm receipt                   | Partially implemented    | Preview confirm works after the screenshot loads. Confirm without proof is blocked. Live RPC is not connected. |
| Record acceptance date and time   | Partially implemented    | Preview writes a browser timestamp. Live timestamp must come from the database.                                |
| Display accepted and locked state | Implemented and verified | After preview acceptance, the sample row showed Accepted, a timestamp, and no Accept button.                   |

### Database and security

Local SQL is not the same as a live database. Remote tables, grants, RLS, users, roles, bucket, and policies were not visible without an API key.

| Feature                                      | Status                | Evidence                                                                                                                       |
| -------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Supabase connection                          | Blocked               | Host responds. Unauthenticated REST returns missing API key. Client config has an empty publishable key.                       |
| Database tables                              | Partially implemented | SQL defines `profiles`, `settings`, and `payments`. Remote tables were not confirmed.                                          |
| Database migrations                          | Partially implemented | Local file `supabase/migrations/20261222_001_payments_acceptance.sql`. Not applied from this repo. Remote apply state unknown. |
| Explicit API grants                          | Partially implemented | SQL revokes and grants table and function access. Remote grants not confirmed.                                                 |
| Row Level Security                           | Partially implemented | SQL enables RLS and member policies. Remote policies not confirmed.                                                            |
| Trusted role assignments                     | Not implemented       | No remote `profiles` rows could be checked. Client emails are empty.                                                           |
| Private storage bucket                       | Partially implemented | SQL creates private `payment-proofs`. Remote bucket not confirmed.                                                             |
| Storage access policies                      | Partially implemented | SQL has select, insert, update, and delete policies. Remote policies not confirmed.                                            |
| Acceptance RPC                               | Partially implemented | SQL `accept_payment`. Client calls it in live mode. Not applied or live-tested.                                                |
| Server-generated acceptance timestamp        | Partially implemented | SQL trigger sets `accepted_at = now()`. Preview uses the browser clock.                                                        |
| Accepted payment immutability                | Partially implemented | SQL trigger blocks update and delete of accepted rows. Not live-tested.                                                        |
| Accepted screenshot immutability             | Partially implemented | Storage delete requires that no payment still points at the object. Not live-tested.                                           |
| Payment revision checks                      | Partially implemented | Client sends revision. SQL RPC compares revision. Preview tests cover stale revision.                                          |
| Concurrency protection                       | Partially implemented | SQL RPC uses `FOR UPDATE`. Not live-tested.                                                                                    |
| Total payable locking after first acceptance | Partially implemented | SQL trigger and preview lock. Sample accepted payment disables the payable field. Not live-tested.                             |

### Design

Verified on the local preview. The live URL is the README, so live design was not the app.

| Feature                            | Status                     | Evidence                                                                                                                  |
| ---------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Premium bright fintech theme       | Implemented and verified   | Porcelain background, forest actions, white cards on the local preview.                                                   |
| Consistent financial color palette | Implemented and verified   | Tokens in `public/css/styles.css` and `docs/DESIGN.md`.                                                                   |
| Professional SVG icons             | Implemented and verified   | Local Phosphor files.                                                                                                     |
| No emoji interface icons           | Implemented and verified   | No emoji found in `public/`. Markup test also checks this.                                                                |
| Premium typography                 | Implemented and verified   | Self-hosted Manrope.                                                                                                      |
| Money-themed illustrations         | Implemented and verified   | Wallet, reaction, and empty-wallet SVGs.                                                                                  |
| Memes and GIF components           | Not implemented            | No GIF or meme files. `docs/ASSETS.md` lists them as planned later.                                                       |
| Responsive charts                  | Implemented and verified   | Donut and journey rendered at phone widths.                                                                               |
| Mobile-first layouts               | Implemented and verified   | No horizontal overflow at 320, 360, 375, 390, 430, 768, and 1440.                                                         |
| Correct input focus styling        | Implemented and verified   | Login field uses one wrapper boundary and a green focus halo.                                                             |
| No overlapping input borders       | Implemented and verified   | Nested input border is 0. Wrapper owns the border.                                                                        |
| Accessible controls                | Partially implemented      | Labels, skip link, and named icon buttons exist. A full keyboard and contrast pass was not repeated as a dedicated audit. |
| Reduced-motion support             | Implemented but unverified | CSS and chart code include `prefers-reduced-motion`. Not visually retested with reduced motion on.                        |

### Deployment

| Feature                                | Status                   | Evidence                                                                                                                                                     |
| -------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Working CI workflow                    | Implemented and verified | Local `npm run ci` passed. GitHub CI #12 for `14f9526` completed successfully.                                                                               |
| Working deployment workflow            | Partially implemented    | Deploy #12 for `14f9526` completed successfully, but the live URL does not serve `public/`.                                                                  |
| GitHub Pages configuration             | Blocked                  | Live HTML is Jekyll v3.10.0 README. `pages-build-deployment` is still active.                                                                                |
| Custom domain compatibility            | Partially implemented    | `https://bishalranjit0606.github.io/emi-tracker/` redirects to `https://bishalranjitkar.com.np/emi-tracker/`. The custom domain currently serves the README. |
| Relative asset paths                   | Implemented and verified | `public/index.html` uses `./` paths. Public path test passed.                                                                                                |
| Private files excluded from deployment | Partially implemented    | Deploy workflow uploads `public/` only. Current live site is not that artifact.                                                                              |
| No exposed private credentials         | Implemented and verified | Secret scan passed. Config has no publishable key. No `.env` file.                                                                                           |

## Supabase readiness

- Project URL in config: `https://ycuvnvchtbvqwgbkylch.supabase.co`
- Publishable key: empty
- Admin email: empty
- Friend email: empty
- `isSupabaseConfigured()` is false
- Supabase client is not initialized in the current build
- Local migration file exists
- Migration apply on the remote project was not confirmed
- Admin and friend Auth accounts were not confirmed
- Role assignments were not confirmed
- Payment proof bucket was not confirmed
- Storage policies were not confirmed
- Database security policies were not tested

Unauthenticated checks:

- Auth health and REST returned missing API key
- Project ref header: `ycuvnvchtbvqwgbkylch`

Remote dashboard access was unavailable. Local SQL files must not be treated as applied migrations.

## Browser findings

Live URL `https://bishalranjitkar.com.np/emi-tracker/`:

- Serves the repo README through Jekyll
- `/css/styles.css`, `/js/main.js`, and app assets return 404
- `/.nojekyll` returns 404
- Phone width 375 shows the README, not the tracker

Local `http://localhost:4173/`:

- Login, preview, charts, history, proof viewer, friend review, and preview acceptance worked
- Continue without Supabase shows that sign-in is not connected
- No page errors were recorded during the checked preview flow
- Local assets loaded
- Login input focus uses one boundary
- Review dialog Accept button sits low on a 375px screen and needs a scroll to reach
- Confirm receipt wraps onto two lines on a phone
- At 320px the preview role buttons wrap to two lines
- Design is a forest and porcelain finance UI with original SVG art, not a generic pastel dashboard
- Memes and GIFs are absent
- `lock.svg` exists, but accepted rows use the shield-check icon

## Tests

Command: `npm run ci`

Result: passed

- HTML validate passed
- Stylelint passed
- ESLint passed
- Prettier check passed
- 24 tests passed, 0 failed
- Public site check passed, 47 files
- Secret scan passed, 91 files

Missing tests:

- Live login and session restore
- RLS allow and deny cases
- Storage policy cases
- Acceptance RPC concurrency
- Live chart updates from database records

GitHub CLI is logged out. Actions status was read from the public Actions page.

## Security findings

- No service role key, password, or keyword is in the repo
- Publishable key is not committed
- Live writes are currently impossible from the public site because config is incomplete
- SQL is written to enforce roles, RLS, grants, proof privacy, and accepted-record locks, but those controls are unverified on the remote project
- Preview acceptance is labeled sample behavior and is not a live lock
- The database owner would still have infrastructure-level control after migration
- A screenshot still does not prove a bank transfer

## Deployment status

- Latest commit on `main`: `14f9526`
- CI #12: success, `https://github.com/bishalranjit0606/emi-tracker/actions/runs/51021868080`
- Deploy #12: success, `https://github.com/bishalranjit0606/emi-tracker/actions/runs/51021867880`
- pages build and deployment: success, `https://github.com/bishalranjit0606/emi-tracker/actions/runs/51021865318`
- Live URL does not show the app

The successful Deploy workflow is not enough. The live site is currently the Jekyll README.

## Missing functionality

- Live keyword login
- Live persistent sessions
- Live admin payment writes
- Private proof storage in use
- Live friend acceptance
- Live accepted-record locks
- Live financial data and charts
- Memes or GIF reactions
- End-to-end tests against a test project
- Live URL serving `public/`

## Manual actions required

1. In GitHub Pages settings, set the source to GitHub Actions only. Stop the branch Jekyll publish if it is still enabled.
2. Confirm the live URL shows the EMI Tracker login, not the README.
3. Confirm the Supabase project for `https://ycuvnvchtbvqwgbkylch.supabase.co`.
4. Disable public sign-up.
5. Create two Auth users. Use different passwords. Those passwords are the keywords. Do not commit them.
6. Apply `supabase/migrations/20261222_001_payments_acceptance.sql`.
7. Insert one `profiles` row for admin and one for friend.
8. Confirm the private `payment-proofs` bucket and storage policies.
9. Keep Auth sessions persistent. Do not add a short inactivity timeout.
10. Put the publishable key and the two Auth emails in `public/js/config.js`. Never put the service role key there.
11. After admin sign-in, attach the real first screenshot through the dashboard. Do not upload it to GitHub.
12. Do not mark old payments accepted automatically.

## Next implementation task

Do not start live feature coding until Pages serves `public/` and the owner confirms the Supabase project.

Then apply the existing schema, create the two users and roles, and only after that put the publishable key and emails in client config.

Dependencies:

1. Pages must serve the app before live UI checks mean anything
2. Schema and roles must exist before login can succeed
3. Persistent sessions depend on Auth users and client config
4. Payment management depends on admin role and tables
5. Proof storage depends on the private bucket and policies
6. Recipient acceptance depends on friend role, proof, and the RPC
7. Immutability depends on applied triggers and storage rules
8. Live charts depend on authenticated payment records
9. Mobile visual refinement can continue on the local preview
10. End-to-end tests need a non-production or confirmed test setup
11. Production deploy needs CI, Pages source, and a verified live URL

## Files to create or modify next

After this audit, the next code or config files are:

- GitHub Pages settings, manual
- `supabase/migrations/20261222_001_payments_acceptance.sql`, apply only, do not rewrite unless review finds a fault
- `public/js/config.js`, add publishable key and emails after remote setup
- `docs/STATUS.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md`, after each real setup step

Do not add real amounts, keywords, or screenshots to the repo.
