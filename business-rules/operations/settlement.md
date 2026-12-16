# Settlement

## `GET /v4/payments/settlement-periods` (`listSettlementPeriods`)

- **silent**, state/lists: listSettlementPeriods is used to find settled report dates → Periods come back with status Open, Closed or Transferred, open periods included. **Do:** Filter out periods whose status is Open and take the report date from endDate. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md`; `listSettlementPeriods.2`)*

## `GET /v4/payments/settlement-details` (`listSettlementDetails`)

- **loud**, auth/-: partnerId is not the authenticated seller's own partner id → outcome not stated. **Do:** Send as partnerId the authenticated seller's own numeric partner id (confirm that it is sellers.getAccount sellerId), never another seller's. Also: `downloadReconciliationReport`, `listReconciliationDates`, `checkDownloadReportByPeriod`, `downloadNewReport`, `downloadOldReport`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md`; `listSettlementDetails.2`)*
- **loud**, other/-: The report date (reportDate, reconciliation-report-id or summary-report-id) is not in MMddyyyy format → outcome not stated. **Do:** Send the report date as MMddyyyy (06172026) to these operations, but as yyyy-MM-dd in the date parameter of checkDownloadReportByPeriod. Also: `downloadReconciliationReport`, `downloadNewReport`, `downloadOldReport`. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md`; `listSettlementDetails.3`)*
- **silent**, -/values: listSettlementDetails returns a nextToken → nextToken is a Base64-encoded offset into the report file. **Do:** Pass nextToken back unchanged; never decode, build or edit it, and never reuse a V3 offset. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md`; `listSettlementDetails.1`)*
- **silent**, -/values: Settlement detail rows are read from listSettlementDetails → Each transaction carries only purchaseOrderId, transactionType, amount and postedDate; fee, commission, tax and item-level columns are not returned. **Do:** Download the full report with downloadNewReport when fee, commission, tax or item-level columns are needed. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md`; `listSettlementDetails.5`)*

## `GET /v4/payments/transactions` (`searchTransactions`)

- **loud**, -/errors: searchTransactions is called → 501. **Do:** Do not call searchTransactions; read settlement transactions with listSettlementDetails instead. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `searchTransactions.1`)*
