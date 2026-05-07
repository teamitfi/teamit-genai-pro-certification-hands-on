# Agent Context

## Project Shape

This is a Node 20+ / TypeScript API prototype for the Account Intelligence Workspace described in `PRODUCT_BRIEF.md`.

Framework and tooling:

- Runtime: Node 20+
- Language: TypeScript, ESM (`"type": "module"`)
- Web framework: Fastify
- Tests: Vitest
- Linting: ESLint with TypeScript rules

Key folders and files:

- `src/index.ts` — runtime entry point; starts the Fastify server.
- `src/server.ts` — app builder; registers routes and health check.
- `src/routes/` — Fastify route modules.
- `tests/` — Vitest tests.
- `seeds/` — synthetic demo data only.
- `PRODUCT_BRIEF.md` — product boundary and non-goals.
- `DOMAIN_MODEL.md` — allowed domain fields and forbidden API/UI fields.
- `BUILD_PLAN.md` — slice order and implementation scope.

Read `PRODUCT_BRIEF.md`, `DOMAIN_MODEL.md`, and `BUILD_PLAN.md` before planning product or API changes.

## Dev Loop

Use these commands:

```bash
npm run dev
npm test
npm run lint
npm run typecheck

npm run dev runs the API with tsx watch src/index.ts.

## Implementation Rules

- Keep changes scoped to the current slice in BUILD_PLAN.md.
- Do not invent fields outside DOMAIN_MODEL.md.
- Use seeds/ as the only data source unless the user explicitly changes the architecture.
- Keep behavior deterministic and testable.
- API collection endpoints must return [] for empty collections, not null.
- Do not expose forbidden fields from DOMAIN_MODEL.md, including Opportunity.value or invoiceAmount.
- Only use strictly-typed TypeScript.

## UI Conventions

API-only on day one.

If a UI is added later:

- Build for account managers, not CRM administrators.
- Minimize clicks and configuration.
- Show reasoning, timestamps, source attribution, and confidence for derived insights.
- Do not show invoice amounts, raw invoice totals, or line-item financial details.
- Keep recommendations explainable; no opaque scoring or vague AI assistant behavior.

## Off-Limits Files

Do not read, write, create, or modify:

- .env
- .env.*
- secrets/
- anything in production configs

Treat production config files as off-limits even if they are added later, including examples like:

- config/production.*
- configs/production.*
- production.config.*
- *.prod.*
- *.production.*

Never connect to production systems or use production customer data.