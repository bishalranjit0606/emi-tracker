# Roadmap

## Phase 1: Repository foundation

- [x] Inspect existing repo and remote
- [x] Add persistent docs
- [x] Add Cursor rules and project skills
- [x] Document design, mobile, and assets
- [x] Add placeholder public page
- [x] Add lint, format, test, and secret checks
- [x] Add CI and Pages workflows
- [x] Run local validation and placeholder browser checks
- [x] Push foundation to `origin/main`
- [x] Verify GitHub CI after the dependency fix
- [ ] Set GitHub Pages source to GitHub Actions only
- [ ] Verify the live Pages URL shows the app, not the README
- [x] Confirm the Deploy workflow succeeds

## Phase 2: UI design and frontend

- [x] Build login, dashboard, history, and admin screens with labeled sample data
- [x] Add mobile layouts for 320px to desktop
- [x] Add original illustrations and a reaction component
- [x] Browser-check representative phone widths
- [x] Add donut and cumulative journey charts in the design preview
- [x] Add pending and accepted preview states, proof review, and friend acceptance in the design preview
- [ ] Connect real empty, loading, and milestone states after live data exists

## Phase 3: Supabase database and authentication

- [x] Write tables, grants, RLS, acceptance RPC, immutability triggers, and storage policies
- [x] Map keyword login to Auth in the local client
- [ ] Apply the migration to the live project
- [ ] Set up the two Auth users without public registration
- [ ] Keep unauthorized writes blocked in the database
- [ ] Create the private `payment-proofs` bucket on the live project

## Phase 4: Integration

- [x] Add client modules for session restore, payments, proof upload, and acceptance
- [x] Put the publishable key and two Auth emails in client config
- [x] Connect the local UI modules to Supabase
- [ ] Show real NPR amounts and Kathmandu dates from live records
- [ ] Recalculate both charts after authenticated payment changes
- [ ] Handle loading, empty, error, and success states on live data

## Phase 5: Testing and accessibility

- [x] Expand automated tests for money, proof checks, and preview acceptance rules
- [x] Record a readiness audit of repo, preview, live URL, and disconnected Supabase
- [ ] Run live authorization and concurrency tests against a test project
- [x] Check local labels, skip links, dialog Escape close, and reduced-motion CSS
- [ ] Recheck contrast and live keyboard flows after real data exists
- [ ] Recheck mobile layouts in the browser after live data exists

## Phase 6: Production deployment

- [ ] Wait for explicit release approval
- [ ] Confirm Pages source is GitHub Actions
- [ ] Deploy from `main` after CI, only after explicit release approval
- [ ] Verify the live URL shows the app

## Phase 7: Final verification

- [ ] Confirm admin and friend flows on live data
- [ ] Confirm no secrets in the repo
- [ ] Update docs to the finished state
