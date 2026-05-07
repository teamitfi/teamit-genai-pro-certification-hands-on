# Done Criteria

## Behavior

- `GET /accounts` returns all synthetic seeded accounts.
- `GET /accounts/:id` returns the requested synthetic seeded account.
- Unknown account IDs return `404`.
- Accounts with no contacts return `contacts: []`, not `null`.

## API Contract

- Account responses include only `id`, `name`, `industry`, `renewalDate`, and `contacts`.
- Contact responses include only `id`, `accountId`, `name`, `role`, and `email`.
- Collection empty states return `[]`.
- No forbidden fields are returned.
- No `invoiceAmount` is introduced.

## Tests

- `npm test` passes.
- Add or update tests for seeded account list behavior.
- Add tests for account detail success.
- Add tests for account detail `404`.
- Add tests proving empty contact lists remain `[]`.

## Checks

- `npm run lint` passes.
- `npm run typecheck` passes.

## Privacy And Data

- Synthetic seed data only.
- No production data.
- No `invoiceAmount`.
- No `Opportunity.value`.
- No UI or frontend code.

## Demo Evidence

- `GET /accounts` shows the seeded customer list with embedded contacts.
- `GET /accounts/33333333-3333-4333-8333-333333333333` shows `contacts: []`.
- `GET /accounts/not-found` returns `404`.
