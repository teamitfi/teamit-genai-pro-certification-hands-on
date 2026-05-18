import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as z from "zod/v4";
import { listAccounts } from "../src/accounts-data.js";

const contactSchema = z.object({
  id: z.string(),
  accountId: z.string(),
  name: z.string(),
  role: z.string(),
  email: z.string(),
});

const accountSchema = z.object({
  id: z.string(),
  name: z.string(),
  industry: z.string(),
  renewalDate: z.string().nullable(),
  contacts: z.array(contactSchema),
});

const server = new McpServer({
  name: "teamit-crm",
  version: "0.1.0",
});

server.registerTool(
  "list_accounts",
  {
    title: "List CRM accounts",
    description:
      "Return the synthetic CRM accounts from Slice 1, including renewalDate and embedded contacts.",
    inputSchema: {},
    outputSchema: {
      accounts: z.array(accountSchema),
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
    },
  },
  async () => {
    const structuredContent = {
      accounts: listAccounts(),
    };

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(structuredContent, null, 2),
        },
      ],
      structuredContent,
    };
  },
);

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
