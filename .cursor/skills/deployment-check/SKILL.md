---
name: deployment-check
description: Validate EMI Tracker GitHub Pages deploy setup, workflows, and live URL. Use when changing CI/CD, preparing a release, or checking whether the site actually deployed.
---

# Deployment check

Local development is the default. Do not push or deploy unless the user explicitly authorizes a release. Follow `.cursor/rules/00-release-control.mdc`.

## Local prep

1. Confirm workflows deploy only `public/`
2. Confirm CI runs before deploy
3. Confirm Pages source is GitHub Actions
4. Run `npm run ci`
5. Keep existing workflows, Pages settings, and the custom domain unchanged unless a later authorized release needs a documented fix

## After an explicitly authorized release

1. Push only the intended commits
2. Check Actions results
3. Open the Pages URL and confirm the live page

If `gh` is logged out or Pages is disabled, give the exact manual steps.
Do not claim deploy success without checking the live URL or Actions result.
Do not treat task completion as release approval.
