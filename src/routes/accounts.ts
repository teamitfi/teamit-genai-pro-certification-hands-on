import type { FastifyInstance } from "fastify";
import { listAccounts } from "../accounts-data.js";

type AccountParams = {
  id: string;
};

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return listAccounts();
  });

  server.get<{ Params: AccountParams }>(
    "/accounts/:id",
    async (request, reply) => {
      const account = listAccounts().find(({ id }) => id === request.params.id);

      if (account === undefined) {
        return reply.code(404).send({ error: "Account not found" });
      }

      return account;
    },
  );
}
