# Release checklist

Default status: DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED

Do not push or deploy until the owner explicitly authorizes a release.

## Before any release

- [ ] Owner gave an explicit release instruction
- [ ] Working tree is clean except intended release files
- [ ] Local `npm run ci` passed
- [ ] Secret scan passed
- [ ] No real payment records, keywords, or private screenshots are in the repo
- [ ] Docs match the real local state
- [ ] Pages source plan is GitHub Actions
- [ ] Custom domain stays in place
- [ ] Production Supabase changes are separately approved
- [ ] Remote SQL, two Auth users, and role rows are verified
- [ ] Public signup is disabled
- [ ] Live authorization and storage tests passed
- [ ] No force-push or history rewrite is planned

## After an authorized release

- [ ] Intended commits were pushed
- [ ] GitHub Actions results were checked
- [ ] Live URL was opened and confirmed
- [ ] Live favicon and app assets loaded
- [ ] Release status in `docs/STATUS.md` was updated

## Not a release instruction

Continue, Proceed, Fix this, Complete the implementation, Finish everything, Make it production-ready, Run all tests, Commit the changes, Now what?, and Implement the next phase do not authorize a release.
