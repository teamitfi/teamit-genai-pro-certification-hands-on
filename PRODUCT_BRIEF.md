# Account Intelligence Workspace — Product Brief

## Document Status

* **Version:** 0.1
* **Audience:** AI coding agents, engineers, product designers
* **Primary users:** Account Managers
* **Environment:** Demo / prototype only
* **Data policy:** Synthetic demo data only

---

## 1. Product Summary

Build a lightweight account intelligence workspace for account managers.

This brief is the agent-readable product boundary for the training CRM. For fuller business background, see `MRD.md`.

The system helps account managers answer five operational questions quickly and reliably:

1. Who are our customers?
2. Who should we contact next?
3. Which opportunities are moving?
4. Which renewals are at risk?
5. What changed and can we trust it?

The product is intentionally narrow in scope. It is not a CRM replacement. It is not a generalized AI assistant. It is a focused operational visibility layer over synthetic customer-account data.

This is a small training CRM inspired by common CRM concepts from Salesforce, HubSpot, and Microsoft Dynamics, but intentionally much simpler.

The implementation should optimize for:

* clarity over completeness
* explainability over automation
* trustworthiness over AI novelty
* deterministic behavior over probabilistic behavior

---

## 2. Target User

### Primary Persona: Account Manager

Primary users are account managers at Kielo Digital Oy, a fictional Finnish SME IT consultancy. They manage B2B customer relationships, consulting opportunities, follow-ups, and renewals.

An account manager:

* owns a portfolio of customer accounts
* manages renewals and relationship health
* tracks active opportunities
* coordinates outreach
* needs visibility into recent account changes
* operates under time pressure

The user is not:

* a CRM administrator
* a data analyst
* a sales operations specialist
* a developer

Secondary users are the managing director, delivery leads, and sales operations staff who need shared customer context without turning the product into an enterprise CRM suite.

The UI and workflows must therefore:

* minimize clicks
* avoid configuration complexity
* expose reasoning explicitly
* never hide why something was prioritized

---

## 3. Product Goals

The product should enable account managers to:

### Goal 1 — Understand Customer Portfolio

Quickly browse and inspect customer accounts.

The user must be able to:

* see all accounts
* filter by status
* inspect account health
* view renewals
* view recent activity
* identify ownership

---

### Goal 2 — Prioritize Outreach

Identify who should be contacted next.

The system should surface:

* stale accounts
* accounts with declining activity
* upcoming renewals
* accounts missing recent engagement
* opportunities needing follow-up

Prioritization must always include:

* visible reasoning
* timestamped evidence
* confidence indicators

---

### Goal 3 — Track Opportunity Movement

Show which opportunities are progressing or stalled.

The system should highlight:

* stage changes
* inactivity duration
* probability changes
* value changes
* owner changes

Movement should be easy to compare historically.

---

### Goal 4 — Detect Renewal Risk

Identify renewals likely to require attention.

Signals may include:

* declining engagement
* unresolved support issues
* reduced product usage
* delayed communications
* stalled opportunity activity

Risk indicators must be explainable and inspectable.

---

### Goal 5 — Build Trust in the Data

Users must understand:

* what changed
* when it changed
* where the information came from
* whether the data is trustworthy

Every surfaced insight must include:

* source attribution
* timestamps
* change history
* confidence metadata

No black-box recommendations.

---

## 4. Core Workflows

---

### Workflow A — “Who are our customers?”

#### User Intent

Browse and understand the customer portfolio.

#### Required UI Capabilities

* searchable customer list
* account detail page
* account owner visibility
* renewal date visibility
* customer health indicators
* recent activity timeline

#### Required Data Fields

* customer name
* industry
* account owner
* contract status
* renewal date
* lifecycle stage
* health score
* last contact date

#### Acceptance Evidence

A reviewer can:

* open the customer list
* search for a customer
* open account details
* view timeline activity
* identify renewal date and owner in under 10 seconds

---

