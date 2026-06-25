# Agent Context

## Project

This repo is a small CRM lab project for the Teamit GenAI Pro Certification. Build only the CRM workflows described in `PRODUCT_BRIEF.md` and `BUILD_PLAN.md`.

Current stack:

- Node.js >= 20
- TypeScript, ESM modules
- Fastify API server
- Vitest tests
- ESLint flat config
- Seed JSON data under `seeds/`

## Entry Points

- Runtime entry: `src/index.ts`
- Fastify app factory: `src/server.ts`
- Routes: `src/routes/`
- Current route module: `src/routes/accounts.ts`
- Tests: `tests/`
- Synthetic data: `seeds/`

The API currently exposes:

- `GET /health`
- `GET /accounts`

## Source Of Truth

Read these before changing product behavior:

- `PRODUCT_BRIEF.md` - product boundary, privacy rules, non-goals
- `DOMAIN_MODEL.md` - allowed CRM entities, fields, enums, and forbidden API/UI fields
- `BUILD_PLAN.md` - slice order and implementation scope
- `ARCHITECTURE.md` - optional architecture notes when populated
- `WORKFLOW.md` - optional per-slice workflow when populated

Do not invent CRM fields. If a slice needs a new field or enum, update `DOMAIN_MODEL.md` first.

## Dev Loop

Use these commands from the repo root:

- `npm run dev` - run the API with `tsx watch src/index.ts`
- `npm test` - run Vitest once
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript with `tsc --noEmit`

The server uses:

- `PORT`, default `3000`
- `HOST`, default `0.0.0.0`
- `LOG_LEVEL`, default `info`

Do not read secrets from `.env` files.

## UI Conventions

API-only on day one. There is no frontend app yet.

If a later lab adds UI, keep it CRM-focused and operational: dense, clear, account-manager workflows first. UI must expose only fields allowed by `DOMAIN_MODEL.md` and must never display forbidden fields.

## Data Rules

- Treat this repository as safe to push to a public Git repo. Keep it that way by committing only synthetic data, source code, tests, and docs that do not contain secrets, production customer data, private credentials, or local-only machine details.
- `seeds/` is the only allowed runtime data source.
- Seed data must be synthetic.
- Do not import, paste, store, or display production customer data.
- Collection endpoints return `[]` for empty collections, not `null`.
- `Opportunity.value` is internal and must not appear in API responses or UI.
- `invoiceAmount` is not part of this domain and must not be introduced.

## Off-Limits

Never read or write:

- `.env`
- `.env.*`
- `secrets/`
- `secrets/**`

Do not edit production configs unless the user explicitly asks for that exact change. No production config files currently exist in this repo; if later added, treat files such as `production.*`, `prod.*`, deployment manifests, and deploy CI/CD config as off-limits by default.

Do not edit generated or installed artifacts directly:

- `node_modules/`
- `dist/`
- `coverage/`

## Agent Skills

Repo-local Codex CRM skills live under `.agents/skills/`.

Treat `.claude/skills/` references in lab material as original Claude examples.
For Codex work in this repo, create and update skills under `.agents/skills/`
unless the user explicitly asks for Claude-specific artifacts.

Use the relevant skill when the task matches:

- `crm-domain-modeler` for entity, field, enum, or forbidden-field changes
- `crm-reviewer` for reviewing CRM diffs against `PRODUCT_BRIEF.md`,
  `DOMAIN_MODEL.md`, `TASK.md`, `DONE_CRITERIA.md`, and test output with an
  explicit `accept`, `revise`, or `reject` decision
- `crm-test-fixtures` for synthetic seed or fixture changes
- `crm-handoff-writer` after a committed slice needs `HANDOFF.md`

## Working Rules

- Keep changes scoped to the current build slice.
- Do not skip ahead in `BUILD_PLAN.md`.
- Prefer existing project patterns over new abstractions.
- Add or update tests when changing API behavior.
- Before declaring work done, run the relevant checks and report results.
