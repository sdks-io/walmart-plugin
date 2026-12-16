<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProductTypeDefinitions — operations

Accessor: `client.productTypeDefinitions` · Source: `src/resources/product-type-definitions.ts` · 3 operations · Request and error types: namespace `ProductTypeDefinitions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDefinitionsProductType

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDefinitionsProductType(request: ProductTypeDefinitions.GetDefinitionsProductTypeRequest, options?: RequestOptions): ApiPromise<ProductTypeDefinition, ProductTypeDefinitions.GetDefinitionsProductTypeError>`
- **Wire**: `GET /definitions/v4/productTypes/{productType}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProductTypeDefinition`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductTypeDefinitions.GetDefinitionsProductTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductTypeDefinitions.GetDefinitionsProductTypeRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `productType` | `path` | `string` | yes | — |
| `sellerId` | `query` | `string` | no | — |
| `locale` | `query` | `string` | no | `"en_US"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProductTypeDefinition` | `productTypeDefinitionSchema` | `src/models/product-type-definition.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getTaxonomy

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTaxonomy(request?: ProductTypeDefinitions.GetTaxonomyRequest, options?: RequestOptions): ApiPromise<Taxonomy, ProductTypeDefinitions.GetTaxonomyError>`
- **Wire**: `GET /definitions/v4/taxonomy`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Taxonomy`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductTypeDefinitions.GetTaxonomyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductTypeDefinitions.GetTaxonomyRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `category` | `query` | `string` | no | — |
| `locale` | `query` | `string` | no | `"en_US"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Taxonomy` | `taxonomySchema` | `src/models/taxonomy.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### searchDefinitionsProductTypes

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchDefinitionsProductTypes(request?: ProductTypeDefinitions.SearchDefinitionsProductTypesRequest, options?: RequestOptions): ApiPromise<ProductTypeList, ProductTypeDefinitions.SearchDefinitionsProductTypesError>`
- **Wire**: `GET /definitions/v4/productTypes`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProductTypeList`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductTypeDefinitions.SearchDefinitionsProductTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductTypeDefinitions.SearchDefinitionsProductTypesRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `keywords` | `query` | `string` | no | — |
| `itemName` | `query` | `string` | no | — |
| `locale` | `query` | `string` | no | `"en_US"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProductTypeList` | `productTypeListSchema` | `src/models/product-type-list.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

