# GigConnect backend starter

This is a development scaffold, not a production payment system. It does not initiate live charges or transfers. It includes a PostgreSQL data model, API skeleton, and a raw-body Paystack webhook signature check.

## Product decisions
- Marketplace catalogue and accounting currency: USD.
- Kenya M-PESA collection: charge in KES using a server-generated, expiring FX quote.
- International card collection: USD where the payment provider has enabled USD for the Kenyan business.
- Proposed platform fee: 10% of the job price.
- Payout: only after client approval and dispute checks.

## Critical provider/compliance gate
Paystack documents USD collections for eligible Kenyan businesses and KES M-PESA checkout. Its split-payment feature settles partner shares when the transaction settles; it is not a delayed escrow mechanism. Obtain written approval from the provider for the exact marketplace model, delayed release, refunds, chargebacks, and freelancer transfers. Obtain Kenyan legal advice on custody/handling of customer funds. Do not describe the product as escrow unless the arrangement is legally and contractually approved.

## Setup
1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and set a local database URL.
3. Run `npm install`.
4. Run `npx prisma generate`.
5. Run `npx prisma migrate dev --name init`.
6. Run `npm run dev`.

## Before public launch
- Add real authentication (e.g. managed auth), email/phone verification and role-based access.
- Add request validation, rate limiting, audit logs and abuse controls.
- Implement provider-hosted checkout initialization and server-side transaction verification.
- Use provider-specific M-PESA and USD card flows; do not assume M-PESA accepts USD.
- Add a proper double-entry ledger, immutable financial audit trail, refunds, chargebacks and reconciliation.
- Add idempotent payout queue, payout status polling/webhooks and manual review.
- Add KYC/KYB, sanctions/fraud checks as required by the provider and law.
- Add dispute workflow, evidence upload, admin decisions and payout freeze.
- Store secrets in a secrets manager; rotate keys; never ship secret keys to clients.
- Use HTTPS, backups, monitoring, alerting and security testing.
- Have provider and legal/compliance teams approve the custody and delayed payout model.

## Important implementation note
The webhook skeleton checks the signature and compares the notification amount/currency, but production must also call the provider's transaction verification endpoint before marking a payment paid. Do not enable payouts until this is implemented and independently tested.
