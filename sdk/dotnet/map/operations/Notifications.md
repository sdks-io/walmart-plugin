<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notifications — operations

Accessor: `client.Notifications` · Source: `src/WalmartApIs/Api/Notifications.cs` · 9 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateDestination

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateDestination(CreateDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `Channel`
- **Result**: `Task<ApiResult<Channel, CreateDestinationError>> CreateDestinationAsResult(CreateDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateDestinationError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateDestinationRequest` | `src/WalmartApIs/Requests/Notifications/CreateDestinationRequest.cs` |
| `Channel` | `src/WalmartApIs/Models/Channel.cs` |
| `CreateDestinationError` | `src/WalmartApIs/Errors/CreateDestinationError.cs` |

### CreateSubscription

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateSubscription(CreateSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `NotificationType`, `Body`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, CreateSubscriptionError>> CreateSubscriptionAsResult(CreateSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateSubscriptionError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateSubscriptionRequest` | `src/WalmartApIs/Requests/Notifications/CreateSubscriptionRequest.cs` |
| `CreateSubscriptionError` | `src/WalmartApIs/Errors/CreateSubscriptionError.cs` |

### DeleteDestination

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `DeleteDestination(DeleteDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `DestinationId`
- **Returns**: `Channel`
- **Result**: `Task<ApiResult<Channel, DeleteDestinationError>> DeleteDestinationAsResult(DeleteDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DeleteDestinationError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DeleteDestinationRequest` | `src/WalmartApIs/Requests/Notifications/DeleteDestinationRequest.cs` |
| `Channel` | `src/WalmartApIs/Models/Channel.cs` |
| `DeleteDestinationError` | `src/WalmartApIs/Errors/DeleteDestinationError.cs` |

### DeleteSubscriptionById

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `DeleteSubscriptionById(DeleteSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SubscriptionId`, `NotificationType`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, DeleteSubscriptionByIdError>> DeleteSubscriptionByIdAsResult(DeleteSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DeleteSubscriptionByIdError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DeleteSubscriptionByIdRequest` | `src/WalmartApIs/Requests/Notifications/DeleteSubscriptionByIdRequest.cs` |
| `DeleteSubscriptionByIdError` | `src/WalmartApIs/Errors/DeleteSubscriptionByIdError.cs` |

### GetDestination

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetDestination(GetDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `DestinationId`
- **Returns**: `Channel`
- **Result**: `Task<ApiResult<Channel, GetDestinationError>> GetDestinationAsResult(GetDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetDestinationError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetDestinationRequest` | `src/WalmartApIs/Requests/Notifications/GetDestinationRequest.cs` |
| `Channel` | `src/WalmartApIs/Models/Channel.cs` |
| `GetDestinationError` | `src/WalmartApIs/Errors/GetDestinationError.cs` |

### GetDestinations

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetDestinations(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Returns**: `ChannelList`
- **Result**: `Task<ApiResult<ChannelList, GetDestinationsError>> GetDestinationsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetDestinationsError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ChannelList` | `src/WalmartApIs/Models/ChannelList.cs` |
| `GetDestinationsError` | `src/WalmartApIs/Errors/GetDestinationsError.cs` |

### GetSubscription

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetSubscription(GetSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `NotificationType`
- **Query params (wire ← C#)**: `payloadVersion` ← `PayloadVersion`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSubscriptionError>> GetSubscriptionAsResult(GetSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetSubscriptionError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetSubscriptionRequest` | `src/WalmartApIs/Requests/Notifications/GetSubscriptionRequest.cs` |
| `GetSubscriptionError` | `src/WalmartApIs/Errors/GetSubscriptionError.cs` |

### GetSubscriptionById

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetSubscriptionById(GetSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `SubscriptionId`, `NotificationType`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, GetSubscriptionByIdError>> GetSubscriptionByIdAsResult(GetSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetSubscriptionByIdError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetSubscriptionByIdRequest` | `src/WalmartApIs/Requests/Notifications/GetSubscriptionByIdRequest.cs` |
| `GetSubscriptionByIdError` | `src/WalmartApIs/Errors/GetSubscriptionByIdError.cs` |

### SendTestNotification

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SendTestNotification(SendTestNotificationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `NotificationType`, `Body`
- **Returns**: `IReadOnlyDictionary<string, JsonElement>`
- **Result**: `Task<ApiResult<IReadOnlyDictionary<string, JsonElement>, SendTestNotificationError>> SendTestNotificationAsResult(SendTestNotificationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SendTestNotificationError>` — **Case A (typed)**
- **Error accessors**: `TryGetNoContent([NotNullWhen(true)] out RawError? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SendTestNotificationRequest` | `src/WalmartApIs/Requests/Notifications/SendTestNotificationRequest.cs` |
| `SendTestNotificationError` | `src/WalmartApIs/Errors/SendTestNotificationError.cs` |

