# Done Criteria: Accounts & Contacts Slice

## Acceptance Checks

The slice is done when:

- `GET /accounts` returns HTTP 200 with an array of seeded accounts.
- Each listed account exposes only allowed `Account` fields: `id`, `name`, `industry`, `renewalDate`, and `contacts`.
- Each embedded contact exposes only allowed `Contact` fields: `id`, `accountId`, `name`, `role`, and `email`.
- `GET /accounts/:id` returns HTTP 200 with the matching seeded account and its contacts.
- An account with no contacts returns `contacts: []`, not `null`.
- A missing account id returns HTTP 404.
- API responses do not contain `Opportunity.value`, `invoiceAmount`, or any non-domain CRM field.
- Runtime data is read only from `seeds/accounts.json`.

## Tests To Add Or Update

In `tests/accounts.spec.ts`:

- Assert `GET /accounts` matches seeded account ids and returns an array.
- Assert every returned account and contact uses only allowed keys.
- Assert `GET /accounts/:id` returns the selected seed record, including contacts.
- Assert the seeded empty-contact account returns `contacts: []`.
- Assert an unknown account id returns 404.
- Assert serialized API responses do not include `invoiceAmount` or a `value` key.
- Assert contact emails in responses use synthetic fixture domains such as `.example`.

## Commands To Run

Before declaring the slice complete, run:

```sh
npm test
npm run lint
npm run typecheck
```

## Review Evidence

Capture or summarize:

- Example `GET /accounts` response shape showing only allowed account and contact fields.
- Example `GET /accounts/:id` response for an account with contacts.
- Example `GET /accounts/:id` response for the account with `contacts: []`.
- Confirmation that no response, test fixture, or doc introduces `invoiceAmount`.
- Confirmation that no response exposes an `Opportunity.value` field.
- Confirmation that all account and contact data remains synthetic and seed-backed.

## Implementation Notes

- Keep the implementation inside the existing Fastify route module unless a small helper becomes necessary.
- Prefer existing project patterns over new abstractions.
- Do not update `DOMAIN_MODEL.md` for this slice unless implementation uncovers a true missing field; if that happens, stop and run the domain-modeling workflow first.
