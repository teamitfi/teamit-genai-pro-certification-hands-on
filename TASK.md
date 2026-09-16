# TASK — Slice 1: Accounts & Contacts

## Context

Delivers the "Who are our customers?" workflow from `PRODUCT_BRIEF.md`.
Entities: `Account` (with embedded `Contact[]`). All fields are declared in
`DOMAIN_MODEL.md`. No model changes required. Seed file already exists.

---

## Tasks

### 1. Wire seed data into `GET /accounts`
**File:** `src/routes/accounts.ts`

Load `seeds/accounts.json` once at module level (read-only). Replace the
stub `return []` with the loaded array. Each account must include its
embedded `contacts` array.

Done when: `GET /accounts` returns all 5 seeded accounts with `id`, `name`,
`industry`, `renewalDate`, and `contacts[]`.

---

### 2. Add `GET /accounts/:id`
**File:** `src/routes/accounts.ts`

Return the single matching account (with embedded contacts) for a known id.
Return HTTP 404 `{ error: "Not found" }` for an unknown id.

Done when: known id → 200 + account object; unknown id → 404.

---

### 3. Add `GET /accounts/:id/contacts`
**File:** `src/routes/accounts.ts`

Return the `contacts` array for the given account.
- Known account with contacts → 200 + array of Contact objects.
- Known account with no contacts (Cetus Agri, id `33333333-…`) → 200 + `[]`.
- Unknown account id → 404 `{ error: "Not found" }`.

Done when: all three sub-cases pass.

---

### 4. Extend the test suite
**File:** `tests/accounts.spec.ts`

Add tests for every case introduced in tasks 2–3. Minimum required:

| # | Endpoint | Case | Expected |
|---|---|---|---|
| a | `GET /accounts` | all accounts | 200, length 5, correct shape |
| b | `GET /accounts/:id` | known id | 200, correct account |
| c | `GET /accounts/:id` | unknown id | 404 |
| d | `GET /accounts/:id/contacts` | account with contacts | 200, array |
| e | `GET /accounts/:id/contacts` | account with no contacts | 200, `[]` |
| f | `GET /accounts/:id/contacts` | unknown account id | 404 |

Done when: `npm run test` exits 0 with all cases green.
