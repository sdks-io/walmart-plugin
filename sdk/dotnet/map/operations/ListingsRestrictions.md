<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListingsRestrictions — operations

Accessor: `client.ListingsRestrictions` · Source: `src/WalmartApIs/Api/ListingsRestrictions.cs` · 1 operation

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetListingsRestrictions

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetListingsRestrictions(GetListingsRestrictionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Asin`, `ConditionType`, `SellerId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `asin` ← `Asin`, `conditionType` ← `ConditionType`, `sellerId` ← `SellerId`, `marketplaceIds` ← `MarketplaceIds` (comma-separated), `reasonLocale` ← `ReasonLocale`
- **Returns**: `RestrictionList`
- **Result**: `Task<ApiResult<RestrictionList, GetListingsRestrictionsError>> GetListingsRestrictionsAsResult(GetListingsRestrictionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetListingsRestrictionsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetListingsRestrictionsRequest` | `src/WalmartApIs/Requests/ListingsRestrictions/GetListingsRestrictionsRequest.cs` |
| `ConditionTypeListingsRestrictions` | `src/WalmartApIs/Models/Enums/ConditionTypeListingsRestrictions.cs` |
| `RestrictionList` | `src/WalmartApIs/Models/RestrictionList.cs` |
| `GetListingsRestrictionsError` | `src/WalmartApIs/Errors/GetListingsRestrictionsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

