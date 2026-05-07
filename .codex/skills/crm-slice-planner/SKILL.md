---
name: crm-slice-planner
description:
  Plan one CRM vertical slice from PRODUCT_BRIEF.md and BUILD_PLAN.md.
  Use when starting accounts, contacts, pipeline, activity, or renewal-risk work.
  Output TASK.md and DONE_CRITERIA.md with tests and non-goals.
---

Inputs:

- PRODUCT_BRIEF.md
- BUILD_PLAN.md
- current user request

Workflow:

1. Read the product boundary.
2. Identify the smallest valuable slice.
3. List files likely to change.
4. Define tests and review evidence.
5. State non-goals.

Constraints:

- Stay within the product boundary.
- Never invent fields outside DOMAIN_MODEL.md.

Output:

- TASK.md
- DONE_CRITERIA.md

Stop conditions:

- Slice spans more than the named files → stop and ask.
- Brief doesn't cover the user's request → stop and ask.
