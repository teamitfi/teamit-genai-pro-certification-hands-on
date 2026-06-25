# Lab S1.4 Evidence

## Scope Check

- Consumed `TASK.md` and `DONE_CRITERIA.md`; no overscope found.
- Slice 1 remains Accounts & Contacts only: `GET /accounts` and `GET /accounts/:id`.
- `renewalDate` is preserved in the allowed Account fields and in the implemented response projection for later renewal-risk labs.
- The while-you-wait exercise was skipped per user instruction.
- Skill invocation: read and applied the repo-local `crm-handoff-writer` skill before writing `HANDOFF.md`; `TASK.md` and `DONE_CRITERIA.md` were treated as the consumed planner outputs.

## Parallel Agent Log

- Developer sub-agent ran as a worker. It owned `src/routes/accounts.ts` and `tests/accounts.spec.ts`, implemented the route/test diff, and reported `npm test`, `npm run lint`, and `npm run typecheck` passing. Reported working transcript/tool output: about 35k chars; returned parent summary: about 1.1k chars.
- Reviewer sub-agent ran separately as a read-only reviewer. It first accepted the plan while the developer was working, then reviewed the implementation diff and returned `Accept` with no blocking findings. Preliminary review read about 19,242 chars and returned about 2k chars; final review read about 21,890 chars plus a 6,993-char diff and returned about 1.5k chars.
- Harness note: the full sub-agent transcripts were not exposed to the parent session; the parent received only summaries plus the sub-agents' reported size estimates. That kept the parent context focused on coordination, diff review, evidence, checks, handoff, and commit.

## Verification

- `npm test`: passed, 1 test file, 7 tests.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- Reviewer final verdict: `Accept`.

## API Evidence

- `GET /accounts` returns HTTP 200 with 5 seeded accounts. Account keys are exactly `id`, `name`, `industry`, `renewalDate`, and `contacts`; contact keys are exactly `id`, `accountId`, `name`, `role`, and `email`.
- `GET /accounts/11111111-1111-4111-8111-111111111111` returns Aurora Logistics Oy with `renewalDate: "2026-08-15"` and one synthetic `.example` contact.
- `GET /accounts/33333333-3333-4333-8333-333333333333` returns Cetus Agri Co-op with `renewalDate: null` and `contacts: []`.
- `GET /accounts/00000000-0000-4000-8000-000000000000` returns HTTP 404.
- Runtime data remains seed-backed from `seeds/accounts.json`; no production data, write operation, UI, integration, auth, opportunity pipeline, activity timeline, or renewal-risk behavior was added.
- Forbidden-field regression coverage confirms responses do not serialize the internal opportunity amount key or the forbidden invoice field named in `DOMAIN_MODEL.md`.
