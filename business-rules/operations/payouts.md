# Payouts

## `POST /v4/payments/payouts` (`initiateFasterPayout`)

- **loud**, auth/-: The access token lacks the disbursements:write scope → outcome not stated. **Do:** Request the disbursements:write scope for the token used on these operations. Also: `configureAutoPayout`, `updateFinalPayoutCaseStatus`. *(spec `spec/walmart-apis.json`; `initiateFasterPayout.1`)*
- **loud**, -/errors: initiateFasterPayout is called → 501. **Do:** Do not call initiateFasterPayout; an on-demand payout cannot be started through the API. **Conflict:** payments.mdx presents getFasterPayoutEligibility then initiateFasterPayout as a working flow; the definition, conventions.md and new-in-v4.md say initiateFasterPayout always returns 501. The record follows the definition. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; docs `content/payments-and-reports/payments.mdx`; `initiateFasterPayout.2`)*

## `PUT /v4/payments/payout-settings` (`configureAutoPayout`)

- **loud**, -/errors: configureAutoPayout is called → 501. **Do:** Do not call configureAutoPayout; change automatic payouts outside the API. **Conflict:** payments.mdx lists configureAutoPayout to turn automatic payouts on or off; the definition, conventions.md and new-in-v4.md say it always returns 501. The record follows the definition. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; docs `content/payments-and-reports/payments.mdx`; `configureAutoPayout.1`)*
- **loud**, auth/-: The access token lacks the disbursements:write scope → outcome not stated. **Do:** Request the disbursements:write scope for the token used on these operations. Also: `initiateFasterPayout`, `updateFinalPayoutCaseStatus`. *(spec `spec/walmart-apis.json`; `initiateFasterPayout.1`)*