### Workflow B — “Who should we contact next?”

#### User Intent

Determine highest-priority outreach targets.

#### Required UI Capabilities

* prioritized account queue
* visible prioritization reasons
* filtering by urgency
* sorting by renewal proximity
* outreach recommendation cards

#### Prioritization Inputs

Possible inputs:

* days since last contact
* renewal proximity
* declining health score
* stalled opportunity
* missing activity
* open support escalation

#### Critical Requirement

Every recommendation must explain:

* why the account appears
* which signals contributed
* when the signals were observed

#### Acceptance Evidence

A reviewer can:

* open prioritized queue
* inspect top recommendation
* identify at least 3 explicit contributing signals
* verify timestamps for each signal

---

### Workflow C — “Which opportunities are moving?”

#### User Intent

Track sales and expansion momentum.

#### Required UI Capabilities

* opportunity pipeline view
* change indicators
* movement timeline
* status deltas
* inactivity warnings

#### Required Signals

* stage progression
* probability changes
* owner changes
* amount changes
* inactivity duration

#### Acceptance Evidence

A reviewer can:

* identify opportunities changed within last 7 days
* inspect before/after values
* identify stalled opportunities
* verify timestamps for each change

---

### Workflow D — “Which renewals are at risk?”

#### User Intent

Find renewals needing intervention.

#### Required UI Capabilities

* renewal risk dashboard
* risk breakdown panel
* renewal timeline
* risk trend indicators

#### Risk Signals

Examples:

* engagement decline
* unresolved tickets
* missing executive sponsor activity
* declining product usage
* low meeting frequency

#### Critical Requirement

Risk scores must never appear as magic outputs.

Each risk indicator must expose:

* contributing factors
* relative weighting
* evidence timestamps

#### Acceptance Evidence

A reviewer can:

* open a risky renewal
* inspect contributing factors
* trace each factor to underlying synthetic events
* verify explainability without external tools

---

### Workflow E — “What changed and can we trust it?”

#### User Intent

Understand data freshness and reliability.

#### Required UI Capabilities

* audit/change log
* field-level change history
* source attribution
* freshness indicators
* confidence indicators

#### Required Behaviors

The system must:

* show timestamps for changes
* identify source systems
* distinguish inferred vs explicit data
* highlight stale information

#### Acceptance Evidence

A reviewer can:

* inspect a changed field
* view previous value
* view updated value
* identify source attribution
* identify timestamp of change

---

## 5. Non-Goals

The following are explicitly out of scope.

---

### Not Salesforce

The system is not:

* a CRM replacement
* a full sales platform
* a configurable enterprise workflow engine
* Salesforce, HubSpot, or Microsoft Dynamics

Do not build:

* quote generation
* forecasting systems
* workflow automation builders
* permission administration systems
* arbitrary custom objects
* marketing automation
* mass email campaigns
* lead scoring
* support ticketing or helpdesk workflows
* invoicing, payments, payroll, ERP, or accounting workflows
* resource planning, time tracking, or HR management

---

### No Vague AI Features

Do not implement:

* generic chatbots
* open-ended copilots
* “Ask AI anything”
* hallucinated recommendations
* opaque scoring systems

Any AI-assisted feature must:

* expose reasoning
* expose evidence
* remain deterministic where possible

---

### No Production Customer Data

The product must never:

* connect to live production systems
* expose real customer data
* store real invoices
* ingest real support conversations

All data must remain synthetic.

---

### No Hidden Integrations

The system must not:

* silently connect external systems
* auto-import unknown data
* depend on hidden APIs

All integrations must be:

* explicit
* mockable
* inspectable
* replaceable

---

## 6. Privacy & Compliance Constraints

The system must enforce strict demo-data privacy behavior even in prototype environments.

### Constraints

#### Constraint A — No Invoice Amounts in UI

Invoice amounts must not appear in the UI.

Allowed:

* payment status
* overdue indicators
* billing health categories

