# CLAUDE.md — Repo Contract

Read this first. It is the agent-instruction contract for this repo.
(`AGENTS.md` is a symlink to this file for non-Claude harnesses.)

## What this is

A small CRM API for B2B account managers, built as the hands-on vehicle for the
GenAI Pro certification. The product exists to answer exactly the five questions
in `PRODUCT_BRIEF.md` — that file is the boundary contract; do not build beyond it.

- `PRODUCT_BRIEF.md` — scope, target user, hard non-goals, privacy rules
- `DOMAIN_MODEL.md` — entities, fields, enums, forbidden-in-API fields
- `BUILD_PLAN.md` — five vertical slices; build one slice at a time, in order
- `ARCHITECTURE.md`, `WORKFLOW.md` — placeholders, filled in by later labs

## Stack

- Node 20+, TypeScript (strict, ESM / NodeNext)
- Fastify 5 (only runtime dependency)
- Vitest 4 for tests, tsx for dev, ESLint for lint
- API-only on day one — there is no UI yet

## Folders & entry points

- `src/index.ts` — bootstrap: reads `PORT`/`HOST`, starts the server
- `src/server.ts` — `buildServer()`: Fastify instance, registers routes, `GET /health`
- `src/routes/` — one file per resource (`accounts.ts` registers `GET /accounts`)
- `tests/` — Vitest specs; use `buildServer()` + `inject()`, no live server needed
- `seeds/` — synthetic fixture data only (never real customer data)
- `scripts/` — git guards (pre-commit hook blocking secrets and forbidden fields)
- `.claude/skills/` — repo skills: `crm-domain-modeler`, `crm-test-fixtures`,
  `crm-handoff-writer`

## Dev loop

- `npm run dev` — watch-mode server (tsx)
- `npm test` — run tests once (`npm run test:watch` for watch mode)
- `npm run lint` — ESLint
- `npm run typecheck` — `tsc --noEmit`

Note: `tests/accounts.spec.ts` fails by design until Slice 1 is implemented
(`GET /accounts` is deliberately stubbed to return `[]`).

## UI conventions

API-only on day one. No UI exists yet; when one is added, its conventions go here.

## Off-limits — never read, write, or commit

- `.env` and any `.env.*` file
- anything under `secrets/`
- production configs of any kind

Forbidden fields (privacy contract, enforced by pre-commit guard):

- `Opportunity.value` must never appear in API responses or any future UI
- the identifier `invoiceAmount` must never be introduced anywhere in `src/`

## Conventions

- Consult `DOMAIN_MODEL.md` before adding any field or enum value; use the
  `crm-domain-modeler` skill to change it — the model is the single source of truth
- Opportunity stage enum values are case-sensitive; use them exactly as declared
- Empty collections return `[]`, never `null`
- Test data is synthetic only (`*.example` domains); extend fixtures via the
  `crm-test-fixtures` skill
- No PII in LLM prompts; mask PII per `PRODUCT_BRIEF.md`
