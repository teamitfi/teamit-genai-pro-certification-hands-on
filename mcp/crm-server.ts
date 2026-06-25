import { pathToFileURL } from "node:url";
import { McpServer, StdioServerTransport } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { listAccounts } from "../src/accounts-data.js";

export type ListAccountsToolResult = {
  content: Array<{
    type: "text";
    text: string;
  }>;
};

export function createListAccountsToolResult(): ListAccountsToolResult {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(listAccounts()),
      },
    ],
  };
}

export function buildCrmMcpServer(): McpServer {
  const server = new McpServer({
    name: "teamit-crm",
    version: "0.1.0",
  });

  server.registerTool(
    "list_accounts",
    {
      title: "List accounts",
      description:
        "List seeded CRM accounts with contacts and renewal dates.",
      inputSchema: z.object({}),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
      },
    },
    async () => createListAccountsToolResult(),
  );

  return server;
}

async function main(): Promise<void> {
  const server = buildCrmMcpServer();
  const transport = new StdioServerTransport();

  await server.connect(transport);
}

const invokedUrl = process.argv[1]
  ? pathToFileURL(process.argv[1]).href
  : undefined;

if (import.meta.url === invokedUrl) {
  main().catch((error: unknown) => {
    console.error("Fatal error in CRM MCP server:", error);
    process.exit(1);
  });
}
