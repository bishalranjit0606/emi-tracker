# Project

## Vision

EMI Tracker is a small personal website for two friends. One friend is paying money back in installments. The other friend should be able to see what was paid, what remains, and when payments happened.

The tone is friendly and a bit funny. It is not a bank app.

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

## Functional requirements

- Show total payable, total paid, remaining balance, and progress
- Show payment history with dates
- Let the admin manage the total and payments
- Keep viewer access read-only
- Use NPR and Asia/Kathmandu dates
- Handle empty, loading, error, and success states

## Non-functional requirements

- Mobile-first, including 320px width
- Fast on mobile data
- Accessible contrast, labels, and keyboard focus
- Accurate money math
- Safe rendering of remarks
- Static hosting on GitHub Pages

## In scope

- Two-role personal tracker
- Payment history
- Playful money-themed UI
- Supabase-backed data and auth

## Out of scope

- Public registration
- Multiple debts or many users
- Bank connections
- Notifications, chat, or native apps
- Commercial accounting features

## Success criteria

- The viewer can see paid, remaining, progress, and dated history
- The admin can manage payments
- The viewer cannot modify data
- The site works well on a phone
- The project can be understood from repo docs alone
