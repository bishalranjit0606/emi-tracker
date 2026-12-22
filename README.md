# EMI Tracker

Personal installment tracker for two friends. One person records repayments. The other person can see paid amount, remaining balance, and payment dates.

This repo is in the design phase. The public page is a labeled design preview with sample amounts.

## Features

Planned:

- Keyword login for two users
- Admin payment management
- Viewer read-only progress
- NPR amounts and Asia/Kathmandu dates

The current site is a design preview. Auth and live data are not connected yet. The preview includes a repayment donut and a cumulative journey chart with labeled sample data.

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

The project already exists. Client setup comes later. Use the publishable key only. Never commit secret keys or login keywords.

## Deploy

Push to `main` after CI. The deploy workflow uploads `public/` to GitHub Pages.

Pages must use GitHub Actions as the source.

Expected URL: `https://bishalranjit0606.github.io/emi-tracker/`

## Docs

- [Project](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design](docs/DESIGN.md)
- [Roadmap](docs/ROADMAP.md)
- [Status](docs/STATUS.md)
- [Handoff](docs/HANDOFF.md)

## Status

Phase 2 design preview. See [docs/STATUS.md](docs/STATUS.md).
