# Design

This file supersedes the earlier pastel money-diary direction.

## Permanent principle

Every screen must meet premium consumer fintech design standards while retaining a playful, personal, money-themed identity. Use professional SVG icons instead of emojis. Financial clarity comes first; memes, pictures and illustrations provide personality.

## Quality bar

The site must look like a polished consumer finance product, not a beginner page, template dashboard, or generic AI layout.

Study hierarchy, type, spacing, and restraint from products like Wise, Revolut, Monzo, N26, and Apple Wallet. Do not copy their brands, logos, or layouts.

Balance: about 80% premium finance UI, 20% playful money personality. Not a cartoon. Not a cold bank portal.

## Color tokens

- Background: `#F7F8F4`
- Surface: `#FFFFFF`
- Primary brand / action: `#123D2D`
- Payment green: `#237D55`
- Soft mint: `#E2F2E8`
- Champagne gold: `#EACB79`
- Primary text: `#17251F`
- Secondary text: `#5C6A62` (darkened slightly from `#65736B` for contrast)
- Border: `#DFE5DF`
- Error: `#B42318`

Use porcelain, white, forest green, emerald, and gold. Use gold sparingly.

Do not give every card a different pastel fill. Do not use neon, dark-mode pages, purple-blue gradients, glow, crypto styling, heavy glass, or random background circles.

Dark forest green is for buttons, text, and selected parts only.

## Type

- Primary family: Manrope, self-hosted
- No second family unless a later decision adds one
- Tabular numbers for money
- No decorative fonts for amounts
- No giant serif marketing headings

## Brand identity

The EMI Tracker brand identity must use its original custom vector brand mark and designed wordmark. Generic UI icons must never be substituted for the application logo. All favicons, home-screen icons and logo variants must derive from the same visual identity.

- Brand mark: geometric letter E with a muted gold completion cap
- Colors: forest `#123D2D`, gold `#C5A35D`, ink `#17251F`
- Assets live in `public/assets/brand/`
- Header lockup height: 32px. Login lockup height: 44px
- Do not place the logo inside a decorative card or rounded-square app icon
- Phosphor icons remain for interface controls only
- The wallet illustration on login is personality art, not the logo
- Favicon files use relative paths under `./assets/brand/` with a cache-busting query
- Page titles: `EMI Tracker — Sign in`, `EMI Tracker — Repayment overview`, `EMI Tracker — Manage payments`

## Icons

- One library only: Phosphor Icons, regular weight, stored locally
- No emoji as UI icons
- Sizes: 16, 20, 24, and 28 to 32px when needed
- Icon-only controls need accessible names and 44px targets
- Decorative icons are hidden from assistive tech when appropriate
- Do not use Phosphor, Lucide, or any stock icon as the application logo

## Dashboard order

1. Minimal application header
2. Financial summary with the integrated donut chart
3. Remaining balance and total payable
4. Playful money-themed reaction
5. Cumulative repayment journey chart
6. Payment history
7. Admin controls, when shown
8. Minimal footer

Paid amount is the strongest element. Do not turn every number into a huge separate card. Do not show a large linear progress bar next to the donut.

## Charts

Use only two charts: the repayment overview donut and the cumulative journey chart.

Donut:

- Emerald accepted segment, champagne-gold pending segment, and mint-gray remaining segment
- Center shows recorded completion percent and the label `Repaid`
- Recorded paid sits on the left, compact donut on the right
- Cap the ring at 100% if payments exceed the total, and show the overpay amount in text
- Status is also written in text, not only in color

Journey:

- X axis uses actual payment dates
- Y axis uses cumulative NPR paid
- Recorded total is a solid stepped line. Accepted total is a dashed stepped line
- One payment shows as a visible point
- Empty payments show a designed empty state
- Exact date, payment, recorded total, and accepted total stay visible as text, not only on hover
- Do not plot acceptance dates as payment dates

Do not use default Chart.js styling, rainbow colors, 3D, gradients, or decorative chart backgrounds. Do not invent extra dates, future payments, or a fixed schedule.

## Personality

Use illustrations, pictures, memes, or GIFs in dedicated reaction components.

A reaction component needs art, a short caption, responsive sizing, lazy loading where useful, a static fallback, and reduced-motion support.

Humor stays friendly. No shame.

Do not use copyrighted meme files without permission. Do not hotlink remote images.

## Components

Give real design attention to buttons, inputs, summary, progress, history, header, logout, dialogs, admin forms, proof review, screenshot viewing, notices, loading, empty, error, and reactions.

Dialogs must stay inside the viewport and scroll when needed. Screenshot viewer controls stay on one row on phone widths.

Pending payments use a warm treatment and the label `Awaiting acceptance`. Accepted payments use a shield-check icon and the label `Accepted`. Do not put memes inside the acceptance confirmation dialog.

Composite form controls must have a single visual boundary. Never apply competing borders, focus outlines or shadows to both a field wrapper and its nested input. Every form component must be visually verified in default, focused, filled, invalid and disabled states.

The field wrapper owns the border, radius, focus halo, and error treatment. Nested inputs stay borderless and outline-free.

History should feel like a bank transaction list.

Motion: 150 to 250ms, only where it helps.

## Mobile

Phone first. Desktop is an extension.

- Page padding 16 to 20px
- Touch targets about 44px
- Safe areas
- Compact history rows
- Long NPR values must not overflow
- Art must not push paid, remaining, and the donut out of the first view
- Charts must resize without clipping labels or causing horizontal overflow

Check 320, 360, 375, 390, 430, 768, and 1440px.

## Preview data

Design previews and tests use clearly labeled synthetic amounts.

Do not put real repayment records in public files, docs, screenshots, or fixtures.

## Done for design work

A design pass is not done until the rendered UI has been inspected, refined once, and checked on the widths above.
