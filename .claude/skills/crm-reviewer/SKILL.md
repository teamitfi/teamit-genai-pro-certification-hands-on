---
name: crm-reviewer
description:
  Review staged or committed code changes for a CRM slice against the
  project's source-of-truth documents. Reads PRODUCT_BRIEF.md,
  DOMAIN_MODEL.md, TASK.md, DONE_CRITERIA.md, and runs npm test to produce
  a structured verdict with Findings, Missing evidence, Privacy risks, and
  a single Decision word: accept, revise, or reject.
---

Inputs:

- `PRODUCT_BRIEF.md` — product boundary, privacy constraints, non-goals
- `DOMAIN_MODEL.md` — canonical entity shapes, enums, and forbidden fields
- `TASK.md` — ordered implementation steps and target files for this slice
- `DONE_CRITERIA.md` — acceptance checklist from `crm-slice-planner`
- `npm test` output — run the suite; treat a failing suite as a blocker
- The current git diff — `git diff HEAD` or `git diff --cached`

Workflow:

1. Read all five context files listed above before forming any opinion.
2. Run `npm test` and capture the output. A non-zero exit is an automatic
   blocker — note it under Findings with the exact failing test name(s).
3. Read the full git diff (staged + unstaged against HEAD).
4. Walk every item in `DONE_CRITERIA.md` one by one. Mark each passed or
   failed with the evidence (file path + line number) that supports the
   call.
5. Check all fields returned by routes against `DOMAIN_MODEL.md`. Flag any
   undeclared field or any forbidden field (`Opportunity.value`,
   `invoiceAmount`) as a finding.
6. Check `PRODUCT_BRIEF.md` privacy constraints. Any B2B contact detail,
   internal ID, or sensitive field surfaced in a response body or log line
   is a privacy risk.
7. Compare the diff against `TASK.md`. Any task step that has no
   corresponding code change is missing evidence.
8. Produce the four output sections below in order. No other top-level
   sections are permitted.

Output format (required — do not rename or reorder these sections):

### Findings
List specific technical issues, bugs, or architectural deviations found in
the diff. Every finding must include the exact file path and line number(s)
where the issue appears. If there are no findings, write "No findings."

### Missing evidence
List features, requirements, or edge cases that were claimed complete in
TASK.md or DONE_CRITERIA.md but are not visibly demonstrated or implemented
in the diff. Include the specific DONE_CRITERIA.md item that cannot be
verified. If nothing is missing, write "No missing evidence."

### Privacy risks
List sensitive data fields (PII, credentials, internal accounting fields,
invoice amounts) that are exposed unnecessarily in API responses, logs, or
client-visible output. Reference PRODUCT_BRIEF.md privacy constraints by
number. If there are no privacy risks, write "No privacy risks."

### Decision
Write exactly one word on its own line: `accept`, `revise`, or `reject`.
- `accept` — all DONE_CRITERIA.md items pass, tests green, no privacy risks
- `revise` — minor gaps that can be fixed without re-planning the slice
- `reject` — failing tests, forbidden fields exposed, or missing slice scope

Do not write "needs work", "looks good", "approved", or any other word.

Constraints:

- Every finding must cite file path and line number — vague findings are
  not acceptable.
- Do not modify any file. This skill is read-only.
- Do not invent findings. Base every claim on the diff or test output.
- If `TASK.md` or `DONE_CRITERIA.md` is missing, stop and tell the user to
  run `crm-slice-planner` first.
- If `npm test` cannot be run, stop and report the blocker rather than
  guessing at test status.

Stop conditions:

- `TASK.md` or `DONE_CRITERIA.md` not present → stop, prompt user to run
  `crm-slice-planner`.
- `npm test` fails to execute (not the same as tests failing) → stop and
  report the environment error.
- Diff spans more than one slice → stop and ask the user which slice to
  review.
