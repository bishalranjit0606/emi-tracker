# Supabase

This folder holds the EMI Tracker schema for auth roles, payments, proof storage, and acceptance.

The live project is not changed from this repo automatically. Apply the SQL only after you confirm the target project.

## Manual setup

1. Open the Supabase project for `https://ycuvnvchtbvqwgbkylch.supabase.co`.
2. Create two Auth users. Do not enable public sign-up.
3. Give each user a different password. Those passwords are the two access keywords. Do not commit them.
4. Run `migrations/20261222_001_payments_acceptance.sql` in the SQL editor.
5. Insert one `profiles` row for each user: `admin` and `friend`.
6. Put the publishable key and the two Auth emails in `public/js/config.js`. Never put the service role key or keywords there.
7. In Auth settings, keep sessions persistent. Do not add a short inactivity timeout.
8. After the admin signs in, attach the real first-payment screenshot through the dashboard. Do not upload that file to GitHub.

## Security notes

- The `payment-proofs` bucket is private.
- Only the friend can call `accept_payment`.
- Accepted payments cannot be updated or deleted through the app or Data API.
- The database owner still has infrastructure-level control.
- Uploading a screenshot does not verify a bank transaction.

Never commit service role keys, secret keys, passwords, login keywords, or real payment screenshots.
