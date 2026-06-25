---
name: crm-slice-planner
description:
  Plan one CRM vertical slice from PRODUCT_BRIEF.md, BUILD_PLAN.md, and
  DOMAIN_MODEL.md. Use when starting accounts, contacts, pipeline, activity,
  renewal-risk, or handoff-polish work. Output TASK.md and DONE_CRITERIA.md
  with scope, tests, evidence, non-goals, and stop conditions.
---

# CRM Slice Planner

Use this skill before implementing a CRM build slice. Plan exactly one vertical
slice, keep it inside the product boundary, and produce the two planning files
that the implementer should follow.

Inputs:

- `PRODUCT_BRIEF.md`
- `BUILD_PLAN.md`
- `DOMAIN_MODEL.md`
- `ARCHITECTURE.md` and `WORKFLOW.md` when populated
- the current user request

Planning questions:

1. Which core CRM question does this request support?
2. Which single build-plan slice is the smallest valuable scope?
3. What user-visible behavior will prove the slice works?
4. Which entities, fields, and enums from `DOMAIN_MODEL.md` are allowed?
5. Which files are likely to change?
6. Which tests and review evidence should be produced?
7. What is explicitly out of scope for this slice?

Workflow:

1. Read `PRODUCT_BRIEF.md` and restate the relevant product boundary in one
   short paragraph.
2. Read `BUILD_PLAN.md` and choose the earliest matching slice; do not skip
   ahead to later slices.
3. Read `DOMAIN_MODEL.md` and list only the entities, fields, enums, and
   forbidden fields relevant to the slice.
4. Identify the smallest implementable task that answers one core CRM question.
5. List the files likely to change, grouped as source, tests, seeds, and docs.
6. Define focused tests, expected API or UI evidence, and privacy evidence.
7. Write `TASK.md` with the implementation scope, likely files, non-goals, and
   stop conditions.
8. Write `DONE_CRITERIA.md` with acceptance checks, commands to run, and review
   evidence required before declaring the slice done.

Constraints:

- Stay within `PRODUCT_BRIEF.md` and `BUILD_PLAN.md`.
- Never invent fields, enum values, endpoints, or UI fields outside
  `DOMAIN_MODEL.md`.
- Use `seeds/` as the only runtime data source.
- Keep collection endpoints on the empty-state contract: return `[]`, not
  `null`.
- Do not expose forbidden fields in API responses, UI, tests, fixtures, docs, or
  examples.
- Do not introduce `invoiceAmount`.
- Keep the plan to one slice; defer stretch work and adjacent workflows.

Output:

- `TASK.md`
- `DONE_CRITERIA.md`

Stop conditions:

- The request spans more than one build-plan slice; stop and ask the user to
  split it.
- The request conflicts with `PRODUCT_BRIEF.md` or the privacy constraints; stop
  and surface the conflict.
- The request needs a field or enum absent from `DOMAIN_MODEL.md`; stop and use
  `crm-domain-modeler` before planning implementation.
- The expected files include production config, `.env`, `.env.*`, `secrets/`,
  generated artifacts, or installed dependencies; stop and ask.
