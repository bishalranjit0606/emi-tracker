# Handoff

## Latest session

Switched the project to local-only development until explicit release approval. Added `.cursor/rules/00-release-control.mdc` and removed automatic push and deploy instructions. No app features were added. No production database changes were made. Nothing was pushed or deployed.

The previous readiness audit remains in `docs/AUDIT.md`. The local site is still a labeled design preview. Live Supabase stays disconnected. The live URL currently serves the GitHub Jekyll README, not the app.

## Files

- `.cursor/rules/00-release-control.mdc`
- `.cursor/rules/00-project-context.mdc`
- `.cursor/rules/01-development-workflow.mdc`
- `.cursor/rules/05-security.mdc`
- `.cursor/rules/06-git-and-deployment.mdc`
- `.cursor/rules/07-documentation.mdc`
- `.cursor/rules/09-execution-discipline.mdc`
- `.cursor/skills/deployment-check/SKILL.md`
- `.cursor/skills/project-context-maintenance/SKILL.md`
- `AGENTS.md`, `README.md`, `CHANGELOG.md`
- `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/STATUS.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md`, `docs/DECISIONS.md`, `docs/RELEASE_CHECKLIST.md`, `docs/AUDIT.md`

## Context

- Release status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED
- Design previews use labeled synthetic data only
- Preview states: default, `?preview=empty`, `one`, `complete`, `overpay`, `missing`
- Friend preview: `?role=friend` or the Friend preview button
- Chart.js loads only after the dashboard opens
- Supabase JS loads only when config is complete
- Do not commit real amounts, dates, remarks, keywords, or screenshots
- Do not mark the first live payment as accepted
- Use `https://ycuvnvchtbvqwgbkylch.supabase.co` later
- Public site is only `public/`
- GitHub CLI is logged out
- Latest local commit: `fac15b82100724a57b667cbf03aeb52627df2a09`
- Latest known remote commit: `14f9526b508233b70976fb907b13bf56e641794e`
- Local commits ahead of remote: 2
- Confirm with `git rev-parse HEAD` if a later local tracking commit exists
- Remote migration apply, Auth users, roles, bucket, and policies were not confirmed
- Do not push or deploy unless the owner explicitly authorizes a release

## Tests

- Release-control work is docs and rules. Local `npm run ci` is required before the local commit.
- Earlier audit: local `npm run ci` passed, 24 tests, public 47 files
- Live auth, RLS, storage, and concurrency tests were not run
- Migration was not applied

## Outstanding

- Keep accumulating verified local commits
- After explicit release approval: set Pages source to GitHub Actions and confirm the live URL shows the app
- Apply SQL on the confirmed live project only after explicit production approval
- Create two Auth users and `profiles` rows
- Add publishable key and emails to `public/js/config.js`
- Keep Auth sessions persistent and avoid a short inactivity timeout
- Attach the real first-payment screenshot later through the admin UI

## Next

Continue local work only. Follow `00-release-control.mdc` and `09-execution-discipline.mdc`. Do not claim live acceptance is operational until frontend, database, storage, and authorization are verified. Do not push or deploy.
