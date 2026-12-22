# Project

## Vision

EMI Tracker is a small personal website for two friends. One friend is paying money back in installments. The other friend should be able to see what was paid, what remains, and when payments happened.

The product should feel like a premium consumer finance app with a personal, playful money-diary personality.

## Users

Only two people use this site.

### Admin

- Set the total payable amount
- Add, edit, and delete payments
- View all payment information

### Viewer

- View total payable amount
- View total paid
- View remaining balance
- View payment progress
- View payment history with dates
- Cannot change anything

## Access

Both users log in with a simple single keyword field. There is no public sign-up.

Internally the app uses Supabase Auth and database permissions.

## Real repayment data

The live arrangement is private. Do not write the real amounts, dates, or remarks into this public repository.

When database work starts, load the real records through a private setup step or the authenticated admin dashboard. Do not create duplicate first payments.

Remaining balance and progress must always be calculated from the total payable amount and payment records.

There is no confirmed monthly installment, interest rate, due date, or fixed schedule. Do not invent those details.

Dates are Gregorian. Use Asia/Kathmandu for date behavior.

## Functional requirements

- Show total payable, total paid, remaining balance, and progress
- Show a repayment overview donut chart and a cumulative repayment journey chart
- Show payment history with dates
- Let the admin manage the total and payments
- Keep viewer access read-only
- Use NPR and Asia/Kathmandu dates
- Handle empty, loading, error, and success states

## Non-functional requirements

- Mobile-first, including 320px width
- Premium fintech visual quality. See `docs/DESIGN.md`
- Fast on mobile data
- Accessible contrast, labels, and keyboard focus
- Accurate money math
- Safe rendering of remarks
- Static hosting on GitHub Pages
- Real financial records stay out of public files

## In scope

- Two-role personal tracker
- Payment history
- Premium UI with playful money personality
- Two financial charts: repayment overview and cumulative journey
- Supabase-backed data and auth

## Out of scope

- Public registration
- Multiple debts or many users
- Bank connections
- Notifications, chat, or native apps
- Commercial accounting features
- Invented interest, due dates, or EMI schedules
- Unrelated analytics, expense, income, or investment charts

## Success criteria

- The viewer can see paid, remaining, progress, charts, and dated history
- The admin can manage payments
- The viewer cannot modify data
- The site works well on a phone
- The UI meets the premium design standard
- The project can be understood from repo docs alone
- Real payment records are not exposed in the public repo
