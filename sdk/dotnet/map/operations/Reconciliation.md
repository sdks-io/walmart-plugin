<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reconciliation — operations

Accessor: `client.Reconciliation` · Source: `src/WalmartApIs/Api/Reconciliation.cs` · 3 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CheckDownloadReportByPeriod

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `CheckDownloadReportByPeriod(CheckDownloadReportByPeriodRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PartnerId`, `Date`
- **Query params (wire ← C#)**: `partnerId` ← `PartnerId`, `date` ← `Date`
- **Returns**: `ReportAvailabilityResponse`
- **Result**: `Task<ApiResult<ReportAvailabilityResponse, CheckDownloadReportByPeriodError>> CheckDownloadReportByPeriodAsResult(CheckDownloadReportByPeriodRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CheckDownloadReportByPeriodError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CheckDownloadReportByPeriodRequest` | `src/WalmartApIs/Requests/Reconciliation/CheckDownloadReportByPeriodRequest.cs` |
| `ReportAvailabilityResponse` | `src/WalmartApIs/Models/ReportAvailabilityResponse.cs` |
| `CheckDownloadReportByPeriodError` | `src/WalmartApIs/Errors/CheckDownloadReportByPeriodError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### DownloadReconciliationReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `DownloadReconciliationReport(DownloadReconciliationReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ReconciliationReportId`, `PartnerId`
- **Query params (wire ← C#)**: `partnerId` ← `PartnerId`
- **Returns**: `BinaryContent`
- **Result**: `Task<ApiResult<BinaryContent, DownloadReconciliationReportError>> DownloadReconciliationReportAsResult(DownloadReconciliationReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DownloadReconciliationReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 404, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DownloadReconciliationReportRequest` | `src/WalmartApIs/Requests/Reconciliation/DownloadReconciliationReportRequest.cs` |
| `DownloadReconciliationReportError` | `src/WalmartApIs/Errors/DownloadReconciliationReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### ListReconciliationDates

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `ListReconciliationDates(ListReconciliationDatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `PartnerId`
- **Query params (wire ← C#)**: `partnerId` ← `PartnerId`
- **Returns**: `ReportAvailabilityResponse`
- **Result**: `Task<ApiResult<ReportAvailabilityResponse, ListReconciliationDatesError>> ListReconciliationDatesAsResult(ListReconciliationDatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListReconciliationDatesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListReconciliationDatesRequest` | `src/WalmartApIs/Requests/Reconciliation/ListReconciliationDatesRequest.cs` |
| `ReportAvailabilityResponse` | `src/WalmartApIs/Models/ReportAvailabilityResponse.cs` |
| `ListReconciliationDatesError` | `src/WalmartApIs/Errors/ListReconciliationDatesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

