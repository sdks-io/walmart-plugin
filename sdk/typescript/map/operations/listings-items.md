<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListingsItems — operations

Accessor: `client.listingsItems` · Source: `src/resources/listings-items.ts` · 5 operations · Request and error types: namespace `ListingsItems`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteListingsItem

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteListingsItem(request: ListingsItems.DeleteListingsItemRequest, options?: RequestOptions): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.DeleteListingsItemError>`
- **Wire**: `DELETE /v4/items/listings/{seller-id}/{sku}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListingsItemSubmissionResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ListingsItems.DeleteListingsItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListingsItems.DeleteListingsItemRequest` (4):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `sellerId` | `path` | `seller-id` | `string` | yes | — | — |
| `sku` | `path` | — | `string` | yes | — | — |
| `marketplaceIds` | `query` | — | `string[]` | yes | — | `csv` |
| `issueLocale` | `query` | — | `string` | no | `"en_US"` | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListingsItemSubmissionResponse` | `listingsItemSubmissionResponseSchema` | `src/models/listings-item-submission-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getListingsItem

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getListingsItem(request: ListingsItems.GetListingsItemRequest, options?: RequestOptions): ApiPromise<ItemListingsItems, ListingsItems.GetListingsItemError>`
- **Wire**: `GET /v4/items/listings/{seller-id}/{sku}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ItemListingsItems`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ListingsItems.GetListingsItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListingsItems.GetListingsItemRequest` (5):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `sellerId` | `path` | `seller-id` | `string` | yes | — | — |
| `sku` | `path` | — | `string` | yes | — | — |
| `marketplaceIds` | `query` | — | `string[]` | yes | — | `csv` |
| `issueLocale` | `query` | — | `string` | no | `"en_US"` | — |
| `includedData` | `query` | — | `IncludedDatumListingsItems[]` | no | — | `csv` |

| Type | Schema value | Source |
| --- | --- | --- |
| `IncludedDatumListingsItems` | `includedDatumListingsItemsSchema` | `src/models/included-datum-listings-items.ts` |
| `ItemListingsItems` | `itemListingsItemsSchema` | `src/models/item-listings-items.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### patchListingsItem

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `patchListingsItem(request: ListingsItems.PatchListingsItemRequest, options?: RequestOptions): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.PatchListingsItemError>`
- **Wire**: `PATCH /v4/items/listings/{seller-id}/{sku}`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListingsItemSubmissionResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ListingsItems.PatchListingsItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListingsItems.PatchListingsItemRequest` (5):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `sellerId` | `path` | `seller-id` | `string` | yes | — | — |
| `sku` | `path` | — | `string` | yes | — | — |
| `marketplaceIds` | `query` | — | `string[]` | yes | — | `csv` |
| `issueLocale` | `query` | — | `string` | no | `"en_US"` | — |
| `body` | `body` | — | `ListingsItemPatchRequest` | yes | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListingsItemPatchRequest` | `listingsItemPatchRequestSchema` | `src/models/listings-item-patch-request.ts` |
| `ListingsItemSubmissionResponse` | `listingsItemSubmissionResponseSchema` | `src/models/listings-item-submission-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### putListingsItem

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putListingsItem(request: ListingsItems.PutListingsItemRequest, options?: RequestOptions): ApiPromise<ListingsItemSubmissionResponse, ListingsItems.PutListingsItemError>`
- **Wire**: `PUT /v4/items/listings/{seller-id}/{sku}`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListingsItemSubmissionResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ListingsItems.PutListingsItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListingsItems.PutListingsItemRequest` (5):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `sellerId` | `path` | `seller-id` | `string` | yes | — | — |
| `sku` | `path` | — | `string` | yes | — | — |
| `marketplaceIds` | `query` | — | `string[]` | yes | — | `csv` |
| `issueLocale` | `query` | — | `string` | no | `"en_US"` | — |
| `body` | `body` | — | `ListingsItemPutRequest` | yes | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListingsItemPutRequest` | `listingsItemPutRequestSchema` | `src/models/listings-item-put-request.ts` |
| `ListingsItemSubmissionResponse` | `listingsItemSubmissionResponseSchema` | `src/models/listings-item-submission-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### searchListingsItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchListingsItems(request: ListingsItems.SearchListingsItemsRequest, options?: RequestOptions): ApiPromise<ItemSearchResultsListingsItems, ListingsItems.SearchListingsItemsError>`
- **Wire**: `GET /v4/items/listings/{seller-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ItemSearchResultsListingsItems`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ListingsItems.SearchListingsItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListingsItems.SearchListingsItemsRequest` (18):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `sellerId` | `path` | `seller-id` | `string` | yes | — | — |
| `marketplaceIds` | `query` | — | `string[]` | yes | — | `csv` |
| `includedData` | `query` | — | `IncludedDatumSearchListingsItems[]` | no | — | `csv` |
| `identifierType` | `query` | — | `IdentifierTypeListingsItems` | no | — | — |
| `identifierValue` | `query` | — | `string` | no | — | — |
| `lifecycleStatus` | `query` | — | `string[]` | no | — | `csv` |
| `publishedStatus` | `query` | — | `string[]` | no | — | `csv` |
| `unpublishedReasons` | `query` | — | `string[]` | no | — | `csv` |
| `inventoryStatus` | `query` | — | `string[]` | no | — | `csv` |
| `fulfillmentType` | `query` | — | `string[]` | no | — | `csv` |
| `minCustomerRating` | `query` | — | `number` | no | — | — |
| `maxCustomerRating` | `query` | — | `number` | no | — | — |
| `minPrice` | `query` | — | `number` | no | — | — |
| `maxPrice` | `query` | — | `number` | no | — | — |
| `sortBy` | `query` | — | `SortBy` | no | — | — |
| `sortOrder` | `query` | — | `SortOrder` | no | `SortOrder.Asc` | — |
| `pageSize` | `query` | — | `number` | no | `10` | — |
| `pageToken` | `query` | — | `string` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `IncludedDatumSearchListingsItems` | `includedDatumSearchListingsItemsSchema` | `src/models/included-datum-search-listings-items.ts` |
| `IdentifierTypeListingsItems` | `identifierTypeListingsItemsSchema` | `src/models/identifier-type-listings-items.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `ItemSearchResultsListingsItems` | `itemSearchResultsListingsItemsSchema` | `src/models/item-search-results-listings-items.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

