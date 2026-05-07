# Done Criteria: Slice 1 - Accounts & Contacts

## Functional Acceptance

- `GET /accounts` returns HTTP 200 and a JSON array.
- `GET /accounts` is backed by `seeds/accounts.json` and preserves deterministic seeded data.
- Account responses expose only `id`, `name`, `industry`, `renewalDate`, and `contacts`.
- Contact responses expose only `id`, `accountId`, `name`, `role`, and `email`.
- Empty embedded contact collections are represented as `[]`, not `null`.
- `GET /accounts/:id` returns HTTP 200 and the matching account for a seeded id.
- `GET /accounts/:id` returns HTTP 404 for an unknown id.
- `GET /health` still returns `{ "status": "ok" }`.
- No response includes `value`, `invoiceAmount`, raw invoice totals, or line-item financial details.

## Test Acceptance

- `tests/accounts.spec.ts` covers the account collection endpoint.
- `tests/accounts.spec.ts` covers the account detail endpoint.
- Tests assert allowed field names for accounts and contacts.
- Tests assert the empty contacts contract with the seeded no-contact account.
- Tests assert the unknown-account 404 behavior.
- The following commands pass:
  - `npm test`
  - `npm run lint`
  - `npm run typecheck`

## Review Checklist

- Changes are limited to the accounts slice and the named files in `TASK.md`, unless a small helper module is justified.
- Data is synthetic and loaded only from `seeds/`.
- TypeScript remains strictly typed; no `any` is introduced.
- The implementation does not add fields outside `DOMAIN_MODEL.md`.
- The implementation does not start Slice 2 work for opportunities.

## Explicit Non-Goals

- No UI work.
- No database or persistence layer.
- No production config or environment-file access.
- No CRM administration features.
- No outreach scoring, opportunity pipeline, activity timeline, or renewal-risk calculations.
