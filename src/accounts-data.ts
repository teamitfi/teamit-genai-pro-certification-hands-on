import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export type Contact = {
  id: string;
  accountId: string;
  name: string;
  role: string;
  email: string;
};

export type Account = {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: Contact[];
};

const accountsPath = fileURLToPath(
  new URL("../seeds/accounts.json", import.meta.url),
);
const accounts = JSON.parse(readFileSync(accountsPath, "utf-8")) as Account[];

function serializeContact(contact: Contact): Contact {
  return {
    id: contact.id,
    accountId: contact.accountId,
    name: contact.name,
    role: contact.role,
    email: contact.email,
  };
}

function serializeAccount(account: Account): Account {
  return {
    id: account.id,
    name: account.name,
    industry: account.industry,
    renewalDate: account.renewalDate,
    contacts: account.contacts.map(serializeContact),
  };
}

export function listAccounts(): Account[] {
  return accounts.map(serializeAccount);
}

export function findAccountById(id: string): Account | undefined {
  const account = accounts.find((candidate) => candidate.id === id);

  if (!account) {
    return undefined;
  }

  return serializeAccount(account);
}
