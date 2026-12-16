<!-- Generated file — do not edit; regenerated with the SDK. -->

# Disputes — operations

Accessor: `client.Disputes` · Source: `src/WalmartApIs/Api/Disputes.cs` · 1 operation

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CheckDisputeEligibility

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `CheckDisputeEligibility(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `DisputeEligibilityResponse`
- **Result**: `Task<ApiResult<DisputeEligibilityResponse, CheckDisputeEligibilityError>> CheckDisputeEligibilityAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CheckDisputeEligibilityError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500, 501] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DisputeEligibilityResponse` | `src/WalmartApIs/Models/DisputeEligibilityResponse.cs` |
| `CheckDisputeEligibilityError` | `src/WalmartApIs/Errors/CheckDisputeEligibilityError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

