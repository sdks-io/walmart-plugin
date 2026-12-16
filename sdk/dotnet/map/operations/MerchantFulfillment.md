<!-- Generated file — do not edit; regenerated with the SDK. -->

# MerchantFulfillment — operations

Accessor: `client.MerchantFulfillment` · Source: `src/WalmartApIs/Api/MerchantFulfillment.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelShipment

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelShipment(CancelShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`
- **Returns**: `CancelShipmentResponse`
- **Result**: `Task<ApiResult<CancelShipmentResponse, CancelShipmentError>> CancelShipmentAsResult(CancelShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelShipmentError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelShipmentRequest` | `src/WalmartApIs/Requests/MerchantFulfillment/CancelShipmentRequest.cs` |
| `CancelShipmentResponse` | `src/WalmartApIs/Models/CancelShipmentResponse.cs` |
| `CancelShipmentError` | `src/WalmartApIs/Errors/CancelShipmentError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateShipment

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateShipment(CreateShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `CreateShipmentResponse`
- **Result**: `Task<ApiResult<CreateShipmentResponse, CreateShipmentError>> CreateShipmentAsResult(CreateShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateShipmentError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateShipmentOperationRequest` | `src/WalmartApIs/Requests/MerchantFulfillment/CreateShipmentOperationRequest.cs` |
| `CreateShipmentRequest` | `src/WalmartApIs/Models/CreateShipmentRequest.cs` |
| `CreateShipmentResponse` | `src/WalmartApIs/Models/CreateShipmentResponse.cs` |
| `CreateShipmentError` | `src/WalmartApIs/Errors/CreateShipmentError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetEligibleShippingServices

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetEligibleShippingServices(GetEligibleShippingServicesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `GetEligibleShippingServicesResponse`
- **Result**: `Task<ApiResult<GetEligibleShippingServicesResponse, GetEligibleShippingServicesError>> GetEligibleShippingServicesAsResult(GetEligibleShippingServicesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetEligibleShippingServicesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetEligibleShippingServicesOperationRequest` | `src/WalmartApIs/Requests/MerchantFulfillment/GetEligibleShippingServicesOperationRequest.cs` |
| `GetEligibleShippingServicesRequest` | `src/WalmartApIs/Models/GetEligibleShippingServicesRequest.cs` |
| `GetEligibleShippingServicesResponse` | `src/WalmartApIs/Models/GetEligibleShippingServicesResponse.cs` |
| `GetEligibleShippingServicesError` | `src/WalmartApIs/Errors/GetEligibleShippingServicesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetLabel

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetLabel(GetLabelRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`
- **Query params (wire ← C#)**: `format` ← `Format`
- **Returns**: `Label`
- **Result**: `Task<ApiResult<Label, GetLabelError>> GetLabelAsResult(GetLabelRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetLabelError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetLabelRequest` | `src/WalmartApIs/Requests/MerchantFulfillment/GetLabelRequest.cs` |
| `Format` | `src/WalmartApIs/Models/Enums/Format.cs` |
| `Label` | `src/WalmartApIs/Models/Label.cs` |
| `GetLabelError` | `src/WalmartApIs/Errors/GetLabelError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetShipment2

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetShipment2(GetShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShipmentId`
- **Returns**: `GetShipmentResponse`
- **Result**: `Task<ApiResult<GetShipmentResponse, GetShipment2Error>> GetShipment2AsResult(GetShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShipment2Error>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShipment2Request` | `src/WalmartApIs/Requests/MerchantFulfillment/GetShipment2Request.cs` |
| `GetShipmentResponse` | `src/WalmartApIs/Models/GetShipmentResponse.cs` |
| `GetShipment2Error` | `src/WalmartApIs/Errors/GetShipment2Error.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

