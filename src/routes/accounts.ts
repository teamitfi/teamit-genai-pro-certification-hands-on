import { FastifyInstance } from "fastify";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const accountsPath = join(__dirname, "..", "..", "seeds", "accounts.json");
const accounts = JSON.parse(readFileSync(accountsPath, "utf-8")) as unknown[];

export async function accountsRoutes(server: FastifyInstance): Promise<void> {
  server.get("/accounts", async () => {
    return accounts;
  });
}
