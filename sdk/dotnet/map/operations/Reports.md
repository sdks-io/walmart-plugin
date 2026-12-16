<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reports — operations

Accessor: `client.Reports` · Source: `src/WalmartApIs/Api/Reports.cs` · 7 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelReport(CancelReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ReportId`
- **Returns**: `CancelReportResponse`
- **Result**: `Task<ApiResult<CancelReportResponse, CancelReportError>> CancelReportAsResult(CancelReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelReportRequest` | `src/WalmartApIs/Requests/Reports/CancelReportRequest.cs` |
| `CancelReportResponse` | `src/WalmartApIs/Models/CancelReportResponse.cs` |
| `CancelReportError` | `src/WalmartApIs/Errors/CancelReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateReport(CreateReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateReportResponse`
- **Result**: `Task<ApiResult<CreateReportResponse, CreateReportError>> CreateReportAsResult(CreateReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateReportRequest` | `src/WalmartApIs/Requests/Reports/CreateReportRequest.cs` |
| `CreateReportSpecification` | `src/WalmartApIs/Models/CreateReportSpecification.cs` |
| `CreateReportResponse` | `src/WalmartApIs/Models/CreateReportResponse.cs` |
| `CreateReportError` | `src/WalmartApIs/Errors/CreateReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### DownloadNewReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `DownloadNewReport(DownloadNewReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SummaryReportId`, `PartnerId`
- **Query params (wire ← C#)**: `partnerId` ← `PartnerId`
- **Returns**: `BinaryContent`
- **Result**: `Task<ApiResult<BinaryContent, DownloadNewReportError>> DownloadNewReportAsResult(DownloadNewReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DownloadNewReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 404, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DownloadNewReportRequest` | `src/WalmartApIs/Requests/Reports/DownloadNewReportRequest.cs` |
| `DownloadNewReportError` | `src/WalmartApIs/Errors/DownloadNewReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### DownloadOldReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `DownloadOldReport(DownloadOldReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SummaryReportId`, `PartnerId`
- **Query params (wire ← C#)**: `partnerId` ← `PartnerId`
- **Returns**: `BinaryContent`
- **Result**: `Task<ApiResult<BinaryContent, DownloadOldReportError>> DownloadOldReportAsResult(DownloadOldReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DownloadOldReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 404, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DownloadOldReportRequest` | `src/WalmartApIs/Requests/Reports/DownloadOldReportRequest.cs` |
| `DownloadOldReportError` | `src/WalmartApIs/Errors/DownloadOldReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetReport

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetReport(GetReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ReportId`
- **Returns**: `Report`
- **Result**: `Task<ApiResult<Report, GetReportError>> GetReportAsResult(GetReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetReportError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetReportRequest` | `src/WalmartApIs/Requests/Reports/GetReportRequest.cs` |
| `Report` | `src/WalmartApIs/Models/Report.cs` |
| `GetReportError` | `src/WalmartApIs/Errors/GetReportError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetReportDocument

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetReportDocument(GetReportDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `DocumentId`
- **Returns**: `ReportDocument`
- **Result**: `Task<ApiResult<ReportDocument, GetReportDocumentError>> GetReportDocumentAsResult(GetReportDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetReportDocumentError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetReportDocumentRequest` | `src/WalmartApIs/Requests/Reports/GetReportDocumentRequest.cs` |
| `ReportDocument` | `src/WalmartApIs/Models/ReportDocument.cs` |
| `GetReportDocumentError` | `src/WalmartApIs/Errors/GetReportDocumentError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetReports

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetReports(GetReportsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `reportTypes` ← `ReportTypes` (comma-separated), `processingStatuses` ← `ProcessingStatuses` (comma-separated), `createdSince` ← `CreatedSince`, `createdUntil` ← `CreatedUntil`, `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `GetReportsResponse`
- **Result**: `Task<ApiResult<GetReportsResponse, GetReportsError>> GetReportsAsResult(GetReportsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetReportsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetReportsRequest` | `src/WalmartApIs/Requests/Reports/GetReportsRequest.cs` |
| `ReportTypeVariantJxnhoq` | `src/WalmartApIs/Models/Enums/ReportTypeVariantJxnhoq.cs` |
| `ProcessingStatus` | `src/WalmartApIs/Models/Enums/ProcessingStatus.cs` |
| `GetReportsResponse` | `src/WalmartApIs/Models/GetReportsResponse.cs` |
| `GetReportsError` | `src/WalmartApIs/Errors/GetReportsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

