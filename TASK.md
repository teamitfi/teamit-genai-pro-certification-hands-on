# Task

## Slice

1. Accounts & Contacts

## User Workflow

Who are our customers?

## Goal

Implement read-only account list and account detail API behavior backed by synthetic seed data. Responses include embedded contacts so an account manager can identify each customer and their known contacts.

## In Scope

- `GET /accounts` returns all seeded accounts.
- `GET /accounts/:id` returns one seeded account by `id`.
- Account responses include `id`, `name`, `industry`, `renewalDate`, and `contacts`.
- Contact objects include `id`, `accountId`, `name`, `role`, and `email`.
- Empty embedded contact lists return `[]`.
- Missing account detail returns `404`.

## Out Of Scope

- Creating, updating, or deleting accounts or contacts.
- Standalone contact routes.
- Opportunities, activities, renewal-risk logic, UI, auth, integrations, billing, or AI features.
- Any production or customer data.

## Domain Model Check

- Entities used: `Account`, `Contact`
- Fields used: `Account.id`, `Account.name`, `Account.industry`, `Account.renewalDate`, `Account.contacts`, `Contact.id`, `Contact.accountId`, `Contact.name`, `Contact.role`, `Contact.email`
- Forbidden fields: `Opportunity.value` must not be exposed; `invoiceAmount` must not be introduced
- Model changes required: no

## Fixture Needs

Existing `seeds/accounts.json` is sufficient. It includes multiple synthetic accounts, embedded contacts, a nullable `renewalDate`, and an account with `contacts: []` for empty-state coverage.

## Implementation Steps

1. Load `seeds/accounts.json` in the accounts route module or a small local data helper.
2. Return the seeded account collection from `GET /accounts`.
3. Add `GET /accounts/:id` and return `404` when no account matches.
4. Keep route handlers small, explicit, and read-only.
5. Update `tests/accounts.spec.ts` to cover list, detail, missing detail, and empty contact behavior.
6. Run `npm test`, `npm run lint`, and `npm run typecheck` before declaring the slice complete.

## Expected Files

- `src/routes/accounts.ts`
- `tests/accounts.spec.ts`
