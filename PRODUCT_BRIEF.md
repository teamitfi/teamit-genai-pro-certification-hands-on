# Product Brief

> **Agent-readable contract.** Every skill, sub-agent, and session must treat this file as the authoritative boundary document. Do not implement anything that contradicts it.

---

## Target User

**Account managers** at a B2B software or services company. They manage a portfolio of existing customer accounts, track renewals, and identify upsell opportunities. They are not developers. They do not configure CRM pipelines. They need fast, trustworthy answers during a 30-minute customer prep or pipeline review.

---

## Core Workflows

The product answers exactly five questions. No others are in scope.

1. **Who are our customers?** — Browse and search account and contact records. Filter by segment, region, or owner.
2. **Who should we contact next?** — Surface contacts and accounts with no recent activity, overdue follow-ups, or approaching renewal dates.
3. **Which opportunities are moving?** — Show pipeline with stage, age, and recent signal. Flag deals that have gone stale.
4. **Which renewals are at risk?** — Highlight renewals within 90 days where health score is low or activity has dropped.
5. **What changed and can we trust it?** — Display a structured changelog of edits to records with actor, timestamp, and field-level diff. Trust signals must be human-readable, not opaque scores.

---

## Non-Goals

These are hard boundaries. Do not implement, suggest, or stub any of the following.

- **Not Salesforce.** Do not replicate Salesforce features, workflows, or UI patterns. This is a focused internal tool, not a general CRM.
- **No vague AI features.** No "AI-powered insights," no unexplained recommendations, no black-box scoring. Every AI output must be traceable to a data source shown in the UI.
- **No production customer data.** All development and demo environments use synthetic data only. Real customer names, emails, contracts, or financials must never enter the codebase, fixtures, or prompts.
- **No hidden integrations.** Every external system connected (e.g., email, calendar, billing) must be explicitly listed in this brief. Integrations not listed here are out of scope.
- **No admin or settings surfaces.** Role management, user provisioning, and configuration UIs are out of scope.
- **No reporting or dashboards.** Aggregated charts, exports, and BI-style views are out of scope.

---

## Privacy Constraints

- **Invoice amounts must not appear in the UI.** Renewal value and contract size are stored in the data model for internal logic (e.g., risk scoring) but must not be rendered in any view accessible to account managers.
- **Contact personal data** (personal email, phone number) must be masked by default and only revealed on explicit user action with a logged audit event.
- **AI prompts must not include PII.** When passing record data to an LLM, strip or pseudonymize names, emails, and company identifiers before sending.

---

## Demo-Data Assumptions

- All data is **synthetic and fictional**. Company names, contact names, and deal values are generated; they do not correspond to any real entity.
- Seed data covers: 20 accounts, 60 contacts, 15 open opportunities, 8 upcoming renewals (mix of healthy and at-risk), and 30 days of simulated activity history.
- Fixtures live in a dedicated `fixtures/` or `seeds/` directory and are checked into version control.
- No fixture file may reference real domain names (e.g., `@gmail.com`, `@apple.com`). Use `@example.com` or generated domains.

---

## Acceptance Evidence

A slice is not done until the following evidence exists and has been reviewed:

1. **Working UI path** — a screen recording or screenshot showing the complete user journey for the workflow delivered in the slice.
2. **Seed data visible** — the UI renders synthetic fixture data correctly; no empty states, no hardcoded strings.
3. **No console errors** — browser console and server logs are clean during the demo path.
4. **AI outputs are traceable** — any AI-generated text in the UI links to or cites the source record(s) it was derived from.
5. **Privacy constraints verified** — invoice amounts and masked fields are confirmed absent from rendered HTML and API responses.
6. **Tests pass** — all existing tests green; new slice has at least one test covering the happy path.
7. **HANDOFF.md updated** — documents what was completed, what was deferred, and the recommended next slice.