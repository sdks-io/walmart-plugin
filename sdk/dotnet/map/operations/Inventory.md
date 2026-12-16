<!-- Generated file — do not edit; regenerated with the SDK. -->

# Inventory — operations

Accessor: `client.Inventory` · Source: `src/WalmartApIs/Api/Inventory.cs` · 4 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### BulkUpdateInventory

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `BulkUpdateInventory(BulkUpdateInventoryOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `BulkUpdateInventoryResponse`
- **Result**: `Task<ApiResult<BulkUpdateInventoryResponse, BulkUpdateInventoryError>> BulkUpdateInventoryAsResult(BulkUpdateInventoryOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<BulkUpdateInventoryError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `BulkUpdateInventoryOperationRequest` | `src/WalmartApIs/Requests/Inventory/BulkUpdateInventoryOperationRequest.cs` |
| `BulkUpdateInventoryRequest` | `src/WalmartApIs/Models/BulkUpdateInventoryRequest.cs` |
| `BulkUpdateInventoryResponse` | `src/WalmartApIs/Models/BulkUpdateInventoryResponse.cs` |
| `BulkUpdateInventoryError` | `src/WalmartApIs/Errors/BulkUpdateInventoryError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetInventoryForSku

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetInventoryForSku(GetInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Sku`
- **Query params (wire ← C#)**: `shipNode` ← `ShipNode`
- **Returns**: `InventorySummary`
- **Result**: `Task<ApiResult<InventorySummary, GetInventoryForSkuError>> GetInventoryForSkuAsResult(GetInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetInventoryForSkuError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetInventoryForSkuRequest` | `src/WalmartApIs/Requests/Inventory/GetInventoryForSkuRequest.cs` |
| `InventorySummary` | `src/WalmartApIs/Models/InventorySummary.cs` |
| `GetInventoryForSkuError` | `src/WalmartApIs/Errors/GetInventoryForSkuError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetInventorySummaries

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetInventorySummaries(GetInventorySummariesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `skus` ← `Skus`, `shipNode` ← `ShipNode`, `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `GetInventorySummariesResponse`
- **Result**: `Task<ApiResult<GetInventorySummariesResponse, GetInventorySummariesError>> GetInventorySummariesAsResult(GetInventorySummariesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetInventorySummariesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetInventorySummariesRequest` | `src/WalmartApIs/Requests/Inventory/GetInventorySummariesRequest.cs` |
| `GetInventorySummariesResponse` | `src/WalmartApIs/Models/GetInventorySummariesResponse.cs` |
| `GetInventorySummariesError` | `src/WalmartApIs/Errors/GetInventorySummariesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### UpdateInventoryForSku

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `UpdateInventoryForSku(UpdateInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Sku`, `Body`
- **Returns**: `UpdateInventoryResponse`
- **Result**: `Task<ApiResult<UpdateInventoryResponse, UpdateInventoryForSkuError>> UpdateInventoryForSkuAsResult(UpdateInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateInventoryForSkuError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateInventoryForSkuRequest` | `src/WalmartApIs/Requests/Inventory/UpdateInventoryForSkuRequest.cs` |
| `UpdateInventoryRequest` | `src/WalmartApIs/Models/UpdateInventoryRequest.cs` |
| `UpdateInventoryResponse` | `src/WalmartApIs/Models/UpdateInventoryResponse.cs` |
| `UpdateInventoryForSkuError` | `src/WalmartApIs/Errors/UpdateInventoryForSkuError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

