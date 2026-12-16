# Disputes

## `GET /v4/payments/disputes/eligibility` (`checkDisputeEligibility`)

- **loud**, -/errors: checkDisputeEligibility is called → 501. **Do:** Do not call checkDisputeEligibility; dispute eligibility cannot be checked through the V4 API. **Conflict:** marketplace-v3-to-v4-api-mapping.mdx and payments.mdx present dispute eligibility as available in V4; the definition, conventions.md, new-in-v4.md and no-v4-equivalent.md say checkDisputeEligibility always returns 501. The record follows the definition. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/no-v4-equivalent.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/marketplace-v3-to-v4-api-mapping.mdx`; `checkDisputeEligibility.1`)*
