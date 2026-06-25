# Task: Accounts & Contacts Slice

## Product Boundary

Build the first CRM slice for account managers: a read-only view of seeded accounts and their embedded contacts. The slice must answer "who are our customers?" using only synthetic data from `seeds/` and only fields defined in `DOMAIN_MODEL.md`. It must not introduce pipeline, activity, renewal-risk scoring, writes, integrations, authentication, opportunity values, invoice amounts, or production customer data.

## Build-Plan Slice

Slice 1: Accounts & Contacts.

Smallest valuable scope:

- Keep `GET /accounts` as the account collection endpoint backed by `seeds/accounts.json`.
- Add account detail behavior so an account manager can open one seeded account and see that account's contacts.
- Preserve the empty-state contract: accounts with no contacts return `contacts: []`, not `null`.

## Core CRM Question

Who are our customers?

User-visible proof:

- A client can list all seeded accounts.
- A client can request one account by id and see that account's synthetic contacts.
- The response includes no forbidden fields or non-domain fields.

## Allowed Domain Fields

`Account` fields allowed in this slice:

- `id`
- `name`
- `industry`
- `renewalDate`
- `contacts`

`Contact` fields allowed in this slice:

- `id`
- `accountId`
- `name`
- `role`
- `email`

Relevant domain constraints:

- Contact emails must be synthetic work emails.
- Collection endpoints must return `[]` for empty collections.
- `Opportunity.value` must not appear in API responses or UI.
- `invoiceAmount` must not be introduced anywhere.

No new fields, entities, or enum values are needed for this slice.

## Likely Files

Source:

- `src/routes/accounts.ts` - add account detail route and keep seed-backed account loading.
- `src/server.ts` - likely unchanged unless route registration needs adjustment.

Tests:

- `tests/accounts.spec.ts` - extend coverage for list, account detail, missing account, empty contacts, and forbidden-field regression checks.

Seeds:

- `seeds/accounts.json` - likely unchanged because it already includes multiple accounts, embedded contacts, and one account with `contacts: []`.

Docs:

- `TASK.md`
- `DONE_CRITERIA.md`

## Non-Goals

- No frontend UI.
- No create, update, or delete endpoints.
- No contact-only endpoint unless a later slice explicitly asks for it.
- No opportunity pipeline, opportunity values, activity timeline, renewal-risk dashboard, scoring, summaries, recommendations, or AI features.
- No new domain fields, enum values, data sources, integrations, auth, tenant logic, or production configuration.
- No use of `.env`, `.env.*`, `secrets/`, generated artifacts, installed dependencies, or production customer data.

## Stop Conditions

Stop before implementation if:

- The implementation needs a field or enum not already defined in `DOMAIN_MODEL.md`.
- Any fixture or example would require real customer, contact, invoice, opportunity, or activity data.
- The work expands into opportunity, activity, renewal-risk, write operations, frontend UI, integrations, auth, or production config.
- A proposed response would expose `Opportunity.value`, `invoiceAmount`, or any field not allowed by the domain model.
