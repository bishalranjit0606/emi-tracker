---
name: project-context-maintenance
description: Update EMI Tracker status, handoff, changelog, roadmap, and decision docs. Use at the end of meaningful work and when project memory files are stale.
---

# Project context maintenance

Update only what changed:

- `docs/STATUS.md`: phase, done, pending, blockers, next step, and release status
- `docs/HANDOFF.md`: last session, files, tests, next step
- `CHANGELOG.md`: real Added/Changed/Fixed/Removed/Security notes
- `docs/ROADMAP.md`: check a box only when it is actually done
- `docs/DECISIONS.md`: add a dated entry for new decisions
- `docs/RELEASE_CHECKLIST.md`: keep the release gate current

Keep secrets and real payment data out of docs.

Record:

- Current local branch
- Latest local commit
- Latest known remote commit
- Number of local commits ahead of the remote
- Completed features
- Pending features
- Test results
- Known issues
- Production readiness
- Deployment approval status

Default release status: `DEVELOPMENT — LOCAL ONLY — DEPLOYMENT NOT AUTHORIZED`

Do not push or deploy after updating docs. Follow `.cursor/rules/00-release-control.mdc`.
