<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProductPricing — operations

Accessor: `client.ProductPricing` · Source: `src/WalmartApIs/Api/ProductPricing.cs` · 8 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetBuyboxOfferExpectedPriceBatch

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetBuyboxOfferExpectedPriceBatch(GetBuyboxOfferExpectedPriceBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `GetBuyboxOfferExpectedPriceBatchResponse`
- **Result**: `Task<ApiResult<GetBuyboxOfferExpectedPriceBatchResponse, GetBuyboxOfferExpectedPriceBatchError>> GetBuyboxOfferExpectedPriceBatchAsResult(GetBuyboxOfferExpectedPriceBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetBuyboxOfferExpectedPriceBatchError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetBuyboxOfferExpectedPriceBatchOperationRequest` | `src/WalmartApIs/Requests/ProductPricing/GetBuyboxOfferExpectedPriceBatchOperationRequest.cs` |
| `GetBuyboxOfferExpectedPriceBatchRequest` | `src/WalmartApIs/Models/GetBuyboxOfferExpectedPriceBatchRequest.cs` |
| `GetBuyboxOfferExpectedPriceBatchResponse` | `src/WalmartApIs/Models/GetBuyboxOfferExpectedPriceBatchResponse.cs` |
| `GetBuyboxOfferExpectedPriceBatchError` | `src/WalmartApIs/Errors/GetBuyboxOfferExpectedPriceBatchError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetCompetitivePricing

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetCompetitivePricing(GetCompetitivePricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `ItemType` ← `ItemType`, `Skus` ← `Skus` (comma-separated), `walmartItemIds` ← `WalmartItemIds` (comma-separated), `CustomerType` ← `CustomerType`
- **Returns**: `GetPricingResponse`
- **Result**: `Task<ApiResult<GetPricingResponse, GetCompetitivePricingError>> GetCompetitivePricingAsResult(GetCompetitivePricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetCompetitivePricingError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetCompetitivePricingRequest` | `src/WalmartApIs/Requests/ProductPricing/GetCompetitivePricingRequest.cs` |
| `ItemType` | `src/WalmartApIs/Models/Enums/ItemType.cs` |
| `CustomerType` | `src/WalmartApIs/Models/Enums/CustomerType.cs` |
| `GetPricingResponse` | `src/WalmartApIs/Models/GetPricingResponse.cs` |
| `GetCompetitivePricingError` | `src/WalmartApIs/Errors/GetCompetitivePricingError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetCompetitiveSummary

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetCompetitiveSummary(GetCompetitiveSummaryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CompetitiveSummaryBatchResponse`
- **Result**: `Task<ApiResult<CompetitiveSummaryBatchResponse, GetCompetitiveSummaryError>> GetCompetitiveSummaryAsResult(GetCompetitiveSummaryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetCompetitiveSummaryError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetCompetitiveSummaryRequest` | `src/WalmartApIs/Requests/ProductPricing/GetCompetitiveSummaryRequest.cs` |
| `CompetitiveSummaryBatchRequest` | `src/WalmartApIs/Models/CompetitiveSummaryBatchRequest.cs` |
| `CompetitiveSummaryBatchResponse` | `src/WalmartApIs/Models/CompetitiveSummaryBatchResponse.cs` |
| `GetCompetitiveSummaryError` | `src/WalmartApIs/Errors/GetCompetitiveSummaryError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetItemOffers

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetItemOffers(GetItemOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ItemId`, `ItemCondition`
- **Query params (wire ← C#)**: `ItemCondition` ← `ItemCondition`, `CustomerType` ← `CustomerType`
- **Returns**: `GetOffersResponse`
- **Result**: `Task<ApiResult<GetOffersResponse, GetItemOffersError>> GetItemOffersAsResult(GetItemOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetItemOffersError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetItemOffersRequest` | `src/WalmartApIs/Requests/ProductPricing/GetItemOffersRequest.cs` |
| `ConditionTypeProductPricing` | `src/WalmartApIs/Models/Enums/ConditionTypeProductPricing.cs` |
| `CustomerType` | `src/WalmartApIs/Models/Enums/CustomerType.cs` |
| `GetOffersResponse` | `src/WalmartApIs/Models/GetOffersResponse.cs` |
| `GetItemOffersError` | `src/WalmartApIs/Errors/GetItemOffersError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetItemOffersBatch

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetItemOffersBatch(GetItemOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `GetItemOffersBatchResponse`
- **Result**: `Task<ApiResult<GetItemOffersBatchResponse, GetItemOffersBatchError>> GetItemOffersBatchAsResult(GetItemOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetItemOffersBatchError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetItemOffersBatchOperationRequest` | `src/WalmartApIs/Requests/ProductPricing/GetItemOffersBatchOperationRequest.cs` |
| `GetItemOffersBatchRequest` | `src/WalmartApIs/Models/GetItemOffersBatchRequest.cs` |
| `GetItemOffersBatchResponse` | `src/WalmartApIs/Models/GetItemOffersBatchResponse.cs` |
| `GetItemOffersBatchError` | `src/WalmartApIs/Errors/GetItemOffersBatchError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetListingOffers

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetListingOffers(GetListingOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SellerSku`, `ItemCondition`
- **Query params (wire ← C#)**: `ItemCondition` ← `ItemCondition`, `CustomerType` ← `CustomerType`
- **Returns**: `GetOffersResponse`
- **Result**: `Task<ApiResult<GetOffersResponse, GetListingOffersError>> GetListingOffersAsResult(GetListingOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetListingOffersError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetListingOffersRequest` | `src/WalmartApIs/Requests/ProductPricing/GetListingOffersRequest.cs` |
| `ConditionTypeProductPricing` | `src/WalmartApIs/Models/Enums/ConditionTypeProductPricing.cs` |
| `CustomerType` | `src/WalmartApIs/Models/Enums/CustomerType.cs` |
| `GetOffersResponse` | `src/WalmartApIs/Models/GetOffersResponse.cs` |
| `GetListingOffersError` | `src/WalmartApIs/Errors/GetListingOffersError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetListingOffersBatch

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetListingOffersBatch(GetListingOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `GetListingOffersBatchResponse`
- **Result**: `Task<ApiResult<GetListingOffersBatchResponse, GetListingOffersBatchError>> GetListingOffersBatchAsResult(GetListingOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetListingOffersBatchError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetListingOffersBatchOperationRequest` | `src/WalmartApIs/Requests/ProductPricing/GetListingOffersBatchOperationRequest.cs` |
| `GetListingOffersBatchRequest` | `src/WalmartApIs/Models/GetListingOffersBatchRequest.cs` |
| `GetListingOffersBatchResponse` | `src/WalmartApIs/Models/GetListingOffersBatchResponse.cs` |
| `GetListingOffersBatchError` | `src/WalmartApIs/Errors/GetListingOffersBatchError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

### GetPricing

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetPricing(GetPricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `ItemType` ← `ItemType`, `Skus` ← `Skus` (comma-separated), `walmartItemIds` ← `WalmartItemIds` (comma-separated), `ItemCondition` ← `ItemCondition`, `OfferType` ← `OfferType`
- **Returns**: `GetPricingResponse`
- **Result**: `Task<ApiResult<GetPricingResponse, GetPricingError>> GetPricingAsResult(GetPricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetPricingError>` — **Case A (typed)**
- **Error accessors**: `TryGetListOfErrorCatalogItems([NotNullWhen(true)] out IReadOnlyList<ErrorCatalogItems>? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetPricingRequest` | `src/WalmartApIs/Requests/ProductPricing/GetPricingRequest.cs` |
| `ItemType` | `src/WalmartApIs/Models/Enums/ItemType.cs` |
| `ConditionTypeProductPricing` | `src/WalmartApIs/Models/Enums/ConditionTypeProductPricing.cs` |
| `OfferCustomerType` | `src/WalmartApIs/Models/Enums/OfferCustomerType.cs` |
| `GetPricingResponse` | `src/WalmartApIs/Models/GetPricingResponse.cs` |
| `GetPricingError` | `src/WalmartApIs/Errors/GetPricingError.cs` |
| `ErrorCatalogItems` | `src/WalmartApIs/Models/ErrorCatalogItems.cs` |

