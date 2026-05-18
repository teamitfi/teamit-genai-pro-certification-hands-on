import accountsSeed from "../seeds/accounts.json" with { type: "json" };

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

export type ContactResponse = {
  id: string;
  accountId: string;
  name: string;
  role: string;
  email: string;
};

export type AccountResponse = {
  id: string;
  name: string;
  industry: string;
  renewalDate: string | null;
  contacts: ContactResponse[];
};

const seedAccounts = accountsSeed as SeedAccount[];

export function listAccounts(): AccountResponse[] {
  return seedAccounts.map((account) => ({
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
}
