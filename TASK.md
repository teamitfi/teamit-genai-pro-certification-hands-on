# Task: Slice 1 - Accounts & Contacts

## Goal

Implement the smallest API slice that lets an account manager answer "who are our customers?" from synthetic demo data.

The current `/accounts` route is a placeholder. Replace it with deterministic, strictly typed responses backed only by `seeds/accounts.json`.

## Scope

- Read account data from `seeds/accounts.json`; do not add a database, external service, or production data source.
- Implement `GET /accounts` as a collection endpoint that returns an array of accounts.
- Implement `GET /accounts/:id` as a detail endpoint that returns one account by id.
- Include embedded contacts on both list and detail responses, matching `DOMAIN_MODEL.md`.
- Return `[]` for empty collections. For the seeded account with no contacts, `contacts` must be `[]`, not `null`.
- Return a deterministic 404 response when `GET /accounts/:id` does not match an account.
- Keep `/health` behavior unchanged.

## Domain Fields

Only expose these fields:

- `Account`: `id`, `name`, `industry`, `renewalDate`, `contacts`
- `Contact`: `id`, `accountId`, `name`, `role`, `email`

Do not introduce account owner, contract status, lifecycle stage, health score, last contact date, or any other product-brief fields until `DOMAIN_MODEL.md` is updated in a separate domain-model slice.

## Likely Files

- `src/routes/accounts.ts`
- `tests/accounts.spec.ts`

Add a small helper module only if strict typing or testability becomes awkward inside the route file.

## Tests

- Extend `tests/accounts.spec.ts` to verify `GET /accounts` returns the seeded accounts.
- Verify each account response contains only allowed account fields.
- Verify embedded contacts contain only allowed contact fields.
- Verify the account with no contacts returns `contacts: []`.
- Add `GET /accounts/:id` coverage for a seeded id.
- Add `GET /accounts/:id` coverage for an unknown id returning 404.
- Verify forbidden fields are absent, especially `value` and `invoiceAmount`.

## Review Evidence

Before calling the slice done, run:

- `npm test`
- `npm run lint`
- `npm run typecheck`

Record any failing command and the reason before handing off.

## Non-Goals

- No UI.
- No write endpoints.
- No authentication or authorization.
- No opportunity, activity, outreach-prioritization, or renewal-risk endpoints.
- No new fields outside `DOMAIN_MODEL.md`.
- No exposure of `Opportunity.value`, raw invoice data, `invoiceAmount`, or line-item financial details.
