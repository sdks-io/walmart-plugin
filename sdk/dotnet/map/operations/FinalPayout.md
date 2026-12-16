<!-- Generated file — do not edit; regenerated with the SDK. -->

# FinalPayout — operations

Accessor: `client.FinalPayout` · Source: `src/WalmartApIs/Api/FinalPayout.cs` · 2 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetFinalPayoutCaseStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `GetFinalPayoutCaseStatus(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `FinalPayoutCaseStatusResponse`
- **Result**: `Task<ApiResult<FinalPayoutCaseStatusResponse, GetFinalPayoutCaseStatusError>> GetFinalPayoutCaseStatusAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetFinalPayoutCaseStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 404, 500, 501] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `FinalPayoutCaseStatusResponse` | `src/WalmartApIs/Models/FinalPayoutCaseStatusResponse.cs` |
| `GetFinalPayoutCaseStatusError` | `src/WalmartApIs/Errors/GetFinalPayoutCaseStatusError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### UpdateFinalPayoutCaseStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:write`)
- **Signature**: `UpdateFinalPayoutCaseStatus(UpdateFinalPayoutCaseStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `FinalPayoutCaseStatusResponse`
- **Result**: `Task<ApiResult<FinalPayoutCaseStatusResponse, UpdateFinalPayoutCaseStatusError>> UpdateFinalPayoutCaseStatusAsResult(UpdateFinalPayoutCaseStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateFinalPayoutCaseStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 404, 500, 501] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateFinalPayoutCaseStatusOperationRequest` | `src/WalmartApIs/Requests/FinalPayout/UpdateFinalPayoutCaseStatusOperationRequest.cs` |
| `UpdateFinalPayoutCaseStatusRequest` | `src/WalmartApIs/Models/UpdateFinalPayoutCaseStatusRequest.cs` |
| `FinalPayoutCaseStatusResponse` | `src/WalmartApIs/Models/FinalPayoutCaseStatusResponse.cs` |
| `UpdateFinalPayoutCaseStatusError` | `src/WalmartApIs/Errors/UpdateFinalPayoutCaseStatusError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

