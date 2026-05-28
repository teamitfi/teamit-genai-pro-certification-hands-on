import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";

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
const accounts: Account[] = JSON.parse(
  readFileSync(join(__dirname, "../seeds/accounts.json"), "utf-8")
);

const server = new McpServer({
  name: "crm-server",
  version: "0.1.0",
});

server.registerTool(
  "list_accounts",
  {
    description:
      "Return all CRM accounts. Includes id, name, industry, renewalDate (ISO 8601 date or null), and embedded contacts.",
    inputSchema: z.object({}),
  },
  async () => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(accounts),
      },
    ],
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err: unknown) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
