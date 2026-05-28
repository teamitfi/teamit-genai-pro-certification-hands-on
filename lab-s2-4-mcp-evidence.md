# Lab S2.4 — MCP Security Vetting Evidence

## Stack and wiring

The `crm` MCP server is a **stdio-transport** process written in **TypeScript (ESM)**, launched via `npx tsx mcp/crm-server.ts` and wired into Claude Code through the project-scoped **`.mcp.json`** at the repo root.

## What data it exposes

Its single tool, `list_accounts`, reads `seeds/accounts.json` at startup and dumps the full in-memory array on every call — account names, industries, renewal dates, and embedded contacts including names, roles, and email addresses — with no authentication, no authorization check, no row-level filtering, and no pagination.

## Who I would allow to install it

Only developers who already have read access to this repository. The seed data is synthetic (`.example` domains, fictional companies) and the exposure surface is confined to whoever runs `claude` inside this working directory. I would not whitelist it for any shared or production environment where the seed file could be replaced with real customer data.

## What a reviewer would ask before whitelisting

1. Is there any auth token or caller-identity check, or can any agent call `list_accounts` unconditionally?
2. Will this seed file ever be swapped for a live database connection — and if so, does the tool need scoping or pagination before that happens?
3. Is `npx tsx` pinned to a specific version, or does the wiring silently pull whatever `tsx` resolves to at startup, creating a supply-chain risk?
4. Does the MCP expose any write or mutation tool not visible in the current source, and has the server file been reviewed for accidental `fs.writeFile` or shell-exec paths?
