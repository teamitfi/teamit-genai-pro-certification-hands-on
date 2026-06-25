# Product Brief

## Product Boundary

This repo is a small CRM for account managers. It helps an account manager understand their book of business, decide what to do next, and verify that CRM changes are trustworthy.

The product is intentionally narrow. Build only the CRM workflows described here and in `BUILD_PLAN.md`, using only fields defined in `DOMAIN_MODEL.md`.

## Target User

The primary user is an account manager who owns existing customer relationships and needs a fast, reliable view of:

- customers and their contacts
- recent relationship activity
- open opportunities
- upcoming renewals
- evidence that the data shown by the CRM is synthetic, scoped, and trustworthy

## Core Workflows

Every feature should support at least one of these questions:

1. Who are our customers?
2. Who should we contact next?
3. Which opportunities are moving?
4. Which renewals are at risk?
5. What changed, and can we trust it?

The first implementation slice is accounts and contacts. Later slices may add opportunity pipeline, activity timeline, renewal-risk dashboard, and handoff/review evidence in the order listed in `BUILD_PLAN.md`.

## Non-Goals

- Not Salesforce. Do not build a general-purpose CRM platform.
- No vague AI features. Do not add summarization, scoring, recommendations, chat, enrichment, or autonomous actions unless a later lab explicitly defines them.
- No production customer data. Do not import, paste, store, or display real customer, contact, invoice, opportunity, or activity data.
- No hidden integrations. Do not connect to email, calendar, billing, ERP, data warehouse, CRM, analytics, or third-party APIs unless a later lab explicitly adds an integration.
- No authentication, authorization, tenant management, billing, admin console, or user settings for day one.
- No writes from read-only slices. The renewal-risk dashboard is read-only by design.

## Privacy Constraints

- Demo data must be synthetic only. `seeds/` is the only allowed data source.
- Forbidden fields named in `DOMAIN_MODEL.md` must not appear in API responses, UI, tests, screenshots, fixtures, or generated examples.
- `Opportunity.value` is internal sales-ops data and must not be exposed through API responses or UI.
- `invoiceAmount` is not part of this CRM. Any code, fixture, UI, or API contract that introduces `invoiceAmount` is a privacy violation.
- Contact emails must be fake work emails from synthetic fixtures, never real personal or customer emails.

## Demo-Data Assumptions

- All accounts, contacts, opportunities, activities, and renewal dates are fictional.
- Seed files under `seeds/` may be extended, but they must stay synthetic and must follow `DOMAIN_MODEL.md`.
- Synthetic records should be realistic enough to exercise workflows, empty states, boundary dates, and review evidence.
- Tests and examples must use the same synthetic-data rule as runtime data.

## Acceptance Evidence

Before declaring a slice done, show evidence that the slice stayed inside this product boundary:

- passing relevant tests, including `npm test` when code changes
- passing lint/type checks when the repo provides them
- API output, UI screenshot, or reviewer notes proving the implemented workflow answers the intended core question
- confirmation that no forbidden fields or production data were introduced
- confirmation that new fields, if any, were added to `DOMAIN_MODEL.md` before code used them

For the first accounts-and-contacts slice, a client-signoff acceptance criterion is: an account manager can list seeded accounts, open one account, and see only its synthetic contacts without any opportunity value, invoice amount, or production customer data.
