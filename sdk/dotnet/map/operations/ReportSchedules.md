<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReportSchedules — operations

Accessor: `client.ReportSchedules` · Source: `src/WalmartApIs/Api/ReportSchedules.cs` · 4 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelReportSchedule

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelReportSchedule(CancelReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ScheduleId`
- **Returns**: `CancelReportScheduleResponse`
- **Result**: `Task<ApiResult<CancelReportScheduleResponse, CancelReportScheduleError>> CancelReportScheduleAsResult(CancelReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelReportScheduleError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelReportScheduleRequest` | `src/WalmartApIs/Requests/ReportSchedules/CancelReportScheduleRequest.cs` |
| `CancelReportScheduleResponse` | `src/WalmartApIs/Models/CancelReportScheduleResponse.cs` |
| `CancelReportScheduleError` | `src/WalmartApIs/Errors/CancelReportScheduleError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateReportSchedule

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateReportSchedule(CreateReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateReportScheduleResponse`
- **Result**: `Task<ApiResult<CreateReportScheduleResponse, CreateReportScheduleError>> CreateReportScheduleAsResult(CreateReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateReportScheduleError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateReportScheduleRequest` | `src/WalmartApIs/Requests/ReportSchedules/CreateReportScheduleRequest.cs` |
| `CreateReportScheduleSpecification` | `src/WalmartApIs/Models/CreateReportScheduleSpecification.cs` |
| `CreateReportScheduleResponse` | `src/WalmartApIs/Models/CreateReportScheduleResponse.cs` |
| `CreateReportScheduleError` | `src/WalmartApIs/Errors/CreateReportScheduleError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetReportSchedule

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetReportSchedule(GetReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ScheduleId`
- **Returns**: `ReportSchedule`
- **Result**: `Task<ApiResult<ReportSchedule, GetReportScheduleError>> GetReportScheduleAsResult(GetReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetReportScheduleError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetReportScheduleRequest` | `src/WalmartApIs/Requests/ReportSchedules/GetReportScheduleRequest.cs` |
| `ReportSchedule` | `src/WalmartApIs/Models/ReportSchedule.cs` |
| `GetReportScheduleError` | `src/WalmartApIs/Errors/GetReportScheduleError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetReportSchedules

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetReportSchedules(GetReportSchedulesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `reportTypes` ← `ReportTypes` (comma-separated)
- **Returns**: `GetReportSchedulesResponse`
- **Result**: `Task<ApiResult<GetReportSchedulesResponse, GetReportSchedulesError>> GetReportSchedulesAsResult(GetReportSchedulesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetReportSchedulesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetReportSchedulesRequest` | `src/WalmartApIs/Requests/ReportSchedules/GetReportSchedulesRequest.cs` |
| `ReportTypeVariantJxnhoq` | `src/WalmartApIs/Models/Enums/ReportTypeVariantJxnhoq.cs` |
| `GetReportSchedulesResponse` | `src/WalmartApIs/Models/GetReportSchedulesResponse.cs` |
| `GetReportSchedulesError` | `src/WalmartApIs/Errors/GetReportSchedulesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

