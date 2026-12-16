---
title: "Walmart V3 → V4: On-request reports and report schedules"
---

# On-request reports and report schedules: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

The V4 report lifecycle is: `createReport` (202, `reportId`) → poll `getReport` until `processingStatus` is
`DONE` (or `CANCELLED`/`FATAL`) → read `reportDocumentId` → `getReportDocument` → download the
**pre-signed `url`**, which may be **GZIP-compressed** (`compressionAlgorithm`). Don't log the URL.

V3 used a `requestId` for both status and download. V4 has two ids: `reportId` (status) and `reportDocumentId` (download).
Every V3 report type keeps its name in V4 except `API_traffic_report`, which is now `API_TRAFFIC_REPORT`.

The WFS inventory log (V3 `GET /v3/fulfillment/inventory-log`) becomes report type `WFS_INVENTORY_LOG` and is covered here.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/reports/reportRequests` <br>`generateReport` | `POST /v4/reports` (`createReport`) | direct | high | [BC-RPT-01](#bc-rpt-01) |
| `GET /v3/reports/reportRequests` <br>`getRequestsStatus` | `GET /v4/reports` (`getReports`) | direct | high | [BC-RPT-01](#bc-rpt-01) |
| `GET /v3/reports/reportRequests/{requestId}` <br>`getSingleRequestStatus` | `GET /v4/reports/{report-id}` (`getReport`) | direct | high | [BC-RPT-01](#bc-rpt-01) |
| `GET /v3/reports/downloadReport` <br>`downloadReport` | `GET /v4/reports/documents/{document-id}` (`getReportDocument`) | direct | high | [BC-RPT-01](#bc-rpt-01), [BC-RPT-03](#bc-rpt-03) |
| `POST /v3/reports/schedules` <br>`POST /v3/reports/schedules` | `POST /v4/reports/report-schedules` (`createReportSchedule`) | direct | high | [BC-RPT-01](#bc-rpt-01), [BC-RPT-02](#bc-rpt-02) |
| `GET /v3/reports/schedules` <br>`GET /v3/reports/schedules` | `GET /v4/reports/report-schedules` (`getReportSchedules`) | direct | high | [BC-RPT-02](#bc-rpt-02) |
| `GET /v3/reports/schedules/{scheduleId}` <br>`GET /v3/reports/schedules/{scheduleId}` | `GET /v4/reports/report-schedules/{schedule-id}` (`getReportSchedule`) | direct | high | [BC-RPT-01](#bc-rpt-01), [BC-RPT-02](#bc-rpt-02) |
| `PUT /v3/reports/schedules/{scheduleId}` <br>`PUT /v3/reports/schedules/{scheduleId}` | `DELETE /v4/reports/report-schedules/{schedule-id}` (`cancelReportSchedule`)<br>`POST /v4/reports/report-schedules` (`createReportSchedule`) | workflow | medium | [BC-RPT-04](#bc-rpt-04) |
| `DELETE /v3/reports/schedules/{scheduleId}` <br>`DELETE /v3/reports/schedules/{scheduleId}` | `DELETE /v4/reports/report-schedules/{schedule-id}` (`cancelReportSchedule`) | direct | high | — |
| `GET /v3/fulfillment/inventory-log` <br>`getWFSInventoryLog` | `POST /v4/reports` (`createReport`)<br>`GET /v4/reports/{report-id}` (`getReport`)<br>`GET /v4/reports/documents/{document-id}` (`getReportDocument`) | workflow | medium | [BC-RPT-05](#bc-rpt-05) |

## `generateReport`: `POST /v3/reports/reportRequests`

- **V4:** `POST /v4/reports`, operation `createReport` (reports). SDK: TS `client.reports.createReport` · Py `client.reports.create_report` · C# `client.Reports.CreateReport`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportType` | **none** | values: [reportType](#value-reporttype); Moves into the body: reportType. |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| *(new)* | `reportType` | values: [reportType](#value-reporttype); From the V3 reportType query param. |
| `dataStartTime` | `dataStartTime` | V4 is a date-time; send ISO-8601 UTC. |
| `dataEndTime` | `dataEndTime` |  |
| `rowFilters` | `reportOptions` | confidence: low; [BC-RPT-01](#bc-rpt-01) |
| `excludeColumns` | `reportOptions` | confidence: low; [BC-RPT-01](#bc-rpt-01) |
| `dateGranularity` | `reportOptions` | confidence: low; [BC-RPT-01](#bc-rpt-01) |
| *(new)* | `marketplaceIds` | Optional; send the token's market. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `requestId` | `reportId` | V4 returns 202 with reportId only. |
| `requestStatus` | **none** | Call getReport. |
| `requestSubmissionDate` | **none** | getReport.createdTime |
| `reportType` | **none** | Echo; not returned. |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `payload` | **none** | Echo of the request; not returned. |

## `getRequestsStatus`: `GET /v3/reports/reportRequests`

- **V4:** `GET /v4/reports`, operation `getReports` (reports). SDK: TS `client.reports.getReports` · Py `client.reports.get_reports` · C# `client.Reports.GetReports`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportType` | `reportTypes` | values: [reportType](#value-reporttype) |
| `requestStatus` | `processingStatuses` | values: [requestStatus](#value-requeststatus) |
| `requestSubmissionStartDate` | `createdSince` |  |
| `requestSubmissionEndDate` | `createdUntil` |  |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `src` | **none** | No filter by origin (API / Seller Center / scheduler); reports[].reportScheduleId marks scheduled ones. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `nextCursor` | `nextToken` | opaque token (see conventions) |
| `totalCount` | **none** | Not returned. |
| `page` | **none** | Token paging. |
| `limit` | **none** | Not returned. |
| `requests[]` | `reports[]` |  | Fields: see [field set `report_status`](#fields-report-status) below, relative to these roots.
| `requests[].src` | `reports[].reportScheduleId` | confidence: low; Set only for scheduled reports. |

## `getSingleRequestStatus`: `GET /v3/reports/reportRequests/{requestId}`

- **V4:** `GET /v4/reports/{report-id}`, operation `getReport` (reports). SDK: TS `client.reports.getReport` · Py `client.reports.get_report` · C# `client.Reports.GetReport`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `requestId` | `report-id` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | — |  | Fields: see [field set `report_status`](#fields-report-status) below, relative to these roots.

## `downloadReport`: `GET /v3/reports/downloadReport`

- **V4:** `GET /v4/reports/documents/{document-id}`, operation `getReportDocument` (reports). SDK: TS `client.reports.getReportDocument` · Py `client.reports.get_report_document` · C# `client.Reports.GetReportDocument`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01), [BC-RPT-03](#bc-rpt-03)

Two steps: getReport(reportId).reportDocumentId → getReportDocument(document-id).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `requestId` | `document-id` | see note; Not the same id: take reportDocumentId from getReport. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `downloadURL` | `url` |  |
| `downloadURLExpirationTime` | **none** | Not given. Download right away and re-request the document if the URL expires. |
| `requestId` | `reportDocumentId` |  |
| *(new)* | `compressionAlgorithm` | [BC-RPT-03](#bc-rpt-03) |
| `requestStatus` | **none** | From getReport. |
| `reportType` | **none** | From getReport. |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `requestSubmissionDate` | **none** | From getReport.createdTime. |
| `reportGenerationDate` | **none** | From getReport.processingEndTime. |

## `POST /v3/reports/schedules`: `POST /v3/reports/schedules`

- **V4:** `POST /v4/reports/report-schedules`, operation `createReportSchedule` (reports). SDK: TS `client.reportSchedules.createReportSchedule` · Py `client.report_schedules.create_report_schedule` · C# `client.ReportSchedules.CreateReportSchedule`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01), [BC-RPT-02](#bc-rpt-02)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportType` | **none** | values: [reportType](#value-reporttype); Moves into the body. |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| *(new)* | `reportType` | values: [reportType](#value-reporttype) |
| `frequency` | `period` | values: [frequency](#value-frequency); [BC-RPT-02](#bc-rpt-02) |
| `repeatsEvery` | `period` | see note; [BC-RPT-02](#bc-rpt-02); Fold into the ISO-8601 period (e.g. DAILY ×2 → P2D) only if the result is in the allowed list. |
| `hour` | `nextReportCreationTime` | see note; confidence: low; [BC-RPT-02](#bc-rpt-02) |
| `dayOfMonth` | **none** | [BC-RPT-02](#bc-rpt-02) |
| `dayOfWeek` | `nextReportCreationTime` | see note; confidence: low; [BC-RPT-02](#bc-rpt-02) |
| `monthOfYear` | **none** | [BC-RPT-02](#bc-rpt-02) |
| `scheduleStartDate` | `nextReportCreationTime` | confidence: medium |
| `filters` | `reportOptions` | confidence: low; [BC-RPT-01](#bc-rpt-01) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `scheduleId` | `reportScheduleId` |  |
| `nextScheduledTime` | **none** | Call getReportSchedule. |
| `reportSummary` | **none** | Not returned. |

## `GET /v3/reports/schedules`: `GET /v3/reports/schedules`

- **V4:** `GET /v4/reports/report-schedules`, operation `getReportSchedules` (reports). SDK: TS `client.reportSchedules.getReportSchedules` · Py `client.report_schedules.get_report_schedules` · C# `client.ReportSchedules.GetReportSchedules`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-02](#bc-rpt-02)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `reportType` | `reportTypes` | values: [reportType](#value-reporttype) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `schedules[].scheduleId` | `reportSchedules[].reportScheduleId` |  |
| `schedules[].reportType` | `reportSchedules[].reportType` |  |
| `schedules[].nextScheduledTime` | `reportSchedules[].nextReportCreationTime` |  |
| `schedules[].payload.frequency` | `reportSchedules[].period` | values: [frequency](#value-frequency); [BC-RPT-02](#bc-rpt-02) |
| `schedules[].payload` | **none** | [BC-RPT-02](#bc-rpt-02); hour/day/month and filters are not returned. |
| `nextCursor` | **none** | V4 returns all schedules in one response. |

## `GET /v3/reports/schedules/{scheduleId}`: `GET /v3/reports/schedules/{scheduleId}`

- **V4:** `GET /v4/reports/report-schedules/{schedule-id}`, operation `getReportSchedule` (reports). SDK: TS `client.reportSchedules.getReportSchedule` · Py `client.report_schedules.get_report_schedule` · C# `client.ReportSchedules.GetReportSchedule`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-RPT-01](#bc-rpt-01), [BC-RPT-02](#bc-rpt-02)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `scheduleId` | `schedule-id` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `scheduleId` | `reportScheduleId` |  |
| `reportType` | `reportType` |  |
| `nextScheduledTime` | `nextReportCreationTime` |  |
| `payload.frequency` | `period` | values: [frequency](#value-frequency); [BC-RPT-02](#bc-rpt-02) |
| `payload.filters` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `reportSummary` | **none** | Not returned. |
| `requestModifiedTime` | **none** | Not returned. |

## `PUT /v3/reports/schedules/{scheduleId}`: `PUT /v3/reports/schedules/{scheduleId}`

- **V4:** `DELETE /v4/reports/report-schedules/{schedule-id}`, operation `cancelReportSchedule` (reports). SDK: TS `client.reportSchedules.cancelReportSchedule` · Py `client.report_schedules.cancel_report_schedule` · C# `client.ReportSchedules.CancelReportSchedule`
- **V4:** `POST /v4/reports/report-schedules`, operation `createReportSchedule` (reports). SDK: TS `client.reportSchedules.createReportSchedule` · Py `client.report_schedules.create_report_schedule` · C# `client.ReportSchedules.CreateReportSchedule`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-RPT-04](#bc-rpt-04)

No update in V4: cancel the old schedule, create a new one with the full settings, and store the new reportScheduleId.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `scheduleId` | `schedule-id` | For cancelReportSchedule. |

## `DELETE /v3/reports/schedules/{scheduleId}`: `DELETE /v3/reports/schedules/{scheduleId}`

- **V4:** `DELETE /v4/reports/report-schedules/{schedule-id}`, operation `cancelReportSchedule` (reports). SDK: TS `client.reportSchedules.cancelReportSchedule` · Py `client.report_schedules.cancel_report_schedule` · C# `client.ReportSchedules.CancelReportSchedule`
- **Kind:** direct; **confidence:** high

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `scheduleId` | `schedule-id` |  |

## `getWFSInventoryLog`: `GET /v3/fulfillment/inventory-log`

- **V4:** `POST /v4/reports`, operation `createReport` (reports). SDK: TS `client.reports.createReport` · Py `client.reports.create_report` · C# `client.Reports.CreateReport`
- **V4:** `GET /v4/reports/{report-id}`, operation `getReport` (reports). SDK: TS `client.reports.getReport` · Py `client.reports.get_report` · C# `client.Reports.GetReport`
- **V4:** `GET /v4/reports/documents/{document-id}`, operation `getReportDocument` (reports). SDK: TS `client.reports.getReportDocument` · Py `client.reports.get_report_document` · C# `client.Reports.GetReportDocument`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-RPT-05](#bc-rpt-05)

createReport with reportType=WFS_INVENTORY_LOG, then the report lifecycle above. The V3 query filters (sku, dates, paging) have no documented reportOptions keys.

## Fields: report-status

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `requestId` | `reportId` |  |
| `requestStatus` | `processingStatus` | values: [requestStatus](#value-requeststatus) |
| `requestSubmissionDate` | `createdTime` |  |
| `reportGenerationDate` | `processingEndTime` |  |
| `reportType` | `reportType` |  |
| `reportVersion` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `payload.dataStartTime` | `dataStartTime` |  |
| `payload.dataEndTime` | `dataEndTime` |  |
| `payload.rowFilters` | **none** | [BC-RPT-01](#bc-rpt-01) |
| `payload.excludeColumns` | **none** | [BC-RPT-01](#bc-rpt-01) |
| *(new)* | `reportDocumentId` | Needed for the download. |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: reportType

Names are unchanged except API_traffic_report.

| V3 value | V4 value | Note |
|---|---|---|
| `API_traffic_report` | `API_TRAFFIC_REPORT` | |
| `ASSORTMENT_RECOMMENDATIONS` | `ASSORTMENT_RECOMMENDATIONS` | |
| `BUYBOX` | `BUYBOX` | |
| `CANCELLATION` | `CANCELLATION` | |
| `CPA` | `CPA` | |
| `DELIVERY_DEFECT` | `DELIVERY_DEFECT` | |
| `FITMENT_ACES_COVERAGE` | `FITMENT_ACES_COVERAGE` | |
| `FITMENT_MISSING_ATTR` | `FITMENT_MISSING_ATTR` | |
| `INVENTORY` | `INVENTORY` | |
| `INVENTORY_RECOMMENDATIONS` | `INVENTORY_RECOMMENDATIONS` | |
| `INVENTORY_RECON` | `INVENTORY_RECON` | |
| `ITEM` | `ITEM` | |
| `ITEM_PERFORMANCE` | `ITEM_PERFORMANCE` | |
| `LAGTIME` | `LAGTIME` | |
| `PROMO` | `PROMO` | |
| `RETURN_OVERRIDES` | `RETURN_OVERRIDES` | |
| `SEARCH_INSIGHTS_PERF_REPORT` | `SEARCH_INSIGHTS_PERF_REPORT` | |
| `SEARCH_INSIGHTS_SQR_REPORT` | `SEARCH_INSIGHTS_SQR_REPORT` | |
| `SEM_PERFORMANCE` | `SEM_PERFORMANCE` | |
| `SEM_SEARCH_TERMS` | `SEM_SEARCH_TERMS` | |
| `SETTLEMENT` | `SETTLEMENT` | |
| `SHIPPING_CONFIGURATION` | `SHIPPING_CONFIGURATION` | |
| `SHIPPING_PROGRAM` | `SHIPPING_PROGRAM` | |
| `WFS_CUSTOMER_RETURNS` | `WFS_CUSTOMER_RETURNS` | |
| `WFS_ORDERS` | `WFS_ORDERS` | |

### Value: requestStatus

V4 adds CANCELLED.

| V3 value | V4 value | Note |
|---|---|---|
| `RECEIVED` | `IN_QUEUE` | |
| `INPROGRESS` | `IN_PROGRESS` | |
| `READY` | `DONE` | |
| `ERROR` | `FATAL` | |

### Value: frequency

| V3 value | V4 value | Note |
|---|---|---|
| `HOURLY` | `PT1H` | |
| `DAILY` | `P1D` | |
| `WEEKLY` | `P7D` | |
| `MONTHLY` | `P30D` | lossy; Every 30 days, not on a calendar day of the month. |
| `YEARLY` | **none** | |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-RPT-01

**Report versions, row filters and column selection have no documented V4 equivalent** — ⚠️ lossy

- **V3:** reportVersion (v1, v2…), rowFilters, excludeColumns and dateGranularity shape the report.
- **V4:** reportOptions is an untyped string map with no documented keys; no report version.
- **Impact:** Reports may come back with different columns, rows or layout; parsers pinned to a V3 report version can break.
- **Agent action:** Raise it, listing the filters and version the code uses. Don't guess reportOptions keys.

### BC-RPT-02

**Schedules use fixed periods** — ⚠️ lossy

- **V3:** frequency HOURLY/DAILY/WEEKLY/MONTHLY/YEARLY with repeatsEvery, hour, dayOfWeek, dayOfMonth, monthOfYear.
- **V4:** period from a fixed list (PT5M…P30D) and a nextReportCreationTime.
- **Impact:** Monthly (calendar) and yearly schedules can't be expressed; run times drift.
- **Agent action:** Raise it.

### BC-RPT-03

**Report downloads may be gzip-compressed** — ℹ️ changed

- **V3:** downloadURL serves the report file.
- **V4:** Pre-signed url plus compressionAlgorithm (GZIP).
- **Impact:** Parsers fail on compressed bytes.
- **Agent action:** Decompress when compressionAlgorithm is GZIP; raise it as informational.

### BC-RPT-04

**Schedules can't be updated in place** — ℹ️ changed

- **V3:** PUT /v3/reports/schedules/{id}
- **V4:** Cancel and create a new schedule; the id changes.
- **Impact:** Stored schedule ids go stale.
- **Agent action:** Raise it as informational; update stored ids.

### BC-RPT-05

**WFS inventory log becomes an async report** — ℹ️ changed

- **V3:** GET /v3/fulfillment/inventory-log returns JSON rows synchronously, filterable by sku and dates.
- **V4:** Report type WFS_INVENTORY_LOG through the report lifecycle; filter keys undocumented.
- **Impact:** Synchronous callers (UI lookups by SKU) get much slower answers.
- **Agent action:** Stop and raise it if the call is on an interactive path.

