# TASK — Slice 1: Accounts & Contacts

## Product question this slice answers

**"Who are our customers?"** (`PRODUCT_BRIEF.md` Core Workflow #1) — an account
manager can list accounts and drill into one to see its contacts.

## Scope

- `GET /accounts` — return all seeded accounts, each with its embedded `contacts`
  array. This is the only route required to make `tests/accounts.spec.ts` pass.
- `GET /accounts/:id` — return a single account by id, 404 if not found.
  `BUILD_PLAN.md` names this slice "List **and detail** for Account and Contact,"
  so the detail route is in scope, not a bonus.
- `Contact` has no standalone route. Per `DOMAIN_MODEL.md`, `Contact` is embedded
  in `Account.contacts` with no top-level collection — "detail for Contact" is
  satisfied by contacts appearing on the account they belong to.
- Data source: `seeds/accounts.json` only (already shaped as `Account` +
  embedded `Contact[]`, matching `DOMAIN_MODEL.md`).

## Files expected to change

- `src/routes/accounts.ts` — implement `GET /accounts` and `GET /accounts/:id`.
- `tests/accounts.spec.ts` — existing happy-path test for `GET /accounts` must
  keep passing; add one happy-path test for `GET /accounts/:id`.
- No changes to `src/server.ts`, `seeds/accounts.json`, or `DOMAIN_MODEL.md`.

## Out of scope (do not touch this session)

- **Filtering by segment, region, or owner** — named in Core Workflow #1, but
  `Account` has no `segment`/`region`/`owner` field in `DOMAIN_MODEL.md`.
  Building a filter now means inventing a field outside the model. Route to
  `crm-domain-modeler` first if a future slice needs it.
- **Search** — not required to hit "the minimum" `BUILD_PLAN.md` describes for
  this slice, and there's no field or index to search against yet.
- **A standalone `GET /contacts` collection route** — not implied by the domain
  model (`Contact` has no independent listing today) and not needed to answer
  "who are our customers?" Adding one would be scope beyond this slice.
- **Pagination** — 5 seed accounts, no product requirement calling for it. Skip.
- **Any write path** (`POST`/`PUT`/`PATCH`/`DELETE`) — `BUILD_PLAN.md` says
  "list and detail," read-only.
- **Contact personal-data masking** — `PRODUCT_BRIEF.md` requires masking
  email/phone by default with a reveal-on-action + audit log. That's a UI +
  audit-log mechanism this API-only slice doesn't have. Do not half-implement
  masking in the API response; carry it forward as an explicit open risk in
  `HANDOFF.md` instead.
- **Opportunity, Activity, Renewal-Risk work** — Slices 2–4 per `BUILD_PLAN.md`.
  Do not add `Opportunity` or `Activity` routes or fields now.
- **Any UI** — API-only per `CLAUDE.md`.
- **`Opportunity.value` / `invoiceAmount`** — not present on `Account`/`Contact`
  and must never be introduced anywhere, regardless of slice.
- **`HANDOFF.md`** — written after this slice is committed, not part of this task.
