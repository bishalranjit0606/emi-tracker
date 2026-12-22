# Supabase

This folder holds the EMI Tracker schema for auth roles, payments, proof storage, and acceptance.

The live project is not changed from this repo automatically. Apply the SQL only after you confirm the target project.

Follow `docs/SUPABASE_SETUP.md`.

## Files

- `setup.sql`: complete SQL editor script
- `migrations/20261222_001_payments_acceptance.sql`: earlier draft, never applied from this repo
- `migrations/20261222_002_viewer_arrangement_storage.sql`: current versioned migration
- `assign_roles.sql`: maps the two internal emails to `admin` and `viewer`
- `verify.sql`: read-only checks

## Security notes

- The `payment-proofs` bucket is private
- Only the viewer can call `accept_payment`
- Accepted payments cannot be updated or deleted through the app or Data API
- Proof objects are not deleted by the app
- The database owner still has infrastructure-level control
- Uploading a screenshot does not verify a bank transaction

Never commit service role keys, secret keys, passwords, login keywords, or real payment screenshots.
