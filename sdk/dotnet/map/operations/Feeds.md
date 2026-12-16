<!-- Generated file — do not edit; regenerated with the SDK. -->

# Feeds — operations

Accessor: `client.Feeds` · Source: `src/WalmartApIs/Api/Feeds.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CancelFeed

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CancelFeed(CancelFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `FeedId`
- **Returns**: `CancelFeedResponse`
- **Result**: `Task<ApiResult<CancelFeedResponse, CancelFeedError>> CancelFeedAsResult(CancelFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CancelFeedError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CancelFeedRequest` | `src/WalmartApIs/Requests/Feeds/CancelFeedRequest.cs` |
| `CancelFeedResponse` | `src/WalmartApIs/Models/CancelFeedResponse.cs` |
| `CancelFeedError` | `src/WalmartApIs/Errors/CancelFeedError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### CreateFeed

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateFeed(CreateFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `FeedType`, `File`
- **Query params (wire ← C#)**: `feedType` ← `FeedType`
- **Returns**: `CreateFeedResponse`
- **Result**: `Task<ApiResult<CreateFeedResponse, CreateFeedError>> CreateFeedAsResult(CreateFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateFeedError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateFeedRequest` | `src/WalmartApIs/Requests/Feeds/CreateFeedRequest.cs` |
| `FeedTypeCreateFeed` | `src/WalmartApIs/Models/Enums/FeedTypeCreateFeed.cs` |
| `ContentType` | `src/WalmartApIs/Models/Enums/ContentType.cs` |
| `CreateFeedResponse` | `src/WalmartApIs/Models/CreateFeedResponse.cs` |
| `CreateFeedError` | `src/WalmartApIs/Errors/CreateFeedError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetFeed

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetFeed(GetFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `FeedId`
- **Returns**: `Feed`
- **Result**: `Task<ApiResult<Feed, GetFeedError>> GetFeedAsResult(GetFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetFeedError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetFeedRequest` | `src/WalmartApIs/Requests/Feeds/GetFeedRequest.cs` |
| `Feed` | `src/WalmartApIs/Models/Feed.cs` |
| `GetFeedError` | `src/WalmartApIs/Errors/GetFeedError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetFeedDocument

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetFeedDocument(GetFeedDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `FeedId`
- **Returns**: `BinaryContent`
- **Result**: `Task<ApiResult<BinaryContent, GetFeedDocumentError>> GetFeedDocumentAsResult(GetFeedDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetFeedDocumentError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetFeedDocumentRequest` | `src/WalmartApIs/Requests/Feeds/GetFeedDocumentRequest.cs` |
| `GetFeedDocumentError` | `src/WalmartApIs/Errors/GetFeedDocumentError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetFeeds

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetFeeds(GetFeedsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `feedTypes` ← `FeedTypes` (comma-separated), `feedStatuses` ← `FeedStatuses` (comma-separated), `createdSince` ← `CreatedSince`, `createdUntil` ← `CreatedUntil`, `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `GetFeedsResponse`
- **Result**: `Task<ApiResult<GetFeedsResponse, GetFeedsError>> GetFeedsAsResult(GetFeedsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetFeedsError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetFeedsRequest` | `src/WalmartApIs/Requests/Feeds/GetFeedsRequest.cs` |
| `FeedType` | `src/WalmartApIs/Models/Enums/FeedType.cs` |
| `FeedStatus` | `src/WalmartApIs/Models/Enums/FeedStatus.cs` |
| `GetFeedsResponse` | `src/WalmartApIs/Models/GetFeedsResponse.cs` |
| `GetFeedsError` | `src/WalmartApIs/Errors/GetFeedsError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

