import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { buildServer } from "../src/server.js";
import type { FastifyInstance } from "fastify";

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

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedsPath = join(__dirname, "..", "seeds", "accounts.json");
const seeds = JSON.parse(readFileSync(seedsPath, "utf-8")) as AccountResponse[];

const allowedAccountKeys = [
  "contacts",
  "id",
  "industry",
  "name",
  "renewalDate",
].sort();
const allowedContactKeys = ["accountId", "email", "id", "name", "role"].sort();
const forbiddenInvoiceKey = ["invoice", "Amount"].join("");

function expectAllowedAccountFields(account: Record<string, unknown>): void {
  expect(Object.keys(account).sort()).toEqual(allowedAccountKeys);
}

function expectAllowedContactFields(contact: Record<string, unknown>): void {
  expect(Object.keys(contact).sort()).toEqual(allowedContactKeys);
}

function collectKeys(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap(collectKeys);
  }

  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, nestedValue]) => [key, ...collectKeys(nestedValue)],
    );
  }

  return [];
}

describe("accounts routes", () => {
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
    const body = response.json() as AccountResponse[];

    expect(Array.isArray(body)).toBe(true);
    expect(body).toHaveLength(seeds.length);
    expect(body.map(({ id }) => id)).toEqual(seeds.map(({ id }) => id));
  });

  it("exposes only allowed account and contact fields in the account list", async () => {
    const response = await server.inject({ method: "GET", url: "/accounts" });
    const body = response.json() as Array<Record<string, unknown>>;

    for (const account of body) {
      expectAllowedAccountFields(account);
      expect(Array.isArray(account.contacts)).toBe(true);

      for (const contact of account.contacts as Array<Record<string, unknown>>) {
        expectAllowedContactFields(contact);
      }
    }
  });

  it("returns the selected account with embedded contacts", async () => {
    const selectedAccount = seeds.find(({ contacts }) => contacts.length > 0);

    if (!selectedAccount) {
      throw new Error("Expected a seeded account with contacts");
    }

    const response = await server.inject({
      method: "GET",
      url: `/accounts/${selectedAccount.id}`,
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual(selectedAccount);
  });

  it("returns an empty contacts array for accounts without contacts", async () => {
    const accountWithoutContacts = seeds.find(
      ({ contacts }) => contacts.length === 0,
    );

    if (!accountWithoutContacts) {
      throw new Error("Expected a seeded account without contacts");
    }

    const response = await server.inject({
      method: "GET",
      url: `/accounts/${accountWithoutContacts.id}`,
    });
    const body = response.json() as AccountResponse;

    expect(response.statusCode).toBe(200);
    expect(body.contacts).toEqual([]);
  });

  it("returns 404 for an unknown account id", async () => {
    const response = await server.inject({
      method: "GET",
      url: "/accounts/00000000-0000-4000-8000-000000000000",
    });

    expect(response.statusCode).toBe(404);
  });

  it("does not serialize forbidden fields", async () => {
    const listResponse = await server.inject({
      method: "GET",
      url: "/accounts",
    });
    const detailResponses = await Promise.all(
      seeds.map(({ id }) =>
        server.inject({ method: "GET", url: `/accounts/${id}` }),
      ),
    );
    const responseBodies = [
      listResponse.json(),
      ...detailResponses.map((response) => response.json()),
    ];

    for (const body of responseBodies) {
      const keys = collectKeys(body);

      expect(keys).not.toContain(forbiddenInvoiceKey);
      expect(keys).not.toContain("value");
    }
  });

  it("uses synthetic contact email domains", async () => {
    const response = await server.inject({ method: "GET", url: "/accounts" });
    const body = response.json() as AccountResponse[];

    for (const account of body) {
      for (const contact of account.contacts) {
        expect(contact.email.endsWith(".example")).toBe(true);
      }
    }
  });
});
