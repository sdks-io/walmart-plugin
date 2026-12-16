<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sellers — operations

Accessor: `client.Sellers` · Source: `src/WalmartApIs/Api/Sellers.cs` · 2 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetAccount

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:sellers:read`)
- **Signature**: `GetAccount(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `SellerAccount`
- **Result**: `Task<ApiResult<SellerAccount, GetAccountError>> GetAccountAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetAccountError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SellerAccount` | `src/WalmartApIs/Models/SellerAccount.cs` |
| `GetAccountError` | `src/WalmartApIs/Errors/GetAccountError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetMarketplaceParticipations

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:sellers:read`)
- **Signature**: `GetMarketplaceParticipations(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `GetMarketplaceParticipationsResponse`
- **Result**: `Task<ApiResult<GetMarketplaceParticipationsResponse, GetMarketplaceParticipationsError>> GetMarketplaceParticipationsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetMarketplaceParticipationsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetMarketplaceParticipationsResponse` | `src/WalmartApIs/Models/GetMarketplaceParticipationsResponse.cs` |
| `GetMarketplaceParticipationsError` | `src/WalmartApIs/Errors/GetMarketplaceParticipationsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

