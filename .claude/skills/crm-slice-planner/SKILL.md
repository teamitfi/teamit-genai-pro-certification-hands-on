---
name: crm-slice-planner
description:
  Plan one CRM vertical slice from BUILD_PLAN.md. Invoke when the user
  prompts to plan a slice. Reads PRODUCT_BRIEF.md, BUILD_PLAN.md, and
  DOMAIN_MODEL.md to produce a TASK.md (ordered implementation steps) and
  a DONE_CRITERIA.md (acceptance checklist) for the requested slice.
  Refuses to span more than one slice per session.
---

Inputs:

- `BUILD_PLAN.md` — slice order and scope boundaries
- `DOMAIN_MODEL.md` — canonical entity shapes, enums, and forbidden fields
- `PRODUCT_BRIEF.md` — product boundary, privacy constraints, non-goals
- the current user request — the slice name, number, or feature description
  the user typed; used to identify the target slice and scope the plan

Workflow:

1. Read `BUILD_PLAN.md` and identify the target slice from the user request.
   If the request names a slice explicitly, use it. If it is ambiguous or
   broad, find the smallest slice boundary that delivers value on its own —
   one endpoint, one entity, one answerable user question from
   `PRODUCT_BRIEF.md`. If multiple candidates tie on size, prefer the
   lowest-numbered unstarted slice (no corresponding `HANDOFF.md`).
2. Read `DOMAIN_MODEL.md` and list every entity and field the slice will
   touch. Note any forbidden-in-API fields that belong to those entities.
3. Read `PRODUCT_BRIEF.md` and note any privacy constraint or non-goal that
   applies to this slice.
4. Break the slice into ordered implementation steps. Each step must be
   independently testable and committed on its own. Typical step order:
   a. Seed file (`seeds/<entity>.json`) — shape confirmed against
      `DOMAIN_MODEL.md`, no forbidden fields exposed.
   b. Route file (`src/routes/<entity>.ts`) — registered in
      `src/server.ts`.
   c. Integration tests (`tests/<entity>.spec.ts`) — using
      `server.inject()`, covering happy path, empty collection, and at
      least one edge case from `DOMAIN_MODEL.md`.
5. Write `TASK.md` at repo root — one numbered task per step, with the
   target file(s) and a one-line description of what done looks like.
6. Write `DONE_CRITERIA.md` at repo root — a checklist an independent
   reviewer can verify without running the code, drawn directly from
   `BUILD_PLAN.md` and `PRODUCT_BRIEF.md`.

Constraints:

- Stay within `DOMAIN_MODEL.md`. If the slice needs a new field, stop and
  route to `crm-domain-modeler` first; do not invent fields inline.
- Never include `Opportunity.value` or `invoiceAmount` in any route,
  fixture, or test output — flag immediately if the slice would require it.
- Empty collections must return `[]`; include an explicit empty-state
  criterion in `DONE_CRITERIA.md`.
- Stage enum values must match `DOMAIN_MODEL.md` exactly (case-sensitive).
- Seeds are read-only at runtime; no write operations in route handlers.

Output:

- `TASK.md` — numbered implementation steps with target files.
- `DONE_CRITERIA.md` — reviewer checklist (tests pass, forbidden fields
  absent, empty-state contract met, enum values correct, no production
  data).

Stop conditions:

- The requested scope spans more than one slice → stop, name the slice
  boundary, and ask the user to pick one.
- A required entity or field is not in `DOMAIN_MODEL.md` → stop and
  invoke `crm-domain-modeler` before continuing.
- The slice would expose a forbidden-in-API field → stop and surface the
  conflict with a reference to `PRODUCT_BRIEF.md`.
- The user has not confirmed which slice to plan and ambiguity exists →
  stop and ask.
