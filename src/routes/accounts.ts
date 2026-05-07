import type { FastifyInstance } from "fastify";
import accountsSeed from "../../seeds/accounts.json" with { type: "json" };

type ContactResponse = {
  id: string;
  accountId: string;
  name: string;
  role: string;
  email: string;
};

type AccountResponse = {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: ContactResponse[];
};

type AccountParams = {
  id: string;
};

const accounts: AccountResponse[] = accountsSeed.map((account) => ({
  id: account.id,
  name: account.name,
  industry: account.industry,
  renewalDate: account.renewalDate,
  contacts: account.contacts.map((contact) => ({
    id: contact.id,
    accountId: contact.accountId,
    name: contact.name,
    role: contact.role,
    email: contact.email,
  })),
}));

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return accounts;
  });

  server.get<{ Params: AccountParams }>(
    "/accounts/:id",
    async (request, reply) => {
      const account = accounts.find(({ id }) => id === request.params.id);

      if (account === undefined) {
        return reply.code(404).send({ error: "Account not found" });
      }

      return account;
    },
  );
}
