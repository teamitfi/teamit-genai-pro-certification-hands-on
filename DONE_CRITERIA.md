# DONE CRITERIA — Slice 1: Accounts & Contacts

An independent reviewer can verify this checklist without running the code.
All items must be checked before the slice is considered complete.

---

## Functional correctness

- [ ] `GET /accounts` returns all accounts present in `seeds/accounts.json`
- [ ] Each account object contains `id`, `name`, `industry`, `renewalDate`, and `contacts`
- [ ] `GET /accounts/:id` returns the correct account for a known id
- [ ] `GET /accounts/:id` returns HTTP 404 for an unknown id
- [ ] `GET /accounts/:id/contacts` returns the contacts array for a known account
- [ ] `GET /accounts/:id/contacts` returns HTTP 404 for an unknown account id

## Empty-state contract

- [ ] An account with no contacts (e.g. Cetus Agri) returns `contacts: []` on
  `GET /accounts` and `GET /accounts/:id`
- [ ] `GET /accounts/:id/contacts` for that same account returns `[]`, not `null`

## Privacy & forbidden fields

- [ ] No `Opportunity.value` field appears in any route response, fixture, or test assertion
- [ ] No field named `invoiceAmount` appears anywhere in `src/` or `tests/`
- [ ] Contact data in seeds is synthetic (no real names, emails, or company data)

## Domain model compliance

- [ ] All fields returned by the API are declared in `DOMAIN_MODEL.md`
- [ ] No fields were invented inline without first updating `DOMAIN_MODEL.md`

## Seed integrity

- [ ] `seeds/accounts.json` is not written to at runtime
- [ ] No production data was introduced into `seeds/`

## Test suite

- [ ] `npm run test` exits 0 with no skipped tests
- [ ] `npm run typecheck` exits 0
- [ ] `npm run lint` exits 0

## Scope boundary

- [ ] No Opportunity, Activity, or Renewal routes were added in this slice
- [ ] No write endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) were introduced
