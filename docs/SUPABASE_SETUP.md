# Supabase setup

These steps prepare the existing EMI Tracker project. They have **not** been applied from this repo.

Local files:

- `supabase/setup.sql`
- `supabase/migrations/20261222_002_viewer_arrangement_storage.sql`
- `supabase/assign_roles.sql`
- `supabase/verify.sql`

Remote database: unchanged until you run the SQL yourself.

A local check on 2026-12-22 found Auth reachable, public signup still enabled, tables `profiles`, `settings`, and `payments` missing, and bucket `payment-proofs` missing. Do not treat local SQL files as applied remote migrations.

Use `https://ycuvnvchtbvqwgbkylch.supabase.co`. The `.com` host does not resolve.

Never paste a service role key, secret key, database password, or login keyword into this repo.

## 1. Confirm the project

1. Open the Supabase dashboard.
2. Confirm the project ref is `ycuvnvchtbvqwgbkylch`.
3. Confirm Data API is enabled.
4. Confirm automatic API grants are disabled.
5. Confirm automatic RLS is enabled.

## 2. Disable public signup

1. Open Authentication.
2. Open Sign In / Providers, or Auth settings.
3. Turn off **Allow new users to sign up**.
4. Keep email login enabled for the two existing users.
5. Do not add a public registration page.

A local check on 2026-12-22 found public signup still enabled on the live project (`disable_signup: false`). Turn it off before real use.

## 3. Create the two Auth users

Create both users in Authentication → Users → Add user. Auto-confirm both emails.

Admin:

- Email: `admin@emi-tracker.example`
- Password: the admin access keyword. Use a long unique passphrase. Do not reuse the viewer keyword.

Viewer:

- Email: `viewer@emi-tracker.example`
- Password: the viewer access keyword. Use a different long unique passphrase.

Do not put those passwords in GitHub, docs, or chat logs.

The website asks only for the keyword. The app tries the two internal emails and never shows them.

## 4. Apply the schema

1. Open the SQL editor.
2. Paste the full contents of `supabase/setup.sql`.
3. Run it once.
4. The script is safe to re-run. It does not drop tables, truncate data, or accept old payments.

`supabase/migrations/20261222_002_viewer_arrangement_storage.sql` contains the same statements for version history.

This creates or updates:

- `profiles`, `settings`, and `payments`
- role helpers, grants, and RLS
- `accept_payment`
- accepted-record and payable-lock triggers
- private bucket `payment-proofs`
- storage read and upload policies

Old proof files are kept. The app does not delete storage objects, so accepted evidence cannot be removed by a cleanup race.

## 5. Assign roles

After both Auth users exist, run `supabase/assign_roles.sql` in the SQL editor.

It looks up the two internal emails and writes `admin` and `viewer` into `public.profiles`.

Users cannot change these rows from the website.

## 6. Verify

Run `supabase/verify.sql`.

Expect:

- tables `payments`, `profiles`, `settings`
- the listed constraints and functions
- member, admin, and viewer policies
- bucket `payment-proofs` with `public = false`
- two profile rows after role assignment

## 7. Session settings

Keep sessions persistent. Do not add a short inactivity timeout.

The browser client already uses `persistSession: true` and `autoRefreshToken: true`.

## 8. First real records

After the admin can sign in on the local site:

1. Enter the agreed total payable.
2. Add the first payment with its real screenshot.
3. Leave it pending until the friend accepts it.

Do not put those real amounts, dates, remarks, or screenshots in this repository.

## What is still blocked

- This repo has not applied the SQL remotely
- The two Auth users were not created from this repo
- Live authorization tests that need those accounts were not run
- Do not deploy a frontend that depends on this schema until the remote setup is verified
