<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListingsItems — operations

Accessor: `client.ListingsItems` · Source: `src/WalmartApIs/Api/ListingsItems.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### DeleteListingsItem

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `DeleteListingsItem(DeleteListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerId`, `Sku`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds` (comma-separated), `issueLocale` ← `IssueLocale`
- **Returns**: `ListingsItemSubmissionResponse`
- **Result**: `Task<ApiResult<ListingsItemSubmissionResponse, DeleteListingsItemError>> DeleteListingsItemAsResult(DeleteListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DeleteListingsItemError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DeleteListingsItemRequest` | `src/WalmartApIs/Requests/ListingsItems/DeleteListingsItemRequest.cs` |
| `ListingsItemSubmissionResponse` | `src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs` |
| `DeleteListingsItemError` | `src/WalmartApIs/Errors/DeleteListingsItemError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetListingsItem

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetListingsItem(GetListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerId`, `Sku`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds` (comma-separated), `issueLocale` ← `IssueLocale`, `includedData` ← `IncludedData` (comma-separated)
- **Returns**: `ItemListingsItems`
- **Result**: `Task<ApiResult<ItemListingsItems, GetListingsItemError>> GetListingsItemAsResult(GetListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetListingsItemError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetListingsItemRequest` | `src/WalmartApIs/Requests/ListingsItems/GetListingsItemRequest.cs` |
| `IncludedDatumListingsItems` | `src/WalmartApIs/Models/Enums/IncludedDatumListingsItems.cs` |
| `ItemListingsItems` | `src/WalmartApIs/Models/ItemListingsItems.cs` |
| `GetListingsItemError` | `src/WalmartApIs/Errors/GetListingsItemError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### PatchListingsItem

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `PatchListingsItem(PatchListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerId`, `Sku`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds` (comma-separated), `issueLocale` ← `IssueLocale`
- **Returns**: `ListingsItemSubmissionResponse`
- **Result**: `Task<ApiResult<ListingsItemSubmissionResponse, PatchListingsItemError>> PatchListingsItemAsResult(PatchListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<PatchListingsItemError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `PatchListingsItemRequest` | `src/WalmartApIs/Requests/ListingsItems/PatchListingsItemRequest.cs` |
| `ListingsItemPatchRequest` | `src/WalmartApIs/Models/ListingsItemPatchRequest.cs` |
| `ListingsItemSubmissionResponse` | `src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs` |
| `PatchListingsItemError` | `src/WalmartApIs/Errors/PatchListingsItemError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### PutListingsItem

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `PutListingsItem(PutListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerId`, `Sku`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds` (comma-separated), `issueLocale` ← `IssueLocale`
- **Returns**: `ListingsItemSubmissionResponse`
- **Result**: `Task<ApiResult<ListingsItemSubmissionResponse, PutListingsItemError>> PutListingsItemAsResult(PutListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<PutListingsItemError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `PutListingsItemRequest` | `src/WalmartApIs/Requests/ListingsItems/PutListingsItemRequest.cs` |
| `ListingsItemPutRequest` | `src/WalmartApIs/Models/ListingsItemPutRequest.cs` |
| `ListingsItemSubmissionResponse` | `src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs` |
| `PutListingsItemError` | `src/WalmartApIs/Errors/PutListingsItemError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### SearchListingsItems

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SearchListingsItems(SearchListingsItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds` (comma-separated), `includedData` ← `IncludedData` (comma-separated), `identifierType` ← `IdentifierType`, `identifierValue` ← `IdentifierValue`, `lifecycleStatus` ← `LifecycleStatus` (comma-separated), `publishedStatus` ← `PublishedStatus` (comma-separated), `unpublishedReasons` ← `UnpublishedReasons` (comma-separated), `inventoryStatus` ← `InventoryStatus` (comma-separated), `fulfillmentType` ← `FulfillmentType` (comma-separated), `minCustomerRating` ← `MinCustomerRating`, `maxCustomerRating` ← `MaxCustomerRating`, `minPrice` ← `MinPrice`, `maxPrice` ← `MaxPrice`, `sortBy` ← `SortBy`, `sortOrder` ← `SortOrder`, `pageSize` ← `PageSize`, `pageToken` ← `PageToken`
- **Returns**: `ItemSearchResultsListingsItems`
- **Result**: `Task<ApiResult<ItemSearchResultsListingsItems, SearchListingsItemsError>> SearchListingsItemsAsResult(SearchListingsItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SearchListingsItemsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SearchListingsItemsRequest` | `src/WalmartApIs/Requests/ListingsItems/SearchListingsItemsRequest.cs` |
| `IncludedDatumSearchListingsItems` | `src/WalmartApIs/Models/Enums/IncludedDatumSearchListingsItems.cs` |
| `IdentifierTypeListingsItems` | `src/WalmartApIs/Models/Enums/IdentifierTypeListingsItems.cs` |
| `SortBy` | `src/WalmartApIs/Models/Enums/SortBy.cs` |
| `SortOrder` | `src/WalmartApIs/Models/Enums/SortOrder.cs` |
| `ItemSearchResultsListingsItems` | `src/WalmartApIs/Models/ItemSearchResultsListingsItems.cs` |
| `SearchListingsItemsError` | `src/WalmartApIs/Errors/SearchListingsItemsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

