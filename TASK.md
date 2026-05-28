# Tasks — Accounts & Contacts

- [ ] 1. Implement `GET /accounts` in `src/routes/accounts.ts` — load `seeds/accounts.json` and return the full array (replace the `[]` stub)
- [ ] 2. Implement `GET /accounts/:id` in `src/routes/accounts.ts` — return the matching account or reply with 404
- [ ] 3. Extend `tests/accounts.spec.ts` — add `renewalDate` assertion to the existing list test; it may be null (Cetus Agri) or an ISO 8601 date string
- [ ] 4. Extend `tests/accounts.spec.ts` — add `GET /accounts/:id` tests: 200 with all domain fields (`id`, `name`, `industry`, `renewalDate`, `contacts`), and 404 for an unknown id
- [ ] 5. Extend `tests/accounts.spec.ts` — assert that an account with no contacts (Cetus Agri, id `33333333-3333-4333-8333-333333333333`) returns `contacts: []`, not `null`
- [ ] 6. Run `npm test && npm run lint && npm run typecheck` — all must pass
