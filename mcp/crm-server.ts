#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

interface Contact {
  id: string;
  accountId: string;
  name: string;
  role: string;
  email: string;
}

interface Account {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: Contact[];
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedsPath = join(__dirname, "..", "seeds", "accounts.json");

// DOMAIN_MODEL.md § Forbidden in API: strip these even if a future seed
// file accidentally introduces them — this tool must never leak them.
const FORBIDDEN_FIELDS = new Set(["invoiceAmount", "value"]);

function stripForbiddenFields(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripForbiddenFields);
  }
  if (value !== null && typeof value === "object") {
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      if (FORBIDDEN_FIELDS.has(key)) continue;
      clean[key] = stripForbiddenFields(val);
    }
    return clean;
  }
  return value;
}

function loadAccounts(): Account[] {
  const raw = JSON.parse(readFileSync(seedsPath, "utf-8")) as Account[];
  return stripForbiddenFields(raw) as Account[];
}

const LIST_ACCOUNTS_INPUT_SCHEMA = {
  type: "object",
  properties: {},
  required: [],
} as const;

const server = new Server(
  { name: "crm", version: "0.1.0" },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "list_accounts",
      description:
        "List all seeded CRM accounts, including renewal dates and contacts. Read-only; takes no arguments.",
      inputSchema: LIST_ACCOUNTS_INPUT_SCHEMA,
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "list_accounts") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  const accounts = loadAccounts();
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(accounts, null, 2),
      },
    ],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("crm MCP server running on stdio");