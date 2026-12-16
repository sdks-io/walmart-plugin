<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProductTypeDefinitions — operations

Accessor: `client.ProductTypeDefinitions` · Source: `src/WalmartApIs/Api/ProductTypeDefinitions.cs` · 3 operations

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### GetDefinitionsProductType

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetDefinitionsProductType(GetDefinitionsProductTypeRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `ProductType`
- **Query params (wire ← C#)**: `sellerId` ← `SellerId`, `locale` ← `Locale`
- **Returns**: `ProductTypeDefinition`
- **Result**: `Task<ApiResult<ProductTypeDefinition, GetDefinitionsProductTypeError>> GetDefinitionsProductTypeAsResult(GetDefinitionsProductTypeRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetDefinitionsProductTypeError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetDefinitionsProductTypeRequest` | `src/WalmartApIs/Requests/ProductTypeDefinitions/GetDefinitionsProductTypeRequest.cs` |
| `ProductTypeDefinition` | `src/WalmartApIs/Models/ProductTypeDefinition.cs` |
| `GetDefinitionsProductTypeError` | `src/WalmartApIs/Errors/GetDefinitionsProductTypeError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### GetTaxonomy

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `GetTaxonomy(GetTaxonomyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `category` ← `Category`, `locale` ← `Locale`
- **Returns**: `Taxonomy`
- **Result**: `Task<ApiResult<Taxonomy, GetTaxonomyError>> GetTaxonomyAsResult(GetTaxonomyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<GetTaxonomyError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 404, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `GetTaxonomyRequest` | `src/WalmartApIs/Requests/ProductTypeDefinitions/GetTaxonomyRequest.cs` |
| `Taxonomy` | `src/WalmartApIs/Models/Taxonomy.cs` |
| `GetTaxonomyError` | `src/WalmartApIs/Errors/GetTaxonomyError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

### SearchDefinitionsProductTypes

- **Server group**: `DefaultCatalogItems`
- **Auth**: `options.SellerAuth`
- **Signature**: `SearchDefinitionsProductTypes(SearchDefinitionsProductTypesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Query params (wire ← C#)**: `keywords` ← `Keywords`, `itemName` ← `ItemName`, `locale` ← `Locale`
- **Returns**: `ProductTypeList`
- **Result**: `Task<ApiResult<ProductTypeList, SearchDefinitionsProductTypesError>> SearchDefinitionsProductTypesAsResult(SearchDefinitionsProductTypesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<SearchDefinitionsProductTypesError>` — **Case A (typed)**
- **Error accessors**: `TryGetErrorList([NotNullWhen(true)] out ErrorList? value)` [400, 403, 429, 500] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `SearchDefinitionsProductTypesRequest` | `src/WalmartApIs/Requests/ProductTypeDefinitions/SearchDefinitionsProductTypesRequest.cs` |
| `ProductTypeList` | `src/WalmartApIs/Models/ProductTypeList.cs` |
| `SearchDefinitionsProductTypesError` | `src/WalmartApIs/Errors/SearchDefinitionsProductTypesError.cs` |
| `ErrorList` | `src/WalmartApIs/Models/ErrorList.cs` |

