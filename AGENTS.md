# Agent Context

## Project

Small CRM lab repo for the Teamit GenAI Pro Certification.

Stack:

- Node 20+
- TypeScript ESM
- Fastify API
- Vitest tests
- ESLint 9
- Synthetic seed data only

This is API-only on day one. Do not add UI files or frontend framework code unless a later slice explicitly asks for a UI.

## Read First

Before changing code, read:

- `PRODUCT_BRIEF.md` for scope, non-goals, privacy rules, and acceptance evidence.
- `DOMAIN_MODEL.md` for allowed entities, fields, enum values, and forbidden API/UI fields.
- `BUILD_PLAN.md` for slice order.
- Relevant files under `src/` and `tests/`.

## Folders And Entry Points

- `src/index.ts`: runtime entry point. Reads `PORT`, `HOST`, and starts the Fastify server.
- `src/server.ts`: builds and configures the Fastify app. Register routes here.
- `src/routes/`: route modules. `accounts.ts` currently owns `/accounts`.
- `tests/`: Vitest specs. `tests/accounts.spec.ts` verifies the accounts API.
- `seeds/`: synthetic demo data. Use this as the only data source.
- `.claude/skills/`: reusable CRM workflow skills for planning, fixtures, domain modeling, handoff, and review.
- `scripts/`: lab support scripts and hook samples.
- Documentation/context files live at repo root: `PRODUCT_BRIEF.md`, `DOMAIN_MODEL.md`, `BUILD_PLAN.md`, `ARCHITECTURE.md`, `WORKFLOW.md`.

## Dev Loop Commands

Use these commands from the repo root:

```bash
npm run dev
npm test
npm run lint
npm run typecheck
```

Command meanings:

- `npm run dev`: run the API with `tsx watch src/index.ts`.
- `npm test`: run Vitest once.
- `npm run lint`: run ESLint across the repo.
- `npm run typecheck`: run TypeScript with `tsc --noEmit`.

Before declaring implementation complete, run the most relevant checks. For normal code changes, prefer:

1. `npm test`
2. `npm run lint`
3. `npm run typecheck`

If a check cannot be run, document why and what remains unverified.

## API Conventions

- Keep route handlers small and explicit.
- Register new route modules in `src/server.ts`.
- Return collection empty states as `[]`, never `null`.
- Stay within `DOMAIN_MODEL.md`; do not invent fields.
- Do not expose forbidden fields in API responses.
- `Opportunity.value` must not appear in API responses or UI.
- `invoiceAmount` must not be introduced anywhere in `src/`; it is explicitly forbidden.
- Use synthetic data from `seeds/`; never use production or customer data.

## UI Conventions

API-only on day one.

If a later slice adds UI:

- Keep the UI focused on account-manager workflows from `PRODUCT_BRIEF.md`.
- Do not display forbidden fields from `DOMAIN_MODEL.md`.
- Do not show invoice amounts or internal opportunity values.
- Preserve simple, demo-friendly interactions over broad CRM platform scope.

## Off-Limits Files And Paths

Do not read, write, generate, or modify:

- `.env`
- `.env.*`
- `secrets/`
- `secrets/**`
- Production configs, including any file or path named like:
- `production.config.*`
- `*.production.*`
- `*.prod.*`
- `config/production.*`
- `config/prod.*`
- `configs/production.*`
- `configs/prod.*`

If a task appears to require one of these files, stop and ask the user.

## Working Rules

- Make the smallest correct change for the current slice.
- Do not skip ahead in `BUILD_PLAN.md`.
- Do not add real integrations, real customer data, auth systems, billing, or vague AI features.
- Update `DOMAIN_MODEL.md` first if a slice truly requires a new field or enum value.
- Preserve unrelated user changes in the worktree.
- Do not commit unless the user explicitly asks.
