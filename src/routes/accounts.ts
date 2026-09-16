import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const accounts = JSON.parse(
  readFileSync(join(__dirname, "../../seeds/accounts.json"), "utf-8"),
) as Array<{
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: Array<{
    id: string;
    accountId: string;
    name: string;
    role: string;
    email: string;
  }>;
}>;

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return accounts;
  });

  server.get(
    "/accounts/:id",
    async (
      request: FastifyRequest<{ Params: { id: string } }>,
      reply: FastifyReply,
    ) => {
      const account = accounts.find((a) => a.id === request.params.id);
      if (!account) {
        return reply.status(404).send({ error: "Not found" });
      }
      return account;
    },
  );

  server.get(
    "/accounts/:id/contacts",
    async (
      request: FastifyRequest<{ Params: { id: string } }>,
      reply: FastifyReply,
    ) => {
      const account = accounts.find((a) => a.id === request.params.id);
      if (!account) {
        return reply.status(404).send({ error: "Not found" });
      }
      return account.contacts;
    },
  );
}
