# Repo Contract

Small CRM API used as a vehicle for the Teamit GenAI Pro Certification Skill library.

## Stack

- **Runtime:** Node ≥ 20, TypeScript (ESM)
- **Framework:** Fastify 5
- **Test runner:** Vitest
- **Linter / type-checker:** ESLint + `tsc --noEmit`

## Folders

```
src/
  index.ts          # process entry — starts server on $PORT (default 3000)
  server.ts         # buildServer() — registers routes, /health
  routes/           # one file per CRM resource (e.g. accounts.ts)
tests/              # Vitest specs, co-named with the route they cover
seeds/              # JSON fixture data for tests and local dev
```

## Dev-loop commands

```
npm run dev         # tsx watch — hot-reload, port 3000
npm test            # vitest run (single pass)
npm run test:watch  # vitest watch
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
```

Run `npm test && npm run lint && npm run typecheck` before marking any slice done.

## Conventions

- API-only on day one — no UI yet.
- All entity fields must be declared in `DOMAIN_MODEL.md` before use in code.
- Route files live under `src/routes/` and are registered in `src/server.ts`.
- Seed files live under `seeds/` as JSON; test fixtures import from there.

## Off-limits files — never read or edit

- `.env` and any `.env.*` variants
- `secrets/` directory (if present)
- Any production config files outside this repo

## MCP

- `context7` is configured project-scoped in `.mcp.json` at the repo root.
  Use it to fetch live Fastify, Vitest, and Anthropic SDK docs during labs.
  If a tool call to `context7` is not visible in the tool log, fix the wiring.

## Key reference docs

- `PRODUCT_BRIEF.md` — product boundary and personas
- `BUILD_PLAN.md` — slice order and acceptance criteria
- `DOMAIN_MODEL.md` — authoritative entity/field definitions
- `ARCHITECTURE.md` — system design decisions
