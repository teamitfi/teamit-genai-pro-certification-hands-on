# Lab S2.4 — MCP Evidence

## Stack and wiring

- **Stack:** TypeScript, `@modelcontextprotocol/sdk`
- **Server:** `mcp/crm-server.ts`
- **Wiring command:** `claude mcp add --scope project crm -- npx tsx mcp/crm-server.ts`
- **Tracked config file:** `.mcp.json` (project-scoped, committed to repo)

## Tool call evidence

`list_accounts` was called via the MCP tool and returned all five seed accounts with embedded contacts. The tool call
was visible in the harness log as `mcp__crm__list_accounts`.

Renewal question answered via the tool (not via direct file read):

> **Brahe Maritime Ltd** renews soonest — **2026-06-30**.

## Vetting assessment

The `crm` MCP server exposes one read-only tool (`list_accounts`) backed by `seeds/accounts.json`. I would let any
developer on this project install it — it serves only synthetic seed data, contains no real customer PII, and has no
write tools. A reviewer should ask before whitelisting: (1) Does the server expose any fields forbidden by
`DOMAIN_MODEL.md`? — confirmed no: `Opportunity.value` and `invoiceAmount` are absent from the accounts payload. (2) Is
the config project-scoped and committed, or user-global? — confirmed project-scoped in `.mcp.json`, visible in the
diff. (3) Does the server make any outbound network calls or read files outside `seeds/`? — no: the server reads only
`seeds/accounts.json` at startup via `readFileSync` and serves the result over stdio with no external I/O.
