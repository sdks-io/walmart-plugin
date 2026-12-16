<!-- Generated file — do not edit; regenerated with the SDK. -->

# WfsInventory — operations

Accessor: `client.WfsInventory` · Source: `src/WalmartApIs/Api/WfsInventory.cs` · 1 operation

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetWfsInventoryItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `inventory:read`)
- **Signature**: `GetWfsInventoryItems(GetWfsInventoryItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `skus` ← `Skus`, `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `GetWfsInventoryResponse`
- **Result**: `Task<ApiResult<GetWfsInventoryResponse, GetWfsInventoryItemsError>> GetWfsInventoryItemsAsResult(GetWfsInventoryItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetWfsInventoryItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetWfsInventoryItemsRequest` | `src/WalmartApIs/Requests/WfsInventory/GetWfsInventoryItemsRequest.cs` |
| `GetWfsInventoryResponse` | `src/WalmartApIs/Models/GetWfsInventoryResponse.cs` |
| `GetWfsInventoryItemsError` | `src/WalmartApIs/Errors/GetWfsInventoryItemsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

