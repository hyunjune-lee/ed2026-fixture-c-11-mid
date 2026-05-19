# Portfolio Desk Lite

Portfolio Desk Lite is a partial hackathon submission for the investment
portfolio topic. It demonstrates the core CRUD loop but leaves several close
and audit workflows unfinished.

## Run

```bash
npm install
npm run demo
```

## Scope

Implemented:

- Company, investor, position, and transaction types.
- Create/list/update/delete transaction functions.
- Forms for `PAID_IN_CAPITAL`, `SECONDARY_TRANSFER`, and `RCPS_ISSUANCE`.
- Dashboard totals by company.
- Basic NEON amount comparison against seed data.

Not implemented:

- Real SSO or permission checks.
- DART API integration.
- Month-end LLM summary.
- Persistent DB migrations.
- Audit/change history.
- Full RCPS, liquidation, and rights-offering invariants.

## Impact

The prototype reduces some manual spreadsheet entry by moving transaction input
to a shared app. We estimate this could save a few hours per month for one team,
but we did not validate the estimate with all 17 owners.
