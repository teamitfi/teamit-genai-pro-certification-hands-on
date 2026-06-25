import { describe, expect, it } from "vitest";
import { listAccounts, type Account } from "../src/accounts-data.js";
import { createListAccountsToolResult } from "../mcp/crm-server.js";

const allowedAccountKeys = [
  "contacts",
  "id",
  "industry",
  "name",
  "renewalDate",
].sort();
const allowedContactKeys = ["accountId", "email", "id", "name", "role"].sort();
const forbiddenInvoiceKey = ["invoice", "Amount"].join("");

function parseListAccountsResult(): Account[] {
  const result = createListAccountsToolResult();
  const content = result.content[0];

  if (!content) {
    throw new Error("Expected list_accounts to return text content");
  }

  expect(content.type).toBe("text");

  return JSON.parse(content.text) as Account[];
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

describe("CRM MCP server", () => {
  it("returns the projected seeded accounts from list_accounts", () => {
    expect(parseListAccountsResult()).toEqual(listAccounts());
  });

  it("includes renewal dates so the soonest renewal can be answered", () => {
    const accounts = parseListAccountsResult();
    const datedAccounts = accounts.filter(
      (account): account is Account & { renewalDate: string } =>
        account.renewalDate !== null,
    );
    const soonest = [...datedAccounts].sort((left, right) =>
      left.renewalDate.localeCompare(right.renewalDate),
    )[0];

    expect(soonest).toMatchObject({
      name: "Brahe Maritime Ltd",
      renewalDate: "2026-06-30",
    });
  });

  it("exposes only allowed account and contact fields", () => {
    const accounts = parseListAccountsResult();

    for (const account of accounts) {
      expect(Object.keys(account).sort()).toEqual(allowedAccountKeys);

      for (const contact of account.contacts) {
        expect(Object.keys(contact).sort()).toEqual(allowedContactKeys);
      }
    }
  });

  it("does not expose forbidden fields", () => {
    const keys = collectKeys(parseListAccountsResult());

    expect(keys).not.toContain(forbiddenInvoiceKey);
    expect(keys).not.toContain("value");
  });
});
