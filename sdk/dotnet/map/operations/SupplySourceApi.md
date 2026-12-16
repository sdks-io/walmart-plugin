<!-- Generated file — do not edit; regenerated with the SDK. -->

# SupplySourceApi — operations

Accessor: `client.SupplySourceApi` · Source: `src/WalmartApIs/Api/SupplySourceApi.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateSupplySource

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateSupplySource(CreateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateSupplySourceResponse`
- **Result**: `Task<ApiResult<CreateSupplySourceResponse, CreateSupplySourceError>> CreateSupplySourceAsResult(CreateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateSupplySourceError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateSupplySourceOperationRequest` | `src/WalmartApIs/Requests/SupplySourceApi/CreateSupplySourceOperationRequest.cs` |
| `CreateSupplySourceRequest` | `src/WalmartApIs/Models/CreateSupplySourceRequest.cs` |
| `CreateSupplySourceResponse` | `src/WalmartApIs/Models/CreateSupplySourceResponse.cs` |
| `CreateSupplySourceError` | `src/WalmartApIs/Errors/CreateSupplySourceError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### GetSupplySource

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetSupplySource(GetSupplySourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SupplySourceId`
- **Returns**: `SupplySource`
- **Result**: `Task<ApiResult<SupplySource, GetSupplySourceError>> GetSupplySourceAsResult(GetSupplySourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetSupplySourceError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetSupplySourceRequest` | `src/WalmartApIs/Requests/SupplySourceApi/GetSupplySourceRequest.cs` |
| `SupplySource` | `src/WalmartApIs/Models/SupplySource.cs` |
| `GetSupplySourceError` | `src/WalmartApIs/Errors/GetSupplySourceError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### ListSupplySources

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ListSupplySources(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `IReadOnlyList<SupplySource>`
- **Result**: `Task<ApiResult<IReadOnlyList<SupplySource>, ListSupplySourcesError>> ListSupplySourcesAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListSupplySourcesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SupplySource` | `src/WalmartApIs/Models/SupplySource.cs` |
| `ListSupplySourcesError` | `src/WalmartApIs/Errors/ListSupplySourcesError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### UpdateSupplySource

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateSupplySource(UpdateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SupplySourceId`, `Body`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, UpdateSupplySourceError>> UpdateSupplySourceAsResult(UpdateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateSupplySourceError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateSupplySourceOperationRequest` | `src/WalmartApIs/Requests/SupplySourceApi/UpdateSupplySourceOperationRequest.cs` |
| `UpdateSupplySourceRequest` | `src/WalmartApIs/Models/UpdateSupplySourceRequest.cs` |
| `UpdateSupplySourceError` | `src/WalmartApIs/Errors/UpdateSupplySourceError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### UpdateSupplySourceStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateSupplySourceStatus(UpdateSupplySourceStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SupplySourceId`, `Body`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, UpdateSupplySourceStatusError>> UpdateSupplySourceStatusAsResult(UpdateSupplySourceStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateSupplySourceStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateSupplySourceStatusOperationRequest` | `src/WalmartApIs/Requests/SupplySourceApi/UpdateSupplySourceStatusOperationRequest.cs` |
| `UpdateSupplySourceStatusRequest` | `src/WalmartApIs/Models/UpdateSupplySourceStatusRequest.cs` |
| `UpdateSupplySourceStatusError` | `src/WalmartApIs/Errors/UpdateSupplySourceStatusError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

