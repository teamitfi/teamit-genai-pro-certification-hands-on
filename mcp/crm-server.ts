import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const accounts = JSON.parse(
  readFileSync(join(__dirname, "..", "seeds", "accounts.json"), "utf-8"),
);

const server = new Server(
  { name: "crm", version: "0.1.0" },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "list_accounts",
      description:
        "Returns all CRM accounts with embedded contacts from seed data.",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "list_accounts") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }
  return {
    content: [{ type: "text", text: JSON.stringify(accounts) }],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
