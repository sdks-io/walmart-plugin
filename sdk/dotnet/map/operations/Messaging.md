<!-- Generated file — do not edit; regenerated with the SDK. -->

# Messaging — operations

Accessor: `client.Messaging` · Source: `src/WalmartApIs/Api/Messaging.cs` · 11 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### ConfirmCustomizationDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `ConfirmCustomizationDetails(ConfirmCustomizationDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, ConfirmCustomizationDetailsError>> ConfirmCustomizationDetailsAsResult(ConfirmCustomizationDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ConfirmCustomizationDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ConfirmCustomizationDetailsRequest` | `src/WalmartApIs/Requests/Messaging/ConfirmCustomizationDetailsRequest.cs` |
| `ConfirmCustomizationDetailsError` | `src/WalmartApIs/Errors/ConfirmCustomizationDetailsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateConfirmDeliveryDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateConfirmDeliveryDetails(CreateConfirmDeliveryDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateConfirmDeliveryDetailsError>> CreateConfirmDeliveryDetailsAsResult(CreateConfirmDeliveryDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateConfirmDeliveryDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateConfirmDeliveryDetailsRequest` | `src/WalmartApIs/Requests/Messaging/CreateConfirmDeliveryDetailsRequest.cs` |
| `CreateConfirmDeliveryDetailsError` | `src/WalmartApIs/Errors/CreateConfirmDeliveryDetailsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateConfirmOrderDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateConfirmOrderDetails(CreateConfirmOrderDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateConfirmOrderDetailsError>> CreateConfirmOrderDetailsAsResult(CreateConfirmOrderDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateConfirmOrderDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateConfirmOrderDetailsRequest` | `src/WalmartApIs/Requests/Messaging/CreateConfirmOrderDetailsRequest.cs` |
| `CreateConfirmOrderDetailsError` | `src/WalmartApIs/Errors/CreateConfirmOrderDetailsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateConfirmServiceDetails

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateConfirmServiceDetails(CreateConfirmServiceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateConfirmServiceDetailsError>> CreateConfirmServiceDetailsAsResult(CreateConfirmServiceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateConfirmServiceDetailsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateConfirmServiceDetailsRequest` | `src/WalmartApIs/Requests/Messaging/CreateConfirmServiceDetailsRequest.cs` |
| `CreateConfirmServiceDetailsError` | `src/WalmartApIs/Errors/CreateConfirmServiceDetailsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateDigitalAccessKey

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateDigitalAccessKey(CreateDigitalAccessKeyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateDigitalAccessKeyError>> CreateDigitalAccessKeyAsResult(CreateDigitalAccessKeyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateDigitalAccessKeyError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateDigitalAccessKeyRequest` | `src/WalmartApIs/Requests/Messaging/CreateDigitalAccessKeyRequest.cs` |
| `CreateDigitalAccessKeyError` | `src/WalmartApIs/Errors/CreateDigitalAccessKeyError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateLegalDisclosure

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateLegalDisclosure(CreateLegalDisclosureRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateLegalDisclosureError>> CreateLegalDisclosureAsResult(CreateLegalDisclosureRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateLegalDisclosureError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateLegalDisclosureRequest` | `src/WalmartApIs/Requests/Messaging/CreateLegalDisclosureRequest.cs` |
| `CreateLegalDisclosureError` | `src/WalmartApIs/Errors/CreateLegalDisclosureError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateUnexpectedProblem

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateUnexpectedProblem(CreateUnexpectedProblemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateUnexpectedProblemError>> CreateUnexpectedProblemAsResult(CreateUnexpectedProblemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateUnexpectedProblemError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateUnexpectedProblemRequest` | `src/WalmartApIs/Requests/Messaging/CreateUnexpectedProblemRequest.cs` |
| `CreateUnexpectedProblemError` | `src/WalmartApIs/Errors/CreateUnexpectedProblemError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateWarranty

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateWarranty(CreateWarrantyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateWarrantyError>> CreateWarrantyAsResult(CreateWarrantyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateWarrantyError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateWarrantyRequest` | `src/WalmartApIs/Requests/Messaging/CreateWarrantyRequest.cs` |
| `CreateWarrantyError` | `src/WalmartApIs/Errors/CreateWarrantyError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetAttributes

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetAttributes(GetAttributesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetAttributesError>> GetAttributesAsResult(GetAttributesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetAttributesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetAttributesRequest` | `src/WalmartApIs/Requests/Messaging/GetAttributesRequest.cs` |
| `GetAttributesError` | `src/WalmartApIs/Errors/GetAttributesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetMessagingActionsForOrder

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetMessagingActionsForOrder(GetMessagingActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetMessagingActionsForOrderError>> GetMessagingActionsForOrderAsResult(GetMessagingActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetMessagingActionsForOrderError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetMessagingActionsForOrderRequest` | `src/WalmartApIs/Requests/Messaging/GetMessagingActionsForOrderRequest.cs` |
| `GetMessagingActionsForOrderError` | `src/WalmartApIs/Errors/GetMessagingActionsForOrderError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### SendInvoice

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SendInvoice(SendInvoiceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SpApiOrderId`, `MarketplaceIds`, `Body`
- **Query params (wire ← C#)**: `marketplaceIds` ← `MarketplaceIds`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, SendInvoiceError>> SendInvoiceAsResult(SendInvoiceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SendInvoiceError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SendInvoiceRequest` | `src/WalmartApIs/Requests/Messaging/SendInvoiceRequest.cs` |
| `SendInvoiceError` | `src/WalmartApIs/Errors/SendInvoiceError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

