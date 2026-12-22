# Architecture

This file separates planned design from what exists today.

## Implemented now

- Static files live in `public/`
- GitHub Pages should publish only `public/`
- A design preview UI is in place with labeled synthetic data
- Chart.js 4.6.3 is vendored in `public/assets/vendor/` and loaded only after the dashboard opens
- Supabase JS 2.121.0 is vendored and loaded only when client config is complete
- Chart math lives in `public/js/money.js`. Chart rendering lives in `public/js/charts.js`
- Auth, proof, and payment client modules exist
- SQL for roles, payments, acceptance, immutability, and private proof storage is in `supabase/migrations/`
- CI checks HTML, CSS, JS, formatting, tests, public paths, and secrets
- Client config now includes the project URL, publishable key, and the two internal Auth emails
- Live schema, Auth users, and remote policies are still unverified. The labeled design preview remains available locally with `?preview=`
- Current development is local only. New commits stay on this machine until an explicit release

## Frontend

- `public/index.html` as the app shell
- CSS in `public/css/` with custom properties
- ES modules in `public/js/`
- Local Chart.js and Supabase JS only. No React, D3, or a second chart library
- Config for the public Supabase URL, publishable key, and two Auth emails
- No bundler required

## Supabase

- Project host: `https://ycuvnvchtbvqwgbkylch.supabase.co`
- The owner first wrote a `.com` host. That host does not resolve. The `.co` host responds for this project ref.
- Use the publishable key in the browser only
- Never use a service role or secret key in this repo
- Auth: keyword login mapped to the two known users, with no public registration UI
- Sessions persist in the browser with `persistSession: true` and `autoRefreshToken: true`
- Keywords and passwords are not stored in localStorage, sessionStorage, cookies, or IndexedDB
- Data API is enabled
- Automatic grants for new tables are disabled, so grants must be explicit
- Automatic RLS is enabled
- Migrations have not been applied to the live project from this repo

## Data

- `profiles`: user id and role `admin` or `viewer`
- `settings`: one arrangement id, total payable, timestamps, and a lock flag
- `payments`: arrangement id, amount, payment date, optional remarks, pending or accepted status, proof metadata, acceptance fields, and revision
- Existing records without acceptance information stay pending
- Amounts use `numeric(12, 2)`
- Timestamps use `timestamptz`
- Payment date is separate from acceptance time

## Auth and roles

- Keyword login is only a simple UI
- Real session comes from Supabase Auth
- Role comes from `profiles`, not from the browser
- RLS, grants, triggers, and storage policies enforce permissions
- The UI can hide controls, but the database must still block unauthorized writes
- Acceptance uses `accept_payment(payment_id, revision)` and is limited to the viewer
- After the first accepted payment, total payable is locked

## Proof storage

- Private bucket: `payment-proofs`
- Allowed types: JPEG, PNG, WebP
- Max size: 5 MB
- Object names are unique and not based only on the original filename
- The payment row stores the private path and metadata, not a public URL
- Signed URLs are short-lived and are not stored in the database

## Data flow

1. User opens the static site
2. The app restores a saved session or shows login
3. User enters the keyword
4. Browser talks to Supabase Auth
5. Browser reads or writes through the Data API and Storage
6. Friend acceptance goes through the acceptance RPC
7. UI shows NPR amounts, Kathmandu dates, proof, and the two repayment charts

The labeled design preview stays available locally with `?preview=`. Live data needs applied SQL and the two Auth users. The live URL now serves the app login page. The live client still uses the previous Auth emails until an explicit release.

## Hosting

- GitHub Pages project site
- Expected URL: `https://bishalranjit0606.github.io/emi-tracker/`
- Custom domain path: `https://bishalranjitkar.com.np/emi-tracker/`
- Use relative asset paths because of the repo subpath
- Deploy workflow uploads `public/` only
- Do not push or deploy new local work until the owner explicitly authorizes a release
- Keep the existing remote site, workflows, Pages settings, and custom domain unchanged during local development

## Security boundaries

- Browser code is public
- Publishable key may live in client config
- Secrets, keywords, and real payment data must not be committed
- RLS, grants, triggers, and storage policies are the real permission layer
- The Supabase project owner still has infrastructure-level control
- Accepted records are immutable through the application, not cryptographically immutable against the database owner

## Constraints

- No dedicated backend
- No SPA framework
- Do not publish docs, workflows, or SQL as the website
- Do not deploy a live frontend that depends on unapplied migrations
- Do not apply production migrations or change production records without explicit approval
