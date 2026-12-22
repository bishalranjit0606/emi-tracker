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

## Icons

- One library only: Phosphor Icons, regular weight, stored locally
- No emoji as UI icons
- Sizes: 16, 20, 24, and 28 to 32px when needed
- Icon-only controls need accessible names and 44px targets
- Decorative icons are hidden from assistive tech when appropriate

## Dashboard order

1. Total paid
2. Remaining balance
3. Progress
4. Total payable
5. Payment history
6. Playful visual content

Keep remaining above progress, and keep history above the reaction art so money stays in the first view.

Paid amount is the strongest element. Do not turn every number into a huge separate card.

## Personality

Use illustrations, pictures, memes, or GIFs in dedicated reaction components.

A reaction component needs art, a short caption, responsive sizing, lazy loading where useful, a static fallback, and reduced-motion support.

Humor stays friendly. No shame.

Do not use copyrighted meme files without permission. Do not hotlink remote images.

## Components

Give real design attention to buttons, inputs, summary, progress, history, header, logout, dialogs, admin forms, notices, loading, empty, error, and reactions.

History should feel like a bank transaction list.

Motion: 150 to 250ms, only where it helps.

## Mobile

Phone first. Desktop is an extension.

- Page padding 16 to 20px
- Touch targets about 44px
- Safe areas
- Compact history rows
- Long NPR values must not overflow
- Art must not push paid, remaining, and progress out of the first view

Check 320, 360, 375, 390, 430, 768, and 1440px.

## Preview data

Design previews and tests use clearly labeled synthetic amounts.

Do not put real repayment records in public files, docs, screenshots, or fixtures.

## Done for design work

A design pass is not done until the rendered UI has been inspected, refined once, and checked on the widths above.
