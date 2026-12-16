<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataKiosk — operations

Accessor: `client.DataKiosk` · Source: `src/WalmartApIs/Api/DataKiosk.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelQuery

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelQuery(CancelQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `QueryId`
- **Returns**: `CancelQueryResponse`
- **Result**: `Task<ApiResult<CancelQueryResponse, CancelQueryError>> CancelQueryAsResult(CancelQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelQueryError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelQueryRequest` | `src/WalmartApIs/Requests/DataKiosk/CancelQueryRequest.cs` |
| `CancelQueryResponse` | `src/WalmartApIs/Models/CancelQueryResponse.cs` |
| `CancelQueryError` | `src/WalmartApIs/Errors/CancelQueryError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateQuery

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateQuery(CreateQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateQueryResponse`
- **Result**: `Task<ApiResult<CreateQueryResponse, CreateQueryError>> CreateQueryAsResult(CreateQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateQueryError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateQueryRequest` | `src/WalmartApIs/Requests/DataKiosk/CreateQueryRequest.cs` |
| `CreateQuerySpecification` | `src/WalmartApIs/Models/CreateQuerySpecification.cs` |
| `CreateQueryResponse` | `src/WalmartApIs/Models/CreateQueryResponse.cs` |
| `CreateQueryError` | `src/WalmartApIs/Errors/CreateQueryError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetDocument

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetDocument(GetDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `DocumentId`
- **Returns**: `Document`
- **Result**: `Task<ApiResult<Document, GetDocumentError>> GetDocumentAsResult(GetDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetDocumentError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetDocumentRequest` | `src/WalmartApIs/Requests/DataKiosk/GetDocumentRequest.cs` |
| `Document` | `src/WalmartApIs/Models/Document.cs` |
| `GetDocumentError` | `src/WalmartApIs/Errors/GetDocumentError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetQueries

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetQueries(GetQueriesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `processingStatuses` ← `ProcessingStatuses` (comma-separated), `pageSize` ← `PageSize`, `createdSince` ← `CreatedSince`, `createdUntil` ← `CreatedUntil`, `paginationToken` ← `PaginationToken`
- **Returns**: `GetQueriesResponse`
- **Result**: `Task<ApiResult<GetQueriesResponse, GetQueriesError>> GetQueriesAsResult(GetQueriesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetQueriesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetQueriesRequest` | `src/WalmartApIs/Requests/DataKiosk/GetQueriesRequest.cs` |
| `ProcessingStatus` | `src/WalmartApIs/Models/Enums/ProcessingStatus.cs` |
| `GetQueriesResponse` | `src/WalmartApIs/Models/GetQueriesResponse.cs` |
| `GetQueriesError` | `src/WalmartApIs/Errors/GetQueriesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetQuery

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetQuery(GetQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `QueryId`
- **Returns**: `Query`
- **Result**: `Task<ApiResult<Query, GetQueryError>> GetQueryAsResult(GetQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetQueryError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetQueryRequest` | `src/WalmartApIs/Requests/DataKiosk/GetQueryRequest.cs` |
| `Query` | `src/WalmartApIs/Models/Query.cs` |
| `GetQueryError` | `src/WalmartApIs/Errors/GetQueryError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

