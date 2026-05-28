# Done Criteria — Accounts & Contacts

- [ ] `npm test` passes with no failures
- [ ] `npm run lint` and `npm run typecheck` both pass clean
- [ ] `GET /accounts` returns all 5 seeded accounts (not `[]`)
- [ ] `GET /accounts/:id` returns 200 with the correct account for a known id
- [ ] `GET /accounts/:id` returns 404 for an unknown id
- [ ] Every account in the list response includes `id`, `name`, `industry`, `renewalDate`, and `contacts`
- [ ] Every contact nested in an account response includes `id`, `accountId`, `name`, `role`, and `email`
- [ ] `renewalDate` is either an ISO 8601 date string or `null` — never absent
- [ ] An account with no contacts returns `contacts: []`, not `null`
- [ ] Route response fields match `DOMAIN_MODEL.md` exactly — no extra fields, no forbidden fields
- [ ] `Opportunity.value` does not appear in any response
- [ ] `invoiceAmount` does not appear in any response
