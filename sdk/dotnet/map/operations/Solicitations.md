<!-- Generated file — do not edit; regenerated with the SDK. -->

# Solicitations — operations

Accessor: `client.Solicitations` · Source: `src/WalmartApIs/Api/Solicitations.cs` · 2 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateProductReviewAndSellerFeedbackSolicitation

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateProductReviewAndSellerFeedbackSolicitation(CreateProductReviewAndSellerFeedbackSolicitationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateProductReviewAndSellerFeedbackSolicitationError>> CreateProductReviewAndSellerFeedbackSolicitationAsResult(CreateProductReviewAndSellerFeedbackSolicitationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateProductReviewAndSellerFeedbackSolicitationError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateProductReviewAndSellerFeedbackSolicitationRequest` | `src/WalmartApIs/Requests/Solicitations/CreateProductReviewAndSellerFeedbackSolicitationRequest.cs` |
| `CreateProductReviewAndSellerFeedbackSolicitationError` | `src/WalmartApIs/Errors/CreateProductReviewAndSellerFeedbackSolicitationError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetSolicitationActionsForOrder

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetSolicitationActionsForOrder(GetSolicitationActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSolicitationActionsForOrderError>> GetSolicitationActionsForOrderAsResult(GetSolicitationActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetSolicitationActionsForOrderError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetSolicitationActionsForOrderRequest` | `src/WalmartApIs/Requests/Solicitations/GetSolicitationActionsForOrderRequest.cs` |
| `GetSolicitationActionsForOrderError` | `src/WalmartApIs/Errors/GetSolicitationActionsForOrderError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

