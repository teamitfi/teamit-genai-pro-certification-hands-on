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

// Known account with contacts (Brahe Maritime — 2 contacts)
const KNOWN_ID = "22222222-2222-4222-8222-222222222222";
// Known account with no contacts (Cetus Agri)
const EMPTY_CONTACTS_ID = "33333333-3333-4333-8333-333333333333";
const UNKNOWN_ID = "00000000-0000-4000-8000-000000000000";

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

  it("returns a single account for a known id", async () => {
    const response = await server.inject({
      method: "GET",
      url: `/accounts/${KNOWN_ID}`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Record<string, unknown>;
    expect(body.id).toBe(KNOWN_ID);
    expect(body).toHaveProperty("name");
    expect(body).toHaveProperty("industry");
    expect(body).toHaveProperty("contacts");
    expect(Array.isArray(body.contacts)).toBe(true);
  });

  it("returns 404 for an unknown id", async () => {
    const response = await server.inject({
      method: "GET",
      url: `/accounts/${UNKNOWN_ID}`,
    });

    expect(response.statusCode).toBe(404);
    const body = response.json() as Record<string, unknown>;
    expect(body).toHaveProperty("error");
  });
});

describe("GET /accounts/:id/contacts", () => {
  let server: FastifyInstance;

  beforeAll(async () => {
    server = buildServer();
    await server.ready();
  });

  afterAll(async () => {
    await server.close();
  });

  it("returns the contacts array for an account with contacts", async () => {
    const response = await server.inject({
      method: "GET",
      url: `/accounts/${KNOWN_ID}/contacts`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Array<Record<string, unknown>>;
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    for (const contact of body) {
      expect(contact).toHaveProperty("id");
      expect(contact).toHaveProperty("name");
      expect(contact).toHaveProperty("role");
      expect(contact).toHaveProperty("email");
    }
  });

  it("returns [] for an account with no contacts", async () => {
    const response = await server.inject({
      method: "GET",
      url: `/accounts/${EMPTY_CONTACTS_ID}/contacts`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as Array<unknown>;
    expect(Array.isArray(body)).toBe(true);
    expect(body).toHaveLength(0);
  });

  it("returns 404 for an unknown account id", async () => {
    const response = await server.inject({
      method: "GET",
      url: `/accounts/${UNKNOWN_ID}/contacts`,
    });

    expect(response.statusCode).toBe(404);
    const body = response.json() as Record<string, unknown>;
    expect(body).toHaveProperty("error");
  });
});
