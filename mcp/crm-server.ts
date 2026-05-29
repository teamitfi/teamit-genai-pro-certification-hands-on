import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const CRM_BASE_URL = process.env.CRM_BASE_URL ?? "http://localhost:3000";

const server = new McpServer({
  name: "crm-mcp",
  version: "1.0.0",
});

server.registerTool(
  "list_accounts",
  {
    title: "List Accounts",
    description: "Returns all CRM accounts from the /accounts endpoint.",
    inputSchema: z.object({}),
  },
  async () => {
    const res = await fetch(`${CRM_BASE_URL}/accounts`);
    if (!res.ok) {
      throw new Error(`/accounts returned ${res.status}`);
    }
    const accounts = await res.json();
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(accounts, null, 2),
        },
      ],
    };
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
