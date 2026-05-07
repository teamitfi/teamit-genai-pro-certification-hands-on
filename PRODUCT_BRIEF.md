# Product Brief

## Target User

Account managers who own customer relationships, pipeline follow-up, renewal risk, and day-to-day account hygiene. They need a focused CRM demo that helps them quickly understand account status, prioritize outreach, and trust the data shown in the interface.

## Core Workflows

The product should help account managers answer five practical questions:

1. Who are our customers?
2. Who should we contact next?
3. Which opportunities are moving?
4. Which renewals are at risk?
5. What changed, and can we trust it?

## Non-Goals

This demo is intentionally narrow.

1. Not Salesforce.
2. No vague AI features.
3. No production customer data.
4. No hidden integrations.
5. No full CRM platform scope beyond the workflows above.

## Privacy Constraints

The UI must only show fields needed for the account-manager workflows. Sensitive or unnecessary financial details must be excluded; for example, invoice amounts must not appear in the UI.

## Demo-Data Assumptions

All data is synthetic only. Demo accounts, contacts, opportunities, activities, renewals, notes, and audit-style changes must be invented for the certification lab and must not be copied from production systems or real customers.

## Acceptance Evidence

Before declaring a slice done, show concrete proof that it works and stays within scope:

1. The relevant user workflow can be demonstrated end to end.
2. Tests, checks, or build commands requested for the slice have passed, or any failures are documented with cause and next action.
3. The UI does not expose forbidden or unnecessary sensitive fields.
4. The slice uses only synthetic demo data.
5. The implemented behavior matches the agreed product brief and any applicable done criteria.
