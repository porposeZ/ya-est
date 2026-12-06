# Yaest · Я есть

A Russian-language prototype for requesting help with everyday errands and tracking service orders.

Customers can describe a task, sign in by email and follow an order. The administrative side covers review, pricing, status changes and event history.

[Routes](./src/app) · [Database schema](./prisma/schema.prisma)

## Main flows

- A service landing page and request form with city, task, date and contact fields.
- Email magic-link sign-in, customer profiles and personal order lists.
- An administrative order view with search and status/date filters.
- Order pricing, status changes, event history and notification templates.
- Payment initialization, callback and result routes for T-Bank / Tinkoff.

The order lifecycle is `REVIEW → AWAITING_PAYMENT → IN_PROGRESS → DONE`, with a separate `CANCELED` state.

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS, PostgreSQL and Prisma. Authentication uses Auth.js / NextAuth with Resend email delivery. The project started from Create T3 App.

## Code map

- `src/app/`: pages, server actions and API routes.
- `src/components/`: shared UI and landing-page sections.
- `src/server/`: authentication, database and server utilities.
- `src/emails/`: transactional email templates.
- `prisma/`: database schema and migrations.

## Running locally

Use npm 10.9.3, a compatible Node.js runtime and a separate PostgreSQL development database.

Copy `.env.example` to `.env`. Point both database URLs at a disposable PostgreSQL database and replace `AUTH_SECRET` with a random local secret. The example uses a non-working Resend placeholder for build-only checks; email sign-in needs an isolated test sender/recipient and a configuration review for cookies on plain HTTP localhost. Do not use production credentials or real contact details.

Start the local prototype:

```bash
npm ci
npm run db:migrate
npm run dev
```

`npm ci` generates the Prisma client. The migration command changes the configured database. Run it explicitly against an intended database; `vercel-build` only generates the client and builds the app.

The repository includes `build`, `typecheck`, `lint` and `check` scripts. No automated test script is defined. These commands and the live deployment were not verified during this README update.

## Demo and current limits

A useful walkthrough is a synthetic request moving from the customer order list to administrative review and status history. Use test recipients: order actions can send email.

This is a portfolio prototype, not a claim of a production-ready service. Payment authorization, amount validation and callbacks need review and provider test-mode checks before real transactions. Access controls and personal-data handling also need verification before use with real customers.

The landing page identifies the app as a prototype. It does not claim user counts, completed orders, or verified providers.
