<!-- Generated file — do not edit; regenerated with the SDK. -->

# Uploads — operations

Accessor: `client.Uploads` · Source: `src/WalmartApIs/Api/Uploads.cs` · 1 operation

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateUploadDestinationForResource

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `CreateUploadDestinationForResource(CreateUploadDestinationForResourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Resource`, `ContentType`, `MarketplaceIds`, `ContentMd5`
- **Query params (wire ← C#)**: `contentType` ← `ContentType`, `marketplaceIds` ← `MarketplaceIds` (comma-separated)
- **Returns**: `CreateUploadDestinationResponse`
- **Result**: `Task<ApiResult<CreateUploadDestinationResponse, CreateUploadDestinationForResourceError>> CreateUploadDestinationForResourceAsResult(CreateUploadDestinationForResourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateUploadDestinationForResourceError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateUploadDestinationForResourceRequest` | `src/WalmartApIs/Requests/Uploads/CreateUploadDestinationForResourceRequest.cs` |
| `Resource` | `src/WalmartApIs/Models/Enums/Resource.cs` |
| `ContentTypeUploadsFeedDocuments` | `src/WalmartApIs/Models/Enums/ContentTypeUploadsFeedDocuments.cs` |
| `CreateUploadDestinationResponse` | `src/WalmartApIs/Models/CreateUploadDestinationResponse.cs` |
| `CreateUploadDestinationForResourceError` | `src/WalmartApIs/Errors/CreateUploadDestinationForResourceError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

