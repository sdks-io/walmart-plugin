# Finances

## `GET /v4/payments/finances/financial-event-groups` (`listFinancialEventGroups`)

- **loud**, -/errors: listFinancialEventGroups is called → 501. **Do:** Do not call listFinancialEventGroups; financial event groups cannot be read through the API. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `listFinancialEventGroups.1`)*

## `GET /v4/payments/finances/financial-event-groups/{event-group-id}/financial-events` (`listFinancialEventsByGroupId`)

- **loud**, -/errors: listFinancialEventsByGroupId is called → 501. **Do:** Do not call listFinancialEventsByGroupId; no event group maps to a set of financial events. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `listFinancialEventsByGroupId.1`)*

## `GET /v4/payments/finances/financial-events` (`listFinancialEvents`)

- **loud**, other/errors: The request sends PostedAfter, PostedBefore or NextToken → 400. **Do:** Call listFinancialEvents without PostedAfter, PostedBefore and NextToken, and filter by date client-side. **Conflict:** conventions.md says listFinancialEvents ignores PostedAfter/PostedBefore; the definition says supplying them returns 400. The record follows the definition. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `listFinancialEvents.1`)*
- **silent**, -/lists: listFinancialEvents is called with or without MaxResultsPerPage → MaxResultsPerPage is ignored and all results come back in a single page. **Do:** Expect every financial event in one response and do not page. *(spec `spec/walmart-apis.json`; `listFinancialEvents.2`)*

## `GET /v4/payments/finances/orders/{order-id}/financial-events` (`listFinancialEventsByOrderId`)

- **loud**, other/errors: The request sends NextToken → 400. **Do:** Never send NextToken to listFinancialEventsByOrderId. *(spec `spec/walmart-apis.json`; `listFinancialEventsByOrderId.1`)*
- **loud**, auth/-: The order does not belong to the authenticated seller → outcome not stated. **Do:** Request financial events only for order numbers of the authenticated seller's own orders. *(spec `spec/walmart-apis.json`; `listFinancialEventsByOrderId.4`)*
- **loud**, other/-: order-id is not numeric or is longer than 50 digits → outcome not stated. **Do:** Send the Walmart order number as order-id, digits only, 1 to 50 of them. *(spec `spec/walmart-apis.json`; `listFinancialEventsByOrderId.5`)*
- **silent**, -/lists: listFinancialEventsByOrderId is called with or without MaxResultsPerPage → MaxResultsPerPage is ignored and all commission entries come back in one page. **Do:** Expect every commission entry for the order in one response and do not page. *(spec `spec/walmart-apis.json`; `listFinancialEventsByOrderId.2`)*
- **silent**, -/values: Financial events are read for an order → Only commission charges are returned; refunds, fees and adjustments are absent. **Do:** Do not treat listFinancialEventsByOrderId as the full financial record of an order; take refunds, fees and adjustments from the settlement reports. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `listFinancialEventsByOrderId.3`)*
