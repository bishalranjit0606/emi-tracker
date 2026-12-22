# Assets

Record every visual asset used by EMI Tracker.

Do not hotlink remote images or GIFs. Store approved files in `public/assets/`.

Do not use emoji as interface icons.

## Current assets

| File                                                | Type         | Source                          | License                   | Notes                                              |
| --------------------------------------------------- | ------------ | ------------------------------- | ------------------------- | -------------------------------------------------- |
| `public/assets/fonts/manrope-400.woff2`             | Font         | Fontsource / Manrope            | SIL Open Font License 1.1 | Body                                               |
| `public/assets/fonts/manrope-500.woff2`             | Font         | Fontsource / Manrope            | SIL Open Font License 1.1 | Medium                                             |
| `public/assets/fonts/manrope-600.woff2`             | Font         | Fontsource / Manrope            | SIL Open Font License 1.1 | Semibold                                           |
| `public/assets/fonts/manrope-700.woff2`             | Font         | Fontsource / Manrope            | SIL Open Font License 1.1 | Bold amounts                                       |
| `public/assets/fonts/OFL-Manrope.txt`               | License      | Google Fonts / Manrope          | SIL Open Font License 1.1 | Font license text                                  |
| `public/assets/icons/phosphor/*.svg`                | Icons        | Phosphor Icons core, regular    | MIT                       | Local UI icons only, including eye and eye-slash   |
| `public/assets/icons/phosphor/LICENSE.txt`          | License      | Phosphor Icons                  | MIT                       | Icon license text                                  |
| `public/assets/icons/mark.svg`                      | Icon         | Original, made for this project | Project original          | Retired wallet mark. Not used as the logo          |
| `public/assets/brand/logo.svg`                      | Brand        | Original, made for this project | Project original          | Primary horizontal lockup                          |
| `public/assets/brand/brand-mark.svg`                | Brand        | Original, made for this project | Project original          | Standalone E mark                                  |
| `public/assets/brand/logo-monochrome.svg`           | Brand        | Original, made for this project | Project original          | Single-color lockup                                |
| `public/assets/brand/favicon.svg`                   | Brand        | Original, made for this project | Project original          | SVG favicon                                        |
| `public/assets/brand/favicon.ico`                   | Brand        | Original, made for this project | Project original          | Multi-size ICO fallback                            |
| `public/assets/brand/favicon-16x16.png`             | Brand        | Original, made for this project | Project original          | 16px favicon                                       |
| `public/assets/brand/favicon-32x32.png`             | Brand        | Original, made for this project | Project original          | 32px favicon                                       |
| `public/assets/brand/apple-touch-icon.png`          | Brand        | Original, made for this project | Project original          | 180px home-screen icon                             |
| `public/assets/brand/icon-192.png`                  | Brand        | Original, made for this project | Project original          | 192px icon for later manifest use                  |
| `public/assets/brand/icon-512.png`                  | Brand        | Original, made for this project | Project original          | 512px icon for later manifest use                  |
| `public/assets/images/wallet-friend.svg`            | Illustration | Original, made for this project | Project original          | Login personality art                              |
| `public/assets/images/cash-stack.svg`               | Illustration | Original, made for this project | Project original          | Unused after the donut replaced the summary accent |
| `public/assets/images/reaction-progress.svg`        | Illustration | Original, made for this project | Project original          | Progress reaction                                  |
| `public/assets/images/empty-wallet.svg`             | Illustration | Original, made for this project | Project original          | Empty history and empty journey                    |
| `public/assets/vendor/chart.umd.min.js`             | Script       | Chart.js 4.6.3                  | MIT                       | Local chart library                                |
| `public/assets/vendor/LICENSE-chart.js.md`          | License      | Chart.js                        | MIT                       | Chart.js license text                              |
| `public/assets/vendor/supabase.js`                  | Script       | @supabase/supabase-js 2.121.0   | MIT                       | Local Supabase browser client                      |
| `public/assets/vendor/LICENSE-supabase.md`          | License      | Supabase                        | MIT                       | Supabase JS license text                           |
| `public/assets/images/sample-proof.svg`             | Illustration | Original, made for this project | Project original          | Labeled sample proof for the design preview        |
| `public/assets/icons/phosphor/shield-check.svg`     | Icon         | Phosphor Icons core, regular    | MIT                       | Accepted payment state                             |
| `public/assets/icons/phosphor/lock.svg`             | Icon         | Phosphor Icons core, regular    | MIT                       | Locked record                                      |
| `public/assets/icons/phosphor/image.svg`            | Icon         | Phosphor Icons core, regular    | MIT                       | Proof upload                                       |
| `public/assets/icons/phosphor/arrows-clockwise.svg` | Icon         | Phosphor Icons core, regular    | MIT                       | Refresh ledger                                     |

## Planned later

- Licensed reaction GIFs for real payment moments
- Static fallbacks for animated assets
- Celebration art for full repayment

Do not add copyrighted meme files until the source and license are checked.

## Rules

- Prefer SVG, WebP, and small animated files
- Keep money art decorative. Amounts must stay easy to read
- Use Phosphor only for interface icons
- Use `public/assets/brand/` for the logo and favicons. Do not replace them with stock icons
- Respect `prefers-reduced-motion`
- No autoplay audio
- Add a row here whenever an asset is added or replaced
