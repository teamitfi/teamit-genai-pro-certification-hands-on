import type { FastifyInstance } from "fastify";
import { findAccountById, listAccounts } from "../accounts-data.js";

type AccountRouteParams = {
  id: string;
};

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return listAccounts();
  });

  server.get<{ Params: AccountRouteParams }>(
    "/accounts/:id",
    async (request, reply) => {
      const account = findAccountById(request.params.id);

      if (!account) {
        return reply.code(404).send({ error: "Account not found" });
      }

      return account;
    },
  );
}
