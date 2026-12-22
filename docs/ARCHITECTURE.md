# Architecture

This file separates planned design from what exists today.

## Implemented now

- Static files live in `public/`
- GitHub Pages should publish only `public/`
- A design preview UI is in place with labeled synthetic data
- Chart.js 4.6.3 is vendored in `public/assets/vendor/` and loaded only after the dashboard opens
- Chart math lives in `public/js/money.js`. Chart rendering lives in `public/js/charts.js`
- CI checks HTML, CSS, JS, formatting, tests, public paths, and secrets
- Supabase is not connected yet

## Planned frontend

- `public/index.html` as the app shell
- CSS in `public/css/` with custom properties
- ES modules in `public/js/`
- Local Chart.js only. No React, D3, or a second chart library
- Config for the public Supabase URL and publishable key in client code
- No bundler required

## Planned Supabase

- Project host: `https://ycuvnvchtbvqwgbkylch.supabase.co`
- The owner first wrote a `.com` host. That host does not resolve. The `.co` host responds for this project ref.
- Use the publishable key in the browser only
- Never use a service role or secret key in this repo
- Auth: keyword login mapped to the two known users, with no public registration UI
- Data API is enabled
- Automatic grants for new tables are disabled, so grants must be explicit
- Automatic RLS is enabled

## Planned data

Tables will be designed in Phase 3. Expected ideas:

- A settings row for total payable amount
- A payments table with amount, date, optional remark, and timestamps
- Role data that marks admin vs viewer

Exact schema is not implemented yet.

## Planned auth and roles

- Keyword login is only a simple UI
- Real session comes from Supabase Auth
- RLS and grants enforce admin write and viewer read
- The UI can hide admin controls, but the database must still block viewer writes

## Data flow

1. User opens the static site
2. User enters the keyword
3. Browser talks to Supabase Auth
4. Browser reads or writes through the Data API
5. UI shows NPR amounts, Kathmandu dates, and the two repayment charts

## Hosting

- GitHub Pages project site
- Expected URL: `https://bishalranjit0606.github.io/emi-tracker/`
- Use relative asset paths because of the repo subpath
- Deploy workflow uploads `public/` only

## Security boundaries

- Browser code is public
- Publishable key may live in client config later
- Secrets, keywords, and real payment data must not be committed
- RLS is the real permission layer

## Constraints

- No dedicated backend
- No SPA framework
- Do not publish docs, workflows, or SQL as the website
