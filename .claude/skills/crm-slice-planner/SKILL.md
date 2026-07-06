---
name: crm-slice-planner
description:
  Scope the next unit of CRM work to exactly one vertical slice from
  BUILD_PLAN.md. Use before starting any implementation work, or when a
  request is ambiguous about which slice it belongs to. Output TASK.md
  (goal, scope, explicit out-of-scope) and DONE_CRITERIA.md (a checklist
  derived from PRODUCT_BRIEF.md's acceptance evidence, scoped to the slice).
---

Inputs:

- `BUILD_PLAN.md` (slice order and dependencies)
- `PRODUCT_BRIEF.md` (non-goals, privacy constraints, acceptance evidence)
- `DOMAIN_MODEL.md` (entities and fields the slice may touch)
- the user's request, plus current repo state (existing routes, tests, HANDOFF.md if present)

Workflow:

1. Read `BUILD_PLAN.md` and identify which single slice the request maps to.
2. Check the prior slice's status (tests passing, HANDOFF.md present). If the prior slice's boundary work isn't done, that's a stop condition — slices are ordered for a reason.
3. Check `DOMAIN_MODEL.md` for every field or entity the slice needs. If something is missing, that's a stop condition — route to `crm-domain-modeler` first.
4. Check `PRODUCT_BRIEF.md` non-goals for the slice's proposed scope. If anything crosses a hard boundary, that's a stop condition.
5. Write `TASK.md`: the one product question this slice answers (from `PRODUCT_BRIEF.md`'s Core Workflows), the files expected to change, and an explicit out-of-scope list naming the other slices and non-goals this session will not touch.
6. Write `DONE_CRITERIA.md`: a checklist scoped to this slice, derived from `PRODUCT_BRIEF.md`'s Acceptance Evidence section (working path demo, seed data visible, no console/log errors, AI outputs traceable if applicable, privacy constraints verified, tests pass with at least one happy-path test, HANDOFF.md updated).

Constraints:

- Plan exactly one slice per invocation. Never bundle two slices into one `TASK.md`, even if the user asks for both — stop and ask them to run the planner twice.
- Never expand scope beyond the slice's description in `BUILD_PLAN.md`.
- Never plan around a missing domain field — route to `crm-domain-modeler` and wait for that model change to land first.
- Treat `PRODUCT_BRIEF.md` non-goals as non-negotiable; do not propose a "small" exception.

Output:

- `TASK.md` at repo root.
- `DONE_CRITERIA.md` at repo root.

Stop conditions:

- The request spans more than one slice → stop and ask the user to split it, one planner run per slice.
- The prior slice in `BUILD_PLAN.md` order isn't done (failing tests, no HANDOFF.md) → stop and name which slice needs finishing first.
- The slice needs a field or entity `DOMAIN_MODEL.md` doesn't declare → stop and route to `crm-domain-modeler`.
- The request conflicts with a `PRODUCT_BRIEF.md` non-goal → stop and surface the specific conflicting line.
