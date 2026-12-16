<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reports — operations

Accessor: `client.reports` · Source: `src/resources/reports.ts` · 7 operations · Request and error types: namespace `Reports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelReport

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelReport(request: Reports.CancelReportRequest, options?: RequestOptions): ApiPromise<CancelReportResponse, Reports.CancelReportError>`
- **Wire**: `DELETE /v4/reports/{report-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelReportResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.CancelReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.CancelReportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reportId` | `path` | `report-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelReportResponse` | `cancelReportResponseSchema` | `src/models/cancel-report-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### createReport

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createReport(request: Reports.CreateReportRequest, options?: RequestOptions): ApiPromise<CreateReportResponse, Reports.CreateReportError>`
- **Wire**: `POST /v4/reports`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateReportResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.CreateReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.CreateReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateReportSpecification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateReportSpecification` | `createReportSpecificationSchema` | `src/models/create-report-specification.ts` |
| `CreateReportResponse` | `createReportResponseSchema` | `src/models/create-report-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### downloadNewReport

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `downloadNewReport(request: Reports.DownloadNewReportRequest, options?: RequestOptions): ApiPromise<BinaryContent, Reports.DownloadNewReportError>`
- **Wire**: `GET /v4/payments/reports/summary-reports/new/{summary-report-id}`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BinaryContent` — an unread `stream` the caller owns: buffer it with `new Response(…)`, read it with a reader or `for await`, or release it with `stream.cancel()`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.DownloadNewReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.DownloadNewReportRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `summaryReportId` | `path` | `summary-report-id` | `string` | yes |
| `partnerId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### downloadOldReport

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `downloadOldReport(request: Reports.DownloadOldReportRequest, options?: RequestOptions): ApiPromise<BinaryContent, Reports.DownloadOldReportError>`
- **Wire**: `GET /v4/payments/reports/summary-reports/legacy/{summary-report-id}`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BinaryContent` — an unread `stream` the caller owns: buffer it with `new Response(…)`, read it with a reader or `for await`, or release it with `stream.cancel()`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.DownloadOldReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.DownloadOldReportRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `summaryReportId` | `path` | `summary-report-id` | `string` | yes |
| `partnerId` | `query` | — | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getReport

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getReport(request: Reports.GetReportRequest, options?: RequestOptions): ApiPromise<Report, Reports.GetReportError>`
- **Wire**: `GET /v4/reports/{report-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Report`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.GetReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetReportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reportId` | `path` | `report-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Report` | `reportSchema` | `src/models/report.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getReportDocument

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getReportDocument(request: Reports.GetReportDocumentRequest, options?: RequestOptions): ApiPromise<ReportDocument, Reports.GetReportDocumentError>`
- **Wire**: `GET /v4/reports/documents/{document-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReportDocument`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.GetReportDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetReportDocumentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `documentId` | `path` | `document-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportDocument` | `reportDocumentSchema` | `src/models/report-document.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getReports

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getReports(request?: Reports.GetReportsRequest, options?: RequestOptions): ApiPromise<GetReportsResponse, Reports.GetReportsError>`
- **Wire**: `GET /v4/reports`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReportsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Reports.GetReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reports.GetReportsRequest` (6):

| Field | Channel | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- |
| `reportTypes` | `query` | `ReportTypeVariantJxnhoq[]` | no | — | `csv` |
| `processingStatuses` | `query` | `ProcessingStatus[]` | no | — | `csv` |
| `createdSince` | `query` | `Date` (date-time) | no | — | — |
| `createdUntil` | `query` | `Date` (date-time) | no | — | — |
| `pageSize` | `query` | `number` | no | `10` | — |
| `nextToken` | `query` | `string` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportTypeVariantJxnhoq` | `reportTypeVariantJxnhoqSchema` | `src/models/report-type-variant-jxnhoq.ts` |
| `ProcessingStatus` | `processingStatusSchema` | `src/models/processing-status.ts` |
| `GetReportsResponse` | `getReportsResponseSchema` | `src/models/get-reports-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

