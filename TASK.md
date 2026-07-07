# TASK: Accounts & Contacts (Slice 1)

## Product question this slice answers

"Who are our customers?" (`PRODUCT_BRIEF.md` Core Workflows, #1) — an account manager
needs to see the list of accounts and drill into one account to see its contacts.

## Current state (read before starting)

Scaffolding from Lab S1.3 already exists but is incomplete:

- `src/routes/accounts.ts` — `GET /accounts` is a stub, hardcoded to return `[]`.
- `tests/accounts.spec.ts` — asserts the seeded accounts are returned; **currently failing**
  (`npm test` → `expected [] to have a length of 5 but got +0`).
- `seeds/accounts.json` — 5 accounts, each with embedded `contacts[]` (0–2 contacts each,
  including one account with an empty `contacts: []` — useful as an empty-state fixture).
- `src/server.ts` — registers `accountsRoutes`, has a `/health` route. No detail route
  registered yet.

## Scope for this session

1. `GET /accounts` — wire the stub up to actually load and return `seeds/accounts.json`
   (fix the currently-failing test).
2. `GET /accounts/:id` — new detail route. Returns the single account with its embedded
   `contacts[]`. 404 (not a crash, not `null`) when the id doesn't match a seed.
3. Contact "detail" is satisfied via the embedded `contacts[]` on the account detail
   response — `DOMAIN_MODEL.md` models `Contact` as embedded on `Account`, not as its own
   top-level collection. No standalone `GET /contacts` or `GET /contacts/:id` route in this
   slice.

## Files expected to change

- `src/routes/accounts.ts` — implement list, add detail handler.
- `tests/accounts.spec.ts` — extend for the detail route (found + not-found cases) and the
  empty-contacts account.
- Possibly `src/server.ts` if route registration needs adjusting (unlikely — plugin already
  registered).

No changes expected to `seeds/accounts.json` (existing fixture already covers a
multi-contact, single-contact, and zero-contact account) or `DOMAIN_MODEL.md` (no new
fields needed — `Account` and `Contact` are both already fully specified).

## Explicit out-of-scope

- **Opportunity Pipeline** (Slice 2) — no `Opportunity` routes, fields, or stage logic.
- **Activity Timeline** (Slice 3) — no `Activity` routes or chronological logic.
- **Renewal-Risk Dashboard** (Slice 4) — `Account.renewalDate` exists in the seed data and
  may pass through untouched in responses, but no risk computation, no 90/30-day windowing
  logic belongs in this slice.
- **Handoff polish** (Slice 5) — no `HANDOFF.md` rewrite beyond what this slice's own
  work needs; no end-to-end reviewer pass across the whole repo.
- Any write endpoints (POST/PUT/PATCH/DELETE) for accounts or contacts — this slice is
  read-only, per the "list and detail" scope in `BUILD_PLAN.md`.
- A standalone `Contact` collection/detail route — not modeled as a top-level resource.
- Any UI — API-only per `CLAUDE.md`'s UI conventions section.
- `Opportunity.value` / anything named `invoiceAmount` — forbidden in API per
  `DOMAIN_MODEL.md`, and irrelevant to this slice's entities anyway.
