# Project

## Vision

EMI Tracker is a small personal website for two friends. It is a mutually acknowledged record of repayments. One friend records a payment and attaches proof. The other friend reviews the proof and explicitly accepts the payment.

The product should feel like a premium consumer finance app with a personal, playful money-diary personality.

The site records acknowledgement of receipt. It does not verify bank transactions. Uploading a screenshot does not prove that money moved.

## Users

Only two people use this site.

### Admin

- Log in with a single access keyword
- Remain signed in across browser sessions
- Set the total payable amount until the first payment is accepted
- Add payment records with a screenshot
- Edit or delete pending payments
- Replace proof on pending payments
- View accepted payments, timestamps, and screenshots
- Cannot accept payments
- Cannot change or delete accepted payments or their proof

### Friend (viewer)

- Log in with a single access keyword
- Remain signed in across browser sessions
- View the dashboard, history, screenshots, and acceptance timestamps
- Review pending payments
- Accept pending payments
- Cannot add, edit, or delete payments
- Cannot upload or replace screenshots
- Cannot change the total payable amount
- Cannot undo an accepted payment

## Access

Both users log in with a simple single keyword field. There is no public sign-up and no email field.

Internally the app uses Supabase Auth, persistent browser sessions, and database permissions.

## Real repayment data

The live arrangement is private. Do not write the real amounts, dates, remarks, or screenshots into this public repository.

When database work is connected, load the real records through a private setup step or the authenticated admin dashboard. Do not create duplicate first payments. Do not mark old payments as accepted automatically.

Remaining balances and progress must always be calculated from the total payable amount and payment records.

There is no confirmed monthly installment, interest rate, due date, or fixed schedule. Do not invent those details.

Dates are Gregorian. Use Asia/Kathmandu for date behavior.

## Functional requirements

- Show recorded paid, accepted paid, pending amount, recorded remaining, confirmed remaining, and total payable
- Show a repayment overview donut chart and a cumulative repayment journey chart
- Show payment history with payment dates, proof, and acceptance status
- Let the admin manage pending payments and proof
- Let the friend accept pending payments
- Keep accepted records immutable through the application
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
- Local development and local commits until an explicit release approval
- No automatic push or deploy after individual tasks

## In scope

- Two-role personal tracker
- Payment history and proof review
- Recipient acceptance
- Premium UI with playful money personality
- Two financial charts: repayment overview and cumulative journey
- Supabase-backed data, auth, and private proof storage

## Out of scope

- Public registration
- Multiple debts or many users
- Bank connections or automatic transaction verification
- Rejection workflow
- Notifications, chat, or native apps
- Commercial accounting features
- Invented interest, due dates, or EMI schedules
- Unrelated analytics, expense, income, or investment charts

## Success criteria

- The friend can review proof and accept a pending payment
- The admin can record payments with screenshots
- Accepted payments cannot be changed through the app or Data API
- The site works well on a phone
- The UI meets the premium design standard
- The project can be understood from repo docs alone
- Real payment records are not exposed in the public repo
