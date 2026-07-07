import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { buildServer } from "../src/server.js";
import type { FastifyInstance } from "fastify";

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedsPath = join(__dirname, "..", "seeds", "accounts.json");
const seeds = JSON.parse(readFileSync(seedsPath, "utf-8")) as Array<
  Record<string, unknown>
>;

describe("GET /accounts", () => {
  let server: FastifyInstance;

  beforeAll(async () => {
    server = buildServer();
    await server.ready();
  });

  afterAll(async () => {
    await server.close();
  });

  it("returns the seeded accounts", async () => {
    const response = await server.inject({ method: "GET", url: "/accounts" });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Array<Record<string, unknown>>;

    expect(body).toHaveLength(seeds.length);

    for (const account of body) {
      expect(account).toHaveProperty("id");
      expect(account).toHaveProperty("name");
      expect(account).toHaveProperty("industry");
      expect(account).toHaveProperty("contacts");
      expect(Array.isArray(account.contacts)).toBe(true);
    }

    const seedIds = new Set(seeds.map((s) => s.id));
    const responseIds = new Set(body.map((a) => a.id));
    expect(responseIds).toEqual(seedIds);
  });
});

describe("GET /accounts/:id", () => {
  let server: FastifyInstance;

  beforeAll(async () => {
    server = buildServer();
    await server.ready();
  });

  afterAll(async () => {
    await server.close();
  });

  it("returns the matching account with its embedded contacts", async () => {
    const seed = seeds[0] as { id: string; contacts: unknown[] };

    const response = await server.inject({
      method: "GET",
      url: `/accounts/${seed.id}`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Record<string, unknown>;

    expect(body.id).toBe(seed.id);
    expect(body).toHaveProperty("name");
    expect(body).toHaveProperty("industry");
    expect(Array.isArray(body.contacts)).toBe(true);
  });

  it("returns [] contacts, not null, for an account with no contacts", async () => {
    const zeroContactSeed = seeds.find(
      (s) => Array.isArray(s.contacts) && s.contacts.length === 0,
    ) as { id: string };

    const response = await server.inject({
      method: "GET",
      url: `/accounts/${zeroContactSeed.id}`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Record<string, unknown>;
    expect(body.contacts).toEqual([]);
  });

  it("returns 404 for an unknown id", async () => {
    const response = await server.inject({
      method: "GET",
      url: "/accounts/does-not-exist",
    });

    expect(response.statusCode).toBe(404);
  });
});
