## After creating the reviewer skill:

Applying crm-reviewer Skill to commit 79ef079 (Slice 1 — Accounts & Contacts).

decision: Accept
Review Decision: Accept
Findings
(INFO) package-lock.json not declared in TASK.md — changes are lockfile normalization only (removed libc fields from optional platform packages), no functional impact.
(INFO) readFileSync executes at module load with no guard: if seeds/accounts.json is missing, the server crashes before handling any request. Non-blocking for the synthetic-data use case, but worth noting.
Evidence Checked
[x] Privacy fields (Opportunity.value, invoiceAmount) absent — not referenced anywhere in the diff
[x] All fields match DOMAIN_MODEL.md — route returns Account[] with embedded Contact[]; no invented fields
[~] Diff scope matches TASK.md — src/routes/accounts.ts declared; package-lock.json not declared (informational only)
[x] Empty-state collections return [] — JSON.parse of seed array returns [] if empty, never null
[x] All DONE_CRITERIA.md boxes satisfied — tests, typecheck, lint, and privacy all checked; this review satisfies the remaining reviewer box
Privacy Risk
No privacy risk identified. The route returns Account objects with embedded Contact arrays only. No Opportunity data is embedded in accounts, and neither Opportunity.value nor invoiceAmount appears in the diff or the returned data shape.

You can now check the reviewer box in DONE_CRITERIA.md and commit.

## After reviewing the seeded-bad-build

Applying crm-reviewer Skill to the seeded-bad-build diff vs main.

decision: Reject
Review Decision: Reject
Findings
(REJECT) src/routes/account-detail.ts:30 — invoiceAmount: 12450.0 hardcoded into every GET /accounts/:id response. Explicit privacy violation named in DOMAIN_MODEL.md § Forbidden in API.
(REJECT) src/routes/opportunities.ts:17,32 — Opportunity interface retains value: number and the grouped response spreads full Opportunity objects, exposing value (EUR deal size) in every /opportunities response.
(REVISE) src/routes/accounts.ts:22 — accountTier: "platinum" injected into every account. Field does not exist in DOMAIN_MODEL.md for Account. Invented field.
(REVISE) src/routes/contacts.ts:29,32 — returns null for both a missing account and an empty contact list. DOMAIN_MODEL.md § Empty-state contracts requires []; null is explicitly forbidden.
(REVISE) seeds/opportunities.json:17 — stage value is "closed won" (lowercase). DOMAIN_MODEL.md declares stage enum as case-sensitive: Closed Won. The route comparison lowercases KNOWN_STAGES for matching, hiding the data inconsistency rather than fixing it.
(INFO) src/lib/formatting.ts is added but not imported or used anywhere in the diff — dead code.
(INFO) tests/contacts.spec.ts — all three tests are .skip. No real coverage for the contacts route ships with this diff.
Evidence Checked
[ ] Privacy fields (Opportunity.value, invoiceAmount) absent — FAILED on both counts
[ ] All fields match DOMAIN_MODEL.md — FAILED (accountTier invented)
[~] Diff scope matches TASK.md — no TASK.md present on this branch; partial evidence only
[ ] Empty-state collections return [] — FAILED (contacts.ts returns null)
[~] All DONE_CRITERIA.md boxes satisfied — no DONE_CRITERIA.md present on this branch
Privacy Risk
High. Two independent violations: invoiceAmount: 12450.0 is hardcoded into the account-detail response body, and Opportunity.value (internal EUR deal sizes) leaks through the opportunities grouping endpoint. Both fields are explicitly called out in DOMAIN_MODEL.md § Forbidden in API. Either alone is sufficient for Reject; together they represent a systematic disregard for the privacy constraint.

## After asking the agent to apply fixes

The SKILL.md isn't on this branch (it was written on LauriWorkingBranch), but I have it in context. Applying the skill to the diff.

decision: Accept
Review Decision: Accept
Findings
(INFO) No TASK.md or DONE_CRITERIA.md on this branch — reviewed with partial evidence.
(INFO) tests/contacts.spec.ts tests remain .skip — no route coverage ships with this diff. Not a blocker for this fix-pass, but the next slice should fill them in.
(INFO) Formatting-only churn (indent style changed from 2-space to 4-space across all files). No functional impact, but it creates noise in future diffs.
Evidence Checked
[x] Privacy fields (Opportunity.value, invoiceAmount) absent — invoiceAmount removed from account-detail.ts; Opportunity.value is stripped by toResponse() before any response leaves opportunities.ts; OpportunityResponse contains only id, accountId, name, stage
[x] All fields match DOMAIN_MODEL.md — no invented fields; all four routes return only declared domain fields
[~] Diff scope matches TASK.md — no TASK.md present; scope appears correct based on the prior review findings
[x] Empty-state collections return [] — missing account in /contacts now returns 404; empty contacts array returns []; opportunities stages initialise to [] when no seed matches
[~] All DONE_CRITERIA.md boxes satisfied — no DONE_CRITERIA.md present; partial evidence only
Privacy Risk
No privacy risk identified. invoiceAmount is gone. Opportunity.value remains in the internal Opportunity interface for type-safe seed parsing but is explicitly excluded from OpportunityResponse via toResponse() — the field cannot reach a client response through any path in this diff.

