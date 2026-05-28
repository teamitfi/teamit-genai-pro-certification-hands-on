---
name: crm-slice-planner
description:
  Plan one CRM vertical slice and produce TASK.md and DONE_CRITERIA.md.
  Use at the start of a slice to scope work, gate on domain constraints,
  and generate a test-backed task list. Never spans more than one slice.
---

Inputs:

- `PRODUCT_BRIEF.md` — product boundary, personas, and privacy constraints
- `BUILD_PLAN.md` — ordered slice list and per-slice acceptance criteria
- `DOMAIN_MODEL.md` — authoritative entity/field definitions and forbidden fields
- The user's request

Workflow:

1. Read `PRODUCT_BRIEF.md` first. Internalize the product boundary, the five
   core workflows, the privacy constraints, and the "Acceptance evidence"
   checklist. These are the non-negotiable rules every slice must respect.
2. Read `BUILD_PLAN.md` and match the user's request to a slice. If the slice
   is ambiguous or not named, identify the lowest-numbered slice without a
   committed `HANDOFF.md` and confirm with the user before continuing.
3. Read `DOMAIN_MODEL.md` and list every entity and field the slice will touch.
   Flag any field the slice needs that is not yet declared — stop if the model
   must be updated before any code is written (see Stop conditions).
4. Cross-check the planned fields against the forbidden-in-API list in
   `DOMAIN_MODEL.md` and the privacy constraints in `PRODUCT_BRIEF.md`.
   Any match is a hard stop.
5. Derive the acceptance criteria for this slice from `BUILD_PLAN.md` and the
   "Acceptance evidence" section of `PRODUCT_BRIEF.md`. Do not invent criteria.
6. Write `TASK.md`: a numbered, ordered checklist of concrete steps. Each step
   names the file(s) to create or edit and the action to take. Include an
   explicit step for writing or extending the test spec in `tests/`, and a
   final step to run `npm test && npm run lint && npm run typecheck` and confirm
   all checks pass. Steps must be small enough to complete and verify one at a
   time.
7. Write `DONE_CRITERIA.md`: a checklist that maps one-to-one to the slice's
   acceptance criteria. Every item must be falsifiable — pass/fail, not
   subjective.

Output:

- `TASK.md` at repo root — ordered task list for this slice.
- `DONE_CRITERIA.md` at repo root — acceptance checklist for this slice.

Both files are consumed by `crm-handoff-writer` at slice close; delete them
after the handoff is committed.

TASK.md structure:

```
# Tasks — <Slice Name>

- [ ] 1. <action> in <file>
- [ ] 2. <action> in <file>
- [ ] N. Write or extend tests in tests/<spec-file>.spec.ts
- [ ] N+1. Run npm test && npm run lint && npm run typecheck — all must pass
```

DONE_CRITERIA.md structure:

```
# Done Criteria — <Slice Name>

- [ ] npm test passes with no failures
- [ ] npm run lint and npm run typecheck both pass clean
- [ ] Route response fields match DOMAIN_MODEL.md exactly — no extra fields
- [ ] No forbidden field appears in any API response (Opportunity.value, invoiceAmount)
- [ ] Empty collection endpoints return [] not null
- [ ] <slice-specific criterion from BUILD_PLAN.md>
...
```

Constraints:

- Plan exactly one slice per invocation. Stop and ask if the request spans more.
- Never propose tasks that invent entities or fields not in `DOMAIN_MODEL.md`.
  The domain model is the gate; run `crm-domain-modeler` first if a change is needed.
- Describe what to do and where, not how to implement it.
- Seed data lives under `seeds/` only. Do not plan tasks that write fixture
  data elsewhere.

Stop conditions:

- The target slice cannot be determined → ask the user to name it.
- The slice needs a field not declared in `DOMAIN_MODEL.md` → stop; run
  `crm-domain-modeler` first, then re-invoke this skill.
- The slice would expose a forbidden-in-API field → stop and surface the
  privacy violation before writing any plan.
- The previous slice has no committed `HANDOFF.md` → warn the user and ask
  whether to proceed or write the missing handoff first.
