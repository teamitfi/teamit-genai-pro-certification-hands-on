# Product Brief

This brief is the agent-readable product boundary for the training CRM. For fuller business background, see `MRD.md`.

## Target user

Primary users are account managers at Kielo Digital Oy, a fictional Finnish SME IT consultancy. They manage B2B customer relationships, consulting opportunities, follow-ups, and renewals.

Secondary users are the managing director, delivery leads, and sales operations staff who need shared customer context without turning the product into an enterprise CRM suite.

## Core workflows

The CRM helps users answer five questions:

1. **Who are our customers?** - Accounts view that lists accounts with their embedded contacts. Gives clear information on who the account belongs to and who to contact.
2. **Who should we contact next?** - Activity view that lists accounts in a reverse order of contact date. Gives easy access to given accounts contact list. 
3. **Which opportunities are moving?** - Opportunity view that groups opportunities based on their state. Possible states for a given opportunity are: Potential, Active, Stuck, Closed/Won or Closed/Lost.
4. **Which renewals are at risk?** -  Renewal view that lists currently active accounts in two groups. First group has accounts that have a renewal date is closer than 30 days and the second group has accounts that have a renewal date between 60 and 31 days from current date.
5. **What changed, and can we trust it?** - Each account should have its own activity timeline view that lists all activity for that account and the user responsible for the activity

## Non-goals

Explicitly not in scope:

These are out of scope, do not implement these features, do not design these features. 
- **Not SalesForce** - This is not enterprise level software. No scalability to large organizations. No custom workflows. No extensive data analytics
- **No vague AI features.** - AI is used to build this software, AI is not a feature of this software. No model should be used for running this CRM
- **No production customer data.** - This sofware shall not under any circumstances accept data from a production system. All data must be generated. 
- **No hidden external integrations.** - No connection to any external system unless explicitly indicated by a later prompt. Even when indicated by a later prompt, this needs to be double checked.

## Privacy constraints

1. Use synthetic data only.
2. Treat B2B contact details as personal data.
3. Keep customer information business-relevant.
4. Do not expose invoice amounts in the UI or user-facing responses.
5. Do not introduce sensitive personal details or unrelated commercial data.

## Demo-data assumptions

1. All test data is syntethic.

## Acceptance evidence

1. All test pass - `npm tests` exists with 0.