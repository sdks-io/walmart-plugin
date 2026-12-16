# FinalPayout

## `GET /v4/payments/final-payout-cases/status` (`getFinalPayoutCaseStatus`)

- **loud**, -/errors: getFinalPayoutCaseStatus is called → 501. **Do:** Do not call getFinalPayoutCaseStatus; final payout cases cannot be read through the API. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `getFinalPayoutCaseStatus.1`)*

## `PUT /v4/payments/final-payout-cases/status` (`updateFinalPayoutCaseStatus`)

- **loud**, auth/-: The access token lacks the disbursements:write scope → outcome not stated. **Do:** Request the disbursements:write scope for the token used on these operations. Also: `initiateFasterPayout`, `configureAutoPayout`. *(spec `spec/walmart-apis.json`; `initiateFasterPayout.1`)*
- **loud**, -/errors: updateFinalPayoutCaseStatus is called → 501. **Do:** Do not call updateFinalPayoutCaseStatus; final payout cases cannot be resolved or closed through the API. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `updateFinalPayoutCaseStatus.1`)*
