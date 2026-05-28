# Product Brief — CRM for Account Managers

## Target user

Account managers responsible for managing customer relationships, tracking opportunities, and monitoring renewals. Not Salesforce power users — this is a focused tool for day-to-day account work.

## Core workflows

The product answers five questions:

1. **Who are our customers?** — View and search accounts with key contact info and account status.
2. **Who should we contact next?** — Surface contacts by last-touch date, open items, or account health signals.
3. **Which opportunities are moving?** — Track pipeline stage and momentum; see what's stalled.
4. **Which renewals are at risk?** — Flag accounts whose renewal date is approaching and whose health score or engagement is low.
5. **What changed and can we trust it?** — Activity timeline showing recent changes to accounts, contacts, and opportunities, with source attribution.

## Non-goals

- **Not Salesforce.** No CPQ, territory management, approval workflows, or enterprise CRM features.
- **No vague AI features.** No "AI insights", "AI scoring", or "AI recommendations" without a concrete, testable specification.
- **No production customer data.** All data is synthetic. No real account names, real contacts, or real financial figures.
- **No hidden integrations.** Every data source and MCP tool must appear in the repo config and be reviewable in the diff.
- **No write tools on external systems.** The CRM does not push data to any external system in these labs.

## Privacy constraints

- Invoice amounts must not appear in the UI. `invoiceAmount` is a forbidden field — do not surface it in any route response or frontend component.
- Contact personal details (e.g., personal email, phone) are not stored or displayed beyond what is needed for account-manager workflow.

## Demo-data assumptions

- All seed data under `seeds/` is synthetic. It has no relation to any real company or person.
- Seed data is safe to commit, share, and regenerate. Never replace it with real customer data.

## Acceptance evidence

A slice is done when:

1. The relevant test in `tests/` passes (`npm test`).
2. The route or UI matches the field list in `DOMAIN_MODEL.md` — no extra fields, no forbidden fields.
3. The `crm-reviewer` Skill returns `accept` (or `revise` with findings addressed).
4. No `invoiceAmount` or other forbidden field appears in any API response or UI render.
