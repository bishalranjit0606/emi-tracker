# EMI Tracker

Personal installment tracker for two friends. The admin records repayments and attaches proof. The friend reviews proof and accepts payments.

Local work stays on this machine until an explicit release. Remote Supabase setup is not applied yet. The public URL now serves the app login page. Live login still needs the remote SQL, the two Auth users, and a later release of the current client config.

## Features

Prepared locally:

- Keyword login for two users
- Persistent signed-in sessions
- Admin payment records with private screenshots
- Friend review and permanent acceptance
- NPR amounts and Asia/Kathmandu dates

The labeled design preview is still available. Live ledger use needs the remote SQL, two Auth users, and role rows. See [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md).

## Stack

- HTML, CSS, JavaScript
- Supabase
- GitHub Pages
- GitHub Actions

## Structure

- `public/` site files
- `docs/` project memory
- `.cursor/` rules and skills
- `.github/workflows/` CI and deploy
- `tests/` and `scripts/` checks
- `supabase/` setup SQL and migrations

## Local development

```bash
npm install
npm start
```

Open `http://localhost:4173`.

The normal login screen does not show sample data. For local design review, open `http://localhost:4173/?preview=default`.

## Tests

```bash
npm run ci
```

## Supabase

Use `https://ycuvnvchtbvqwgbkylch.supabase.co`. Follow [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md). Use the publishable key only. Never commit secret keys or login keywords.

Do not apply production SQL without explicit approval.

## Deploy

Development is local only. Do not push or deploy after ordinary tasks.

The existing remote site, workflows, Pages settings, and custom domain stay in place. A later explicit release can push verified commits. After that, the deploy workflow uploads `public/` to GitHub Pages.

Do not deploy a frontend that depends on unapplied migrations.

Pages must use GitHub Actions as the source.

Expected URL: `https://bishalranjit0606.github.io/emi-tracker/`

See `docs/RELEASE_CHECKLIST.md`.

## Docs

- [Project](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Supabase setup](docs/SUPABASE_SETUP.md)
- [Design](docs/DESIGN.md)
- [Roadmap](docs/ROADMAP.md)
- [Status](docs/STATUS.md)
- [Handoff](docs/HANDOFF.md)

## Status

DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED

Remote Supabase is not verified yet. See [docs/STATUS.md](docs/STATUS.md).
