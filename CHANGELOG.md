# Changelog

## 2026-12-22

### Added

- Persistent project docs, Cursor rules, and project skills
- Temporary public placeholder page for GitHub Pages
- Local lint, format, test, path, and secret-scan checks
- GitHub Actions workflows for CI and Pages deployment
- Original placeholder SVG art and self-hosted OFL fonts

### Fixed

- Restored missing lint and format packages in `package.json` so CI can install them

### Changed

- Recorded the first GitHub CI pass and the Pages-not-enabled deploy failure
- Added persistent agent execution, UI review, and completion-report rules
- Replaced the placeholder page with a premium fintech design preview
- Persisted the new color, type, icon, privacy, and visual-quality rules
- Refined dashboard order and small-phone amount layout after screenshot review
- Recorded GitHub CI and Deploy success for `c091926`, and that the live URL still serves the repo README
- Added a repayment donut and a cumulative journey chart to the design preview
- Replaced the linear progress bar with the donut summary
- Documented chart behavior, local Chart.js 4.6.3, and synthetic preview states
- Recorded GitHub CI and Deploy success for `10c6210`, and that the live URL still serves the repo README
- Fixed overlapping login input borders by making the field wrapper the only visual boundary
- Added keyword show/hide, delayed empty-field validation, and shared input-shell styles for admin fields
- Recorded GitHub CI and Deploy success for `9814e24`, and that the live URL now shows the design preview
- Added persistent session client setup, private payment proof handling, and friend acceptance
- Added SQL for roles, pending and accepted payments, immutability, and a private proof bucket
- Updated the design preview with recorded, accepted, and pending sample amounts
- Documented that live Supabase is still disconnected and the migration is not applied
- Added a readiness audit and corrected status docs to match the repo, local preview, and live README URL
- Switched development to local-only work until explicit release approval
- Added release-control rules, a release checklist, and removed automatic push and deploy instructions
- Prepared local Supabase client config, viewer roles, setup SQL, and paisa money math
- Added `docs/SUPABASE_SETUP.md` for the remaining manual project steps
- Kept unused proof objects instead of deleting them from the app
- Replaced the wallet app icon with a custom E brand mark, wordmark, and favicon set
- Hid the design preview unless the URL includes `preview`
- Fixed skip links, edit-proof preview, delete confirmation, accept gating, error retry, dialog overflow, screenshot Escape close, and 320px amount fit
- Removed the unused retired wallet mark file
- Recorded local QA results and the still-unapplied remote Supabase setup
- Switched keyword login and role assignment to the owner's Auth emails
