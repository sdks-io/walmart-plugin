<!-- Generated file — do not edit; regenerated with the SDK. -->

# ShippingTemplateApi — operations

Accessor: `client.ShippingTemplateApi` · Source: `src/WalmartApIs/Api/ShippingTemplateApi.cs` · 5 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateShippingTemplate

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Signature**: `CreateShippingTemplate(CreateShippingTemplateOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `Body`
- **Returns**: `ShippingTemplate`
- **Result**: `Task<ApiResult<ShippingTemplate, CreateShippingTemplateError>> CreateShippingTemplateAsResult(CreateShippingTemplateOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateShippingTemplateError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateShippingTemplateOperationRequest` | `src/WalmartApIs/Requests/ShippingTemplateApi/CreateShippingTemplateOperationRequest.cs` |
| `CreateShippingTemplateRequest` | `src/WalmartApIs/Models/CreateShippingTemplateRequest.cs` |
| `ShippingTemplate` | `src/WalmartApIs/Models/ShippingTemplate.cs` |
| `CreateShippingTemplateError` | `src/WalmartApIs/Errors/CreateShippingTemplateError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### DeleteShippingTemplate

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Signature**: `DeleteShippingTemplate(DeleteShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShippingTemplateId`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, DeleteShippingTemplateError>> DeleteShippingTemplateAsResult(DeleteShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<DeleteShippingTemplateError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `DeleteShippingTemplateRequest` | `src/WalmartApIs/Requests/ShippingTemplateApi/DeleteShippingTemplateRequest.cs` |
| `DeleteShippingTemplateError` | `src/WalmartApIs/Errors/DeleteShippingTemplateError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### GetShippingTemplateById

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:fulfillment:read`)
- **Signature**: `GetShippingTemplateById(GetShippingTemplateByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShippingTemplateId`
- **Returns**: `ShippingTemplate`
- **Result**: `Task<ApiResult<ShippingTemplate, GetShippingTemplateByIdError>> GetShippingTemplateByIdAsResult(GetShippingTemplateByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetShippingTemplateByIdError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetShippingTemplateByIdRequest` | `src/WalmartApIs/Requests/ShippingTemplateApi/GetShippingTemplateByIdRequest.cs` |
| `ShippingTemplate` | `src/WalmartApIs/Models/ShippingTemplate.cs` |
| `GetShippingTemplateByIdError` | `src/WalmartApIs/Errors/GetShippingTemplateByIdError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### ListShippingTemplates

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:fulfillment:read`)
- **Signature**: `ListShippingTemplates(ListShippingTemplatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `pageSize` ← `PageSize`, `nextToken` ← `NextToken`
- **Returns**: `ListShippingTemplatesResponse`
- **Result**: `Task<ApiResult<ListShippingTemplatesResponse, ListShippingTemplatesError>> ListShippingTemplatesAsResult(ListShippingTemplatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<ListShippingTemplatesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `ListShippingTemplatesRequest` | `src/WalmartApIs/Requests/ShippingTemplateApi/ListShippingTemplatesRequest.cs` |
| `ListShippingTemplatesResponse` | `src/WalmartApIs/Models/ListShippingTemplatesResponse.cs` |
| `ListShippingTemplatesError` | `src/WalmartApIs/Errors/ListShippingTemplatesError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

### UpdateShippingTemplate

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Signature**: `UpdateShippingTemplate(UpdateShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ShippingTemplateId`, `Body`
- **Returns**: `void` (Task)
- **Result**: `Task<ApiResult<VoidResponse, UpdateShippingTemplateError>> UpdateShippingTemplateAsResult(UpdateShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<UpdateShippingTemplateError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorListShippingManagement([NotNullWhen(true)] out ErrorListShippingManagement? value)` [400, 401, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `UpdateShippingTemplateRequest` | `src/WalmartApIs/Requests/ShippingTemplateApi/UpdateShippingTemplateRequest.cs` |
| `CreateShippingTemplateRequest` | `src/WalmartApIs/Models/CreateShippingTemplateRequest.cs` |
| `UpdateShippingTemplateError` | `src/WalmartApIs/Errors/UpdateShippingTemplateError.cs` |
| `ErrorListShippingManagement` | `src/WalmartApIs/Models/ErrorListShippingManagement.cs` |

