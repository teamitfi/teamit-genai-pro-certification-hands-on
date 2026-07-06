# DONE CRITERIA — Slice 1: Accounts & Contacts

Scoped from `PRODUCT_BRIEF.md`'s Acceptance Evidence section, applied to this
API-only slice.

- [ ] **Working path demo** — `GET /accounts` (via `server.inject` or `curl`)
  returns all seeded accounts with embedded `contacts`; `GET /accounts/:id`
  returns the matching account and 404s for an unknown id.
- [ ] **Seed data visible** — response body length equals `seeds/accounts.json`
  length; response ids exactly match seed ids. Cetus Agri Co-op's empty
  `contacts` renders as `[]`, never `null`.
- [ ] **No console/log errors** — server starts cleanly; test run and manual
  `inject()` calls produce no Fastify error logs.
- [ ] **AI outputs traceable** — N/A, no AI-generated content in this slice.
- [ ] **Privacy constraints verified** — no `Opportunity.value` or
  `invoiceAmount` introduced anywhere in `src/`. **Known gap, not a blocker:**
  contact `email` is returned unmasked; `PRODUCT_BRIEF.md`'s masking-by-default
  requires a reveal-on-action + audit log this API-only slice doesn't build.
  Carry this forward explicitly in `HANDOFF.md` as an open risk.
- [ ] **Tests pass** — `tests/accounts.spec.ts` passes for `GET /accounts`, plus
  a new happy-path test for `GET /accounts/:id` (found-by-id case) and a 404
  case for an unknown id.
- [ ] **HANDOFF.md updated** — written after this task, per `BUILD_PLAN.md`
  Slice 1, naming the masking gap and recommending Slice 2 (Opportunity
  Pipeline) as next.
