# CRM Lab — Agent Context

Small Fastify/TypeScript CRM API used as a vehicle for the Teamit GenAI Pro Certification skill-library labs. One vertical slice at a time; see `BUILD_PLAN.md` for the slice order.

## Stack

- **Runtime**: Node.js ≥ 20, TypeScript 5 (strict, NodeNext modules)
- **Framework**: Fastify v5
- **Test runner**: Vitest (`vitest run` / `vitest` for watch)
- **Linter**: ESLint + @typescript-eslint
- **Persistence**: none — `seeds/*.json` is the only data source

## Folders

| Path | Purpose |
|---|---|
| `src/server.ts` | `buildServer()` factory — register all routes here |
| `src/index.ts` | Entry point — calls `buildServer()`, then `.listen()` |
| `src/routes/` | One file per domain entity (accounts, opportunities, …) |
| `tests/` | Vitest integration tests — use `server.inject()`, no real port |
| `seeds/` | JSON seed files — source of truth for all runtime data |
| `DOMAIN_MODEL.md` | Canonical entity/field definitions — read before touching models |
| `BUILD_PLAN.md` | Five vertical slices — do not span more than one per session |

## Dev-loop commands

```sh
npm run dev        # tsx watch — hot-reload for local iteration
npm run test       # vitest run — full suite, one-shot
npm run lint       # eslint src/ tests/
npm run typecheck  # tsc --noEmit
```

Tests use `buildServer()` + `server.inject()`. No port is bound; no `npm run dev` needed for the test suite.

## Domain rules (non-negotiable)

- **Read `DOMAIN_MODEL.md` before writing or reviewing any model code.** Never invent fields — update the model first, in its own commit.
- **Forbidden in API responses**: `Opportunity.value` and any field named `invoiceAmount`. Both are privacy violations and will be rejected.
- **Empty collections must return `[]`**, never `null`.
- **`Opportunity.stage` is case-sensitive** against the enum: `Prospect`, `Qualified`, `Proposal`, `Closed Won`, `Closed Lost`.
- **Seeds only** — no writes to seed files at runtime, no external database, no production data.

## Git restrictions (non-negotiable)

- **Commits are only allowed on branch `pmakela-session1`.** Before running any `git commit`, verify the current branch with `git branch --show-current`. If it is not `pmakela-session1`, refuse and tell the user which branch they are on.
- **All `git push` commands require explicit user confirmation** before executing. State exactly what will be pushed (branch, remote, commit range) and wait for approval. Never push without confirmation, even if asked to do so autonomously.

## Off-limits files

`.env`, `.env.*`, `secrets/**` — access is denied by `.claude/settings.json`. Do not read or write these files.

## Skill library

The `.claude/skills/` directory contains three project-specific skills:

- `crm-domain-modeler` — update `DOMAIN_MODEL.md`
- `crm-test-fixtures` — generate seed/fixture data under `seeds/`
- `crm-handoff-writer` — write `HANDOFF.md` at slice completion

Use these skills rather than editing their target files by hand.
