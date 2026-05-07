import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { buildServer } from "../src/server.js";
import type { FastifyInstance } from "fastify";

type SeedContact = {
  id: string;
  accountId: string;
  name: string;
  role: string;
  email: string;
};

type SeedAccount = {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: SeedContact[];
};

type ContactResponse = SeedContact;

type AccountResponse = {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: ContactResponse[];
};

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedsPath = join(__dirname, "..", "seeds", "accounts.json");
const seeds = JSON.parse(readFileSync(seedsPath, "utf-8")) as SeedAccount[];

const accountFields = ["id", "name", "industry", "renewalDate", "contacts"];
const contactFields = ["id", "accountId", "name", "role", "email"];

function expectedAccount(seed: SeedAccount): AccountResponse {
  return {
    id: seed.id,
    name: seed.name,
    industry: seed.industry,
    renewalDate: seed.renewalDate,
    contacts: seed.contacts.map((contact) => ({
      id: contact.id,
      accountId: contact.accountId,
      name: contact.name,
      role: contact.role,
      email: contact.email,
    })),
  };
}

function expectOnlyFields(value: object, fields: string[]): void {
  expect(Object.keys(value).sort()).toEqual([...fields].sort());
}

function expectForbiddenFieldsAbsent(value: unknown): void {
  if (Array.isArray(value)) {
    for (const item of value) {
      expectForbiddenFieldsAbsent(item);
    }

    return;
  }

  if (typeof value !== "object" || value === null) {
    return;
  }

  const entries = Object.entries(value as Record<string, unknown>);
  const fields = entries.map(([field]) => field);

  expect(fields).not.toContain("value");
  expect(fields).not.toContain("invoiceAmount");

  for (const [, nestedValue] of entries) {
    expectForbiddenFieldsAbsent(nestedValue);
  }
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

    expect(body).toEqual(seeds.map(expectedAccount));

    for (const account of body) {
      expectOnlyFields(account, accountFields);

      for (const contact of account.contacts) {
        expectOnlyFields(contact, contactFields);
      }
    }
  });

  it("returns an empty array for an account with no contacts", async () => {
    const accountWithoutContacts = seeds.find(
      (account) => account.contacts.length === 0,
    );

    if (accountWithoutContacts === undefined) {
      throw new Error("Expected at least one seeded account without contacts");
    }

    const response = await server.inject({ method: "GET", url: "/accounts" });
    const body = response.json() as AccountResponse[];
    const account = body.find(({ id }) => id === accountWithoutContacts.id);

    expect(account?.contacts).toEqual([]);
  });

  it("returns one seeded account by id", async () => {
    const seed = seeds.at(0);

    if (seed === undefined) {
      throw new Error("Expected at least one seeded account");
    }

    const response = await server.inject({
      method: "GET",
      url: `/accounts/${seed.id}`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json() as AccountResponse;

    expect(body).toEqual(expectedAccount(seed));
    expectOnlyFields(body, accountFields);

    for (const contact of body.contacts) {
      expectOnlyFields(contact, contactFields);
    }
  });

  it("returns 404 for an unknown account id", async () => {
    const response = await server.inject({
      method: "GET",
      url: "/accounts/00000000-0000-4000-8000-000000000000",
    });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({ error: "Account not found" });
  });

  it("does not expose forbidden fields", async () => {
    const response = await server.inject({ method: "GET", url: "/accounts" });
    const body = response.json() as AccountResponse[];

    expectForbiddenFieldsAbsent(body);
  });

  it("keeps the health check unchanged", async () => {
    const response = await server.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok" });
  });
});
