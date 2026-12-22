# EMI Tracker

Personal installment tracker for two friends. The admin records repayments and attaches proof. The friend reviews proof and accepts payments.

This repo is not live on Supabase yet. Local work stays on this machine until an explicit release. The last audit found the public URL serving the repo README, not the app.

## Features

Planned:

- Keyword login for two users
- Persistent signed-in sessions
- Admin payment records with private screenshots
- Friend review and permanent acceptance
- NPR amounts and Asia/Kathmandu dates

The local site is a design preview. Auth, live data, and proof storage are not connected yet. The preview includes recorded, accepted, and pending sample amounts, proof review, and the two repayment charts.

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
- `supabase/` later migrations

## Local development

```bash
npm install
npm start
```

Open `http://localhost:4173`.

## Tests

```bash
npm run ci
```

## Supabase

The project already exists. Apply `supabase/migrations/20261222_001_payments_acceptance.sql` only after confirming the target project. Then add the publishable key and the two Auth emails to `public/js/config.js`. Use the publishable key only. Never commit secret keys or login keywords.

## Deploy

Development is local only. Do not push or deploy after ordinary tasks.

The existing remote site, workflows, Pages settings, and custom domain stay in place. A later explicit release can push verified commits. After that, the deploy workflow uploads `public/` to GitHub Pages.

Pages must use GitHub Actions as the source.

Expected URL: `https://bishalranjit0606.github.io/emi-tracker/`

See `docs/RELEASE_CHECKLIST.md`.

## Docs

- [Project](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Roadmap](docs/ROADMAP.md)
- [Status](docs/STATUS.md)
- [Handoff](docs/HANDOFF.md)

## Status

DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED

Live Supabase is not connected yet. See [docs/STATUS.md](docs/STATUS.md).
