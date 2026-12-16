---
title: "Walmart V3 → V4: Payment and settlement reports"
---

# Payment and settlement reports: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Reconciliation ("recon") reports and settlement dates. The V4 spec says outright which V3 endpoint each V4
operation wraps, so these mappings are firm.

- V4 payment calls need a **`partnerId`** query parameter (numeric seller/partner id) that V3 took from the token.
  The spec doesn't say where to get it. `sellers.getAccount.sellerId` is the likely source; confirm it (BC-PAY-01).
- Report ids in V4 paths (`summary-report-id`, `reconciliation-report-id`) are **the report date in `MMddyyyy`**,
  the same value V3 passed as `reportDate`.
- Several V4 payments operations always return 501 or are best-effort. They are listed in
  [conventions.md §10](conventions.md#10-operations-the-guide-never-targets). Don't migrate to them.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/report/reconreport/reconFile` <br>`getReconReport` | `GET /v4/payments/reports/summary-reports/legacy/{summary-report-id}` (`downloadOldReport`) | direct | high | [BC-PAY-01](#bc-pay-01), [BC-PAY-04](#bc-pay-04) |
| `GET /v3/report/reconreport/reconFile?reportVersion=v1` <br>`getReconReportV1` | `GET /v4/payments/reports/summary-reports/new/{summary-report-id}` (`downloadNewReport`) | direct | high | [BC-PAY-01](#bc-pay-01), [BC-PAY-04](#bc-pay-04) |
| `GET /v3/report/reconreport/reconFileJson` <br>`getAvailableV1ReconReportAsJson` | `GET /v4/payments/settlement-details` (`listSettlementDetails`) | direct | medium | [BC-PAY-01](#bc-pay-01), [BC-PAY-02](#bc-pay-02), [BC-PAY-04](#bc-pay-04) |
| `GET /v3/report/reconreport/availableReconFiles` <br>`getAvailableReconReportDates` | `GET /v4/payments/reports/reconciliation/date-list` (`listReconciliationDates`) | direct | high | [BC-PAY-01](#bc-pay-01) |
| `GET /v3/report/reconreport/availableReconFiles?reportVersion=v1` <br>`getAvailableV1ReconReportDates` | `GET /v4/payments/settlement-periods` (`listSettlementPeriods`) | direct | high | [BC-PAY-03](#bc-pay-03), [BC-PAY-04](#bc-pay-04) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/report/payment/statement` <br>`getPartnerStatement` | No payment statement report in the V4 spec. | `listSettlementDetails`: Walmart's draft portal mapping lists this, marked 'to be confirmed'. |
| `GET /v3/report/payment/performance` <br>`getPartnerPerformance` | No performance report in this API in V4. | — |
| `GET /v3/settings/entitymatchprofile` <br>`getEntityMatch` | No entity-match profile API in V4. | — |
| `GET /v1/settings/gettaxformprofile` <br>`getTaxForms` | No tax-form API in V4. | `getAnnualStatementOpts`: Annual statement opt-in only; not tax forms. |
| `GET /v1/settings/downloadtaxformprofile` <br>`downloadTaxForm` | No tax-form API in V4. | — |

## `getReconReport`: `GET /v3/report/reconreport/reconFile`

- **V4:** `GET /v4/payments/reports/summary-reports/legacy/{summary-report-id}`, operation `downloadOldReport` (outbound-payments). SDK: TS `client.reports.downloadOldReport` · Py `client.reports.download_old_report` · C# `client.Reports.DownloadOldReport`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-PAY-01](#bc-pay-01), [BC-PAY-04](#bc-pay-04)

The V4 spec says this V4 operation wraps exactly this V3 endpoint. Walmart's draft portal mapping names downloadReconciliationReport instead (BC-PAY-04).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportDate` | `summary-report-id` | Same MMddyyyy value, now in the path. |
| *(new)* | `partnerId` | [BC-PAY-01](#bc-pay-01) |

## `getReconReportV1`: `GET /v3/report/reconreport/reconFile?reportVersion=v1`

- **V4:** `GET /v4/payments/reports/summary-reports/new/{summary-report-id}`, operation `downloadNewReport` (outbound-payments). SDK: TS `client.reports.downloadNewReport` · Py `client.reports.download_new_report` · C# `client.Reports.DownloadNewReport`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-PAY-01](#bc-pay-01), [BC-PAY-04](#bc-pay-04)

The V4 spec says this V4 operation wraps exactly this V3 endpoint. Walmart's draft portal mapping names downloadReconciliationReport instead (BC-PAY-04).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportDate` | `summary-report-id` |  |
| `reportVersion` | **none** | Implied by the operation (new = v1). |
| *(new)* | `partnerId` | [BC-PAY-01](#bc-pay-01) |

## `getAvailableV1ReconReportAsJson`: `GET /v3/report/reconreport/reconFileJson`

- **V4:** `GET /v4/payments/settlement-details`, operation `listSettlementDetails` (outbound-payments). SDK: TS `client.settlement.listSettlementDetails` · Py `client.settlement.list_settlement_details` · C# `client.Settlement.ListSettlementDetails`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-PAY-01](#bc-pay-01), [BC-PAY-02](#bc-pay-02), [BC-PAY-04](#bc-pay-04)

The V4 spec says this V4 operation wraps exactly this V3 endpoint. Walmart's draft portal mapping names downloadReconciliationReport (marked 'to be confirmed') instead (BC-PAY-04).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportDate` | `reportDate` |  |
| `noOfRecords` | `pageSize` |  |
| `offset` | `nextToken` | opaque token (see conventions) |
| *(new)* | `partnerId` | [BC-PAY-01](#bc-pay-01) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `nextOffset` | `nextToken` | opaque token (see conventions) |
| `totalRecords` | `totalRecords` |  |
| `reportData[]` | `transactions[]` | [BC-PAY-02](#bc-pay-02) |
| `description` | **none** | Not returned. |

## `getAvailableReconReportDates`: `GET /v3/report/reconreport/availableReconFiles`

- **V4:** `GET /v4/payments/reports/reconciliation/date-list`, operation `listReconciliationDates` (outbound-payments). SDK: TS `client.reconciliation.listReconciliationDates` · Py `client.reconciliation.list_reconciliation_dates` · C# `client.Reconciliation.ListReconciliationDates`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-PAY-01](#bc-pay-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| *(new)* | `partnerId` | [BC-PAY-01](#bc-pay-01) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `availableApReportDates` | `availableDates` |  |
| *(new)* | `isLegacyReportPresent` | New: which formats exist for the dates. |

## `getAvailableV1ReconReportDates`: `GET /v3/report/reconreport/availableReconFiles?reportVersion=v1`

- **V4:** `GET /v4/payments/settlement-periods`, operation `listSettlementPeriods` (outbound-payments). SDK: TS `client.settlement.listSettlementPeriods` · Py `client.settlement.list_settlement_periods` · C# `client.Settlement.ListSettlementPeriods`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-PAY-03](#bc-pay-03), [BC-PAY-04](#bc-pay-04)

The V4 spec says this V4 operation wraps exactly this V3 endpoint. Walmart's draft portal mapping names listReconciliationDates instead (BC-PAY-04).

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `availableApReportDates` | `periods[].endDate` | confidence: medium; [BC-PAY-03](#bc-pay-03) |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-PAY-01

**Payments calls need an explicit partnerId** — ℹ️ changed

- **V3:** Seller identified by the token.
- **V4:** partnerId (numeric) is a required query parameter on payment report operations; the spec doesn't name its source.
- **Impact:** Calls fail with 400 until a partnerId is supplied; sending the wrong id is an IDOR risk the API rejects.
- **Agent action:** Raise it; confirm whether sellers.getAccount.sellerId is the partnerId.

### BC-PAY-02

**Settlement JSON rows are reduced to four fields** — ⚠️ lossy

- **V3:** reconFileJson returns every recon-report column per row (free-form map).
- **V4:** transactions[] has purchaseOrderId, transactionType, amount (Money), postedDate.
- **Impact:** Fee, commission, tax and item-level reconciliation from the JSON stops working; the ZIP downloads still carry the full report.
- **Agent action:** Raise it. Suggest switching to downloadNewReport (full file) if more columns are needed.

### BC-PAY-03

**Settlement dates become settlement periods** — ℹ️ changed

- **V3:** A flat list of available report dates.
- **V4:** periods[] with periodId, startDate, endDate, status (Open|Closed|Transferred), paged.
- **Impact:** The date list must be derived (endDate is the closest match) and open periods filtered out.
- **Agent action:** Raise it as informational; confirm which date identifies a report.

### BC-PAY-04

**Recon-report mapping differs between the V4 spec and Walmart's draft portal mapping** — ℹ️ changed

- **V3:** getReconReport, getReconReportV1, getAvailableV1ReconReportAsJson, getAvailableV1ReconReportDates.
- **V4:** The V4 spec descriptions say downloadOldReport, downloadNewReport, listSettlementDetails and listSettlementPeriods wrap these exact V3 endpoints; the draft portal mapping points to downloadReconciliationReport / listReconciliationDates.
- **Impact:** Picking the wrong operation returns a different report format or storage source.
- **Agent action:** Raise it. Follow the V4 spec mapping unless the user says otherwise.

