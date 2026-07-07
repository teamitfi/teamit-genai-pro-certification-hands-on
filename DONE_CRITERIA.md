# DONE CRITERIA: Accounts & Contacts (Slice 1)

Scoped from `PRODUCT_BRIEF.md`'s Acceptance Evidence section, applied to this slice only.

- [x] `GET /accounts` returns all 5 seeded accounts (200), each with `id`, `name`,
      `industry`, `renewalDate`, and an embedded `contacts` array — demonstrating "who are
      our customers?" end to end.
- [x] `GET /accounts/:id` returns a single account's full detail, including its embedded
      contacts, for at least one multi-contact account and the zero-contact account
      (Cetus Agri Co-op) — the zero-contact case returns `contacts: []`, never `null`
      (Empty-state contract, `DOMAIN_MODEL.md`).
- [x] `GET /accounts/:id` with an unknown id returns a 404, not a crash and not `null`.
- [x] No forbidden fields leak into any response — `Opportunity.value` and
      `invoiceAmount` don't exist anywhere in this slice's code or responses (N/A fields
      for this slice, but verify nothing was copy-pasted in from later-slice scaffolding).
- [x] No fields appear in responses that aren't declared in `DOMAIN_MODEL.md`'s `Account`
      or `Contact` tables.
- [x] All data comes from `seeds/accounts.json` — no hardcoded/inline demo data, no
      production data.
- [x] `npm test` passes, including at least:
  - the existing happy-path list test (`tests/accounts.spec.ts` → "returns the seeded
    accounts"), currently failing and fixed by this slice.
  - a new happy-path detail test (found by id).
  - a new not-found test (unknown id → 404).
- [x] `npm run typecheck` and `npm run lint` pass clean.
- [x] Manual smoke check: `npm run dev`, then hit `GET /accounts` and
      `GET /accounts/<a-seeded-id>` and confirm the JSON shape by eye — no console/log
      errors on either request.
- [x] `HANDOFF.md` updated (or created) noting this slice's completion, per `BUILD_PLAN.md`
      Slice 5 expectations being fed by each prior slice's handoff notes.