Disallowed:

* raw invoice totals
* line-item financial details

---

#### Constraint B — Synthetic Identities Only

All names, emails, companies, and activities must be synthetic.

No real:

* customer names
* employee names
* support tickets
* contracts

B2B contact details must be treated as personal data. Customer information must stay business-relevant and must not include sensitive personal details or unrelated commercial data.

---

#### Constraint C — Explainable Data Provenance

Every displayed insight must be traceable to:

* a synthetic source event
* a timestamp
* a known transformation rule

---

## 7. Demo Data Assumptions

### Data Source Policy

Only synthetic data is allowed.

All customers, contacts, activities, opportunities, and renewal scenarios are fictional. Demo data should feel plausible for a Finnish IT consultancy but must not describe real customers or real private individuals.

The implementation should include:

* generated accounts
* generated opportunities
* generated renewals
* generated support events
* generated activity logs

---

### Recommended Dataset Shape

#### Accounts

50–200 synthetic accounts

#### Opportunities

2–10 opportunities per account

#### Activity Events

* meetings
* emails
* support interactions
* product usage signals

#### Renewal Records

* renewal date
* health trend
* renewal stage
* risk indicators

---

### Data Quality Expectations

Synthetic data should still exhibit:

* realistic timelines
* contradictory signals
* stale records
* missing data
* noisy activity

The system must demonstrate trust and explainability under imperfect data conditions.

---

## 8. Functional Requirements

## Required Screens

1. Customer list
2. Customer detail view
3. Prioritized outreach queue
4. Opportunity movement dashboard
5. Renewal risk dashboard
6. Change audit log

---

### Required Behaviors

* sortable tables
* searchable entities
* timestamp rendering
* explainability panels
* evidence drill-down
* deterministic filtering

---

### Required System Properties

* mockable backend
* replaceable data adapters
* observable state transitions
* testable business rules

---

## 9. Technical Constraints

### Architecture Preferences

Preferred:

* modular frontend
* typed APIs
* explicit domain models
* event-oriented data history

Avoid:

* tightly coupled services
* hidden state mutation
* implicit derived fields

---

### Explainability Requirement

Every derived value must expose:

* inputs
* transformation logic
* timestamps

This applies especially to:

* risk scores
* prioritization rankings
* health indicators

---

## 10. Definition of Done

A slice is considered complete only if all of the following exist:

### Functional Proof

The workflow operates end-to-end in the UI using synthetic data.

---

### Explainability Proof

A reviewer can inspect:

* why a recommendation exists
* what inputs contributed
* when the inputs changed

---

### Trust Proof

A reviewer can verify:

* source attribution
* timestamps
* change history

---

### Privacy Proof

A reviewer can confirm:

* no production data exists
* no invoice amounts are displayed
* all entities are synthetic

---

### UX Proof

A non-technical reviewer can complete the target workflow without assistance.

---

## 11. Acceptance Evidence Checklist

Before declaring any feature slice complete, demonstrate:

| Requirement                | Evidence                               |
| -------------------------- | -------------------------------------- |
| Synthetic-only data        | Reviewer inspects generated records    |
| Explainable prioritization | Reviewer sees contributing signals     |
| Change visibility          | Reviewer inspects field history        |
| Risk transparency          | Reviewer sees weighted risk factors    |
| No invoice amounts         | Reviewer verifies UI absence           |
| Deterministic behavior     | Same inputs produce same outputs       |
| Source attribution         | Reviewer identifies origin of insights |
| Timestamp visibility       | Reviewer traces event chronology       |

---

## 12. Success Criteria

The product succeeds if account managers can:

* identify priority accounts quickly
* understand why accounts are prioritized
* trust the surfaced information
* inspect changes without ambiguity
* operate without CRM-admin expertise

The product fails if:

* recommendations are opaque
* data provenance is unclear
* the UI resembles a generic CRM
* AI outputs are vague or unverifiable
* production data enters the system
