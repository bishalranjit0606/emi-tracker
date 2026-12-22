---
name: deployment-check
description: Validate EMI Tracker GitHub Pages deploy setup, workflows, and live URL. Use when changing CI/CD, preparing a release, or checking whether the site actually deployed.
---

# Deployment check

1. Confirm workflows deploy only `public/`
2. Confirm CI runs before deploy
3. Confirm Pages source is GitHub Actions
4. Run `npm run ci`
5. After push, check Actions results
6. Open the Pages URL and confirm the live page

If `gh` is logged out or Pages is disabled, give the exact manual steps.
Do not claim deploy success without checking the live URL or Actions result.
