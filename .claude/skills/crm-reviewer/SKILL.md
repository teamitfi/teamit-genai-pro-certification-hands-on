---

name: crm-reviewer
description: Reviews a completed vertical-slice diff against acceptance criteria, privacy rules, and domain constraints. Returns an explicit Accept / Revise / Reject decision with concrete findings. Invoke when asked to "review this diff" or "run the reviewer" after a slice is implemented.
inputs:
- diff: unified diff of all files changed in the slice
- PRODUCT_BRIEF.md: product scope, privacy constraints, acceptance evidence
- DOMAIN_MODEL.md: authoritative field list and forbidden fields
- TASK.md: slice goal, in-scope files, steps
- DONE_CRITERIA.md: checkbox list the slice must satisfy
steps:
1. Read TASK.md — understand goal and declared in-scope files.
2. Read DONE_CRITERIA.md — note every unchecked box.
3. Scan diff for `Opportunity.value` or `invoiceAmount` — if found: Reject immediately.
4. Cross-check every field in the diff against DOMAIN_MODEL.md — invented fields → Revise finding.
5. Verify diff touches only files declared in TASK.md — out-of-scope changes → Revise finding.
6. Check that empty-state collection paths return [] not null.
7. Confirm every DONE_CRITERIA.md box is satisfied — unmet boxes → Revise finding.
8. Tally: any Reject-level finding → Reject; any Revise-level → Revise; none → Accept.
9. Set the Decision field to exactly one of: Accept, Revise, Reject.
output: |
decision: <Accept | Revise | Reject>

## Review Decision: <Accept | Revise | Reject>

### Findings
- (severity) description — file:line if applicable

### Evidence Checked
- [ ] Privacy fields (Opportunity.value, invoiceAmount) absent
- [ ] All fields match DOMAIN_MODEL.md
- [ ] Diff scope matches TASK.md
- [ ] Empty-state collections return []
- [ ] All DONE_CRITERIA.md boxes satisfied

### Privacy Risk
Explicit assessment of privacy exposure: name any field that could leak sensitive data, or state "No privacy risk identified."

stop_conditions:
- If diff is not provided, ask for it before proceeding.
- If TASK.md or DONE_CRITERIA.md are missing, proceed with partial evidence and downgrade decision to Revise.
- decision must be exactly one of: Accept, Revise, Reject — no other values are valid.
