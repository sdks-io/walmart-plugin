<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payouts — operations

Accessor: `client.Payouts` · Source: `src/WalmartApIs/Api/Payouts.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### ConfigureAutoPayout

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:write`)
- **Signature**: `ConfigureAutoPayout(ConfigureAutoPayoutOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `PayoutStatusResponse`
- **Result**: `Task<ApiResult<PayoutStatusResponse, ConfigureAutoPayoutError>> ConfigureAutoPayoutAsResult(ConfigureAutoPayoutOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfigureAutoPayoutError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500, 501] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfigureAutoPayoutOperationRequest` | `src/WalmartApIs/Requests/Payouts/ConfigureAutoPayoutOperationRequest.cs` |
| `ConfigureAutoPayoutRequest` | `src/WalmartApIs/Models/ConfigureAutoPayoutRequest.cs` |
| `PayoutStatusResponse` | `src/WalmartApIs/Models/PayoutStatusResponse.cs` |
| `ConfigureAutoPayoutError` | `src/WalmartApIs/Errors/ConfigureAutoPayoutError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetAnnualStatementOpts

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `GetAnnualStatementOpts(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `AnnualStatementOptsResponse`
- **Result**: `Task<ApiResult<AnnualStatementOptsResponse, GetAnnualStatementOptsError>> GetAnnualStatementOptsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetAnnualStatementOptsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `AnnualStatementOptsResponse` | `src/WalmartApIs/Models/AnnualStatementOptsResponse.cs` |
| `GetAnnualStatementOptsError` | `src/WalmartApIs/Errors/GetAnnualStatementOptsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetFasterPayoutEligibility

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `GetFasterPayoutEligibility(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `FasterPayoutEligibilityResponse`
- **Result**: `Task<ApiResult<FasterPayoutEligibilityResponse, GetFasterPayoutEligibilityError>> GetFasterPayoutEligibilityAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetFasterPayoutEligibilityError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `FasterPayoutEligibilityResponse` | `src/WalmartApIs/Models/FasterPayoutEligibilityResponse.cs` |
| `GetFasterPayoutEligibilityError` | `src/WalmartApIs/Errors/GetFasterPayoutEligibilityError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetPaymentStatus

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:read`)
- **Signature**: `GetPaymentStatus(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `PayoutStatusResponse`
- **Result**: `Task<ApiResult<PayoutStatusResponse, GetPaymentStatusError>> GetPaymentStatusAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetPaymentStatusError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `PayoutStatusResponse` | `src/WalmartApIs/Models/PayoutStatusResponse.cs` |
| `GetPaymentStatusError` | `src/WalmartApIs/Errors/GetPaymentStatusError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### InitiateFasterPayout

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:disbursements:write`)
- **Signature**: `InitiateFasterPayout(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `InitiatePayoutResponse`
- **Result**: `Task<ApiResult<InitiatePayoutResponse, InitiateFasterPayoutError>> InitiateFasterPayoutAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<InitiateFasterPayoutError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 409, 500, 501] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `InitiatePayoutResponse` | `src/WalmartApIs/Models/InitiatePayoutResponse.cs` |
| `InitiateFasterPayoutError` | `src/WalmartApIs/Errors/InitiateFasterPayoutError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

