import { FastifyInstance } from "fastify";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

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
  readFileSync(join(__dirname, "../../seeds/accounts.json"), "utf-8")
);

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return accounts;
  });

  server.get<{ Params: { id: string } }>("/accounts/:id", async (request, reply) => {
    const account = accounts.find((a) => a.id === request.params.id);
    if (!account) {
      return reply.code(404).send({ message: "Account not found" });
    }
    return account;
  });
}
