---
name: crm-slice-planner
description:
  Plan the next CRM vertical slice from BUILD_PLAN.md. Use before implementing
  a slice to produce TASK.md and DONE_CRITERIA.md that keep the work scoped to
  one account-manager workflow, aligned with PRODUCT_BRIEF.md, DOMAIN_MODEL.md,
  and the lab privacy rules.
---

Inputs:

- `PRODUCT_BRIEF.md`
- `DOMAIN_MODEL.md`
- `BUILD_PLAN.md`
- The user's requested slice or goal

Workflow:

1. Read `BUILD_PLAN.md`, `PRODUCT_BRIEF.md`, `DOMAIN_MODEL.md`, relevant files under `src/`, and relevant files under `tests/`; identify the next valid slice in order, map it to exactly one account-manager question, and list the relevant entities, fields, enums, and forbidden fields.
2. Check whether the requested work fits one slice. If it spans multiple slices, stop and ask the user to split it.
3. Check whether the slice requires a new field, enum value, or entity. If yes, stop and route that change to `crm-domain-modeler` first.
4. Check whether the slice requires seed data. If yes, note that `crm-test-fixtures` should be used before or during implementation.
5. Identify the required test evidence before planning implementation: existing tests to update, new tests to add, and commands that must pass.
6. Identify the required review evidence before planning implementation: privacy checks, forbidden-field checks, non-goal checks, and demo proof.
7. State the relevant `PRODUCT_BRIEF.md` non-goals for the slice and confirm the plan does not introduce excluded scope.
8. Write `TASK.md` with the slice goal, allowed scope, affected files, implementation steps, test evidence steps, review evidence steps, relevant non-goals, and explicit out-of-scope items.
9. Write `DONE_CRITERIA.md` with observable acceptance checks, required tests, review evidence, privacy checks, non-goal compliance, and demo evidence.

Constraints:

- Plan one slice only.
- Do not skip ahead in `BUILD_PLAN.md`.
- Do not invent fields outside `DOMAIN_MODEL.md`.
- Do not introduce real integrations, auth, billing, vague AI features, production data, or frontend code unless the selected slice explicitly requires UI.
- `Opportunity.value` must not appear in API responses or UI.
- `invoiceAmount` must not be introduced anywhere in `src/`.
- Collection empty states must be planned as `[]`, never `null`.
- Keep plans small enough for one implementation session.

`TASK.md` format:

```markdown
# Task

## Slice

<slice number and name from BUILD_PLAN.md>

## User Workflow

<one account-manager question from PRODUCT_BRIEF.md>

## Goal

<one or two sentences describing the behavior to implement>

## In Scope

- <specific item>
- <specific item>

## Out Of Scope

- <specific excluded item>
- <specific excluded item>

## Domain Model Check

- Entities used: `<Entity>`
- Fields used: `<field>`
- Forbidden fields: `<field>` must not be exposed
- Model changes required: yes/no

## Fixture Needs

<state whether seeds are sufficient or what synthetic fixture change is needed>

## Implementation Steps

1. <step>
2. <step>
3. <step>

## Expected Files

- `<path>`
- `<path>`
```

`DONE_CRITERIA.md` format:

```markdown
# Done Criteria

## Behavior

- <observable behavior>
- <empty-state behavior if applicable>

## API Contract

- <endpoint and response shape expectation>
- <forbidden fields are not returned>

## Tests

- `npm test` passes
- Add or update tests for <specific behavior>

## Checks

- `npm run lint` passes
- `npm run typecheck` passes

## Privacy And Data

- Synthetic seed data only
- No production data
- No `invoiceAmount`
- No forbidden fields in API responses or UI

## Demo Evidence

- <curl command, test name, or workflow proof>
```

Output:

- `TASK.md` at repo root.
- `DONE_CRITERIA.md` at repo root.

Stop conditions:

- The requested work skips a slice in `BUILD_PLAN.md`.
- The requested work spans more than one slice.
- The requested work conflicts with `PRODUCT_BRIEF.md` non-goals or privacy constraints.
- The requested work requires a domain-model change that has not been made.
- The requested work needs unclear data, unclear endpoint behavior, or unclear acceptance evidence.
