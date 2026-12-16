<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProductPricing — operations

Accessor: `client.productPricing` · Source: `src/resources/product-pricing.ts` · 8 operations · Request and error types: namespace `ProductPricing`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBuyboxOfferExpectedPriceBatch

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBuyboxOfferExpectedPriceBatch(request: ProductPricing.GetBuyboxOfferExpectedPriceBatchRequestParams, options?: RequestOptions): ApiPromise<GetBuyboxOfferExpectedPriceBatchResponse, ProductPricing.GetBuyboxOfferExpectedPriceBatchError>`
- **Wire**: `POST /v4/pricing/product-batches/offer/buybox-offer-expected-price`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBuyboxOfferExpectedPriceBatchResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetBuyboxOfferExpectedPriceBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetBuyboxOfferExpectedPriceBatchRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetBuyboxOfferExpectedPriceBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBuyboxOfferExpectedPriceBatchRequest` | `getBuyboxOfferExpectedPriceBatchRequestSchema` | `src/models/get-buybox-offer-expected-price-batch-request.ts` |
| `GetBuyboxOfferExpectedPriceBatchResponse` | `getBuyboxOfferExpectedPriceBatchResponseSchema` | `src/models/get-buybox-offer-expected-price-batch-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getCompetitivePricing

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCompetitivePricing(request?: ProductPricing.GetCompetitivePricingRequest, options?: RequestOptions): ApiPromise<GetPricingResponse, ProductPricing.GetCompetitivePricingError>`
- **Wire**: `GET /v4/pricing/products/competitive-price`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPricingResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetCompetitivePricingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetCompetitivePricingRequest` (4):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `itemType` | `query` | `ItemType` | `ItemType` | no | `ItemType.Sku` | — |
| `skus` | `query` | `Skus` | `string[]` | no | — | `csv` |
| `walmartItemIds` | `query` | — | `string[]` | no | — | `csv` |
| `customerType` | `query` | `CustomerType` | `CustomerType` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ItemType` | `itemTypeSchema` | `src/models/item-type.ts` |
| `CustomerType` | `customerTypeSchema` | `src/models/customer-type.ts` |
| `GetPricingResponse` | `getPricingResponseSchema` | `src/models/get-pricing-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getCompetitiveSummary

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCompetitiveSummary(request: ProductPricing.GetCompetitiveSummaryRequest, options?: RequestOptions): ApiPromise<CompetitiveSummaryBatchResponse, ProductPricing.GetCompetitiveSummaryError>`
- **Wire**: `POST /v4/pricing/product-batches/items/competitive-summary`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CompetitiveSummaryBatchResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetCompetitiveSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetCompetitiveSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CompetitiveSummaryBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CompetitiveSummaryBatchRequest` | `competitiveSummaryBatchRequestSchema` | `src/models/competitive-summary-batch-request.ts` |
| `CompetitiveSummaryBatchResponse` | `competitiveSummaryBatchResponseSchema` | `src/models/competitive-summary-batch-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getItemOffers

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getItemOffers(request: ProductPricing.GetItemOffersRequest, options?: RequestOptions): ApiPromise<GetOffersResponse, ProductPricing.GetItemOffersError>`
- **Wire**: `GET /v4/pricing/products/items/{item-id}/offers`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOffersResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetItemOffersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetItemOffersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `itemId` | `path` | `item-id` | `string` | yes |
| `itemCondition` | `query` | `ItemCondition` | `ConditionTypeProductPricing` | yes |
| `customerType` | `query` | `CustomerType` | `CustomerType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConditionTypeProductPricing` | `conditionTypeProductPricingSchema` | `src/models/condition-type-product-pricing.ts` |
| `CustomerType` | `customerTypeSchema` | `src/models/customer-type.ts` |
| `GetOffersResponse` | `getOffersResponseSchema` | `src/models/get-offers-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getItemOffersBatch

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getItemOffersBatch(request: ProductPricing.GetItemOffersBatchRequestParams, options?: RequestOptions): ApiPromise<GetItemOffersBatchResponse, ProductPricing.GetItemOffersBatchError>`
- **Wire**: `POST /v4/pricing/product-batches/item-offers`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetItemOffersBatchResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetItemOffersBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetItemOffersBatchRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetItemOffersBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetItemOffersBatchRequest` | `getItemOffersBatchRequestSchema` | `src/models/get-item-offers-batch-request.ts` |
| `GetItemOffersBatchResponse` | `getItemOffersBatchResponseSchema` | `src/models/get-item-offers-batch-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getListingOffers

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getListingOffers(request: ProductPricing.GetListingOffersRequest, options?: RequestOptions): ApiPromise<GetOffersResponse, ProductPricing.GetListingOffersError>`
- **Wire**: `GET /v4/pricing/products/listings/{seller-sku}/offers`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOffersResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetListingOffersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetListingOffersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sellerSku` | `path` | `seller-sku` | `string` | yes |
| `itemCondition` | `query` | `ItemCondition` | `ConditionTypeProductPricing` | yes |
| `customerType` | `query` | `CustomerType` | `CustomerType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConditionTypeProductPricing` | `conditionTypeProductPricingSchema` | `src/models/condition-type-product-pricing.ts` |
| `CustomerType` | `customerTypeSchema` | `src/models/customer-type.ts` |
| `GetOffersResponse` | `getOffersResponseSchema` | `src/models/get-offers-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getListingOffersBatch

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getListingOffersBatch(request: ProductPricing.GetListingOffersBatchRequestParams, options?: RequestOptions): ApiPromise<GetListingOffersBatchResponse, ProductPricing.GetListingOffersBatchError>`
- **Wire**: `POST /v4/pricing/product-batches/listing-offers`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetListingOffersBatchResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetListingOffersBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetListingOffersBatchRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetListingOffersBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetListingOffersBatchRequest` | `getListingOffersBatchRequestSchema` | `src/models/get-listing-offers-batch-request.ts` |
| `GetListingOffersBatchResponse` | `getListingOffersBatchResponseSchema` | `src/models/get-listing-offers-batch-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

### getPricing

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPricing(request?: ProductPricing.GetPricingRequest, options?: RequestOptions): ApiPromise<GetPricingResponse, ProductPricing.GetPricingError>`
- **Wire**: `GET /v4/pricing/products/price`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPricingResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ProductPricing.GetPricingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `ErrorCatalogItems[]` · `"error403"` [403] `ErrorCatalogItems[]` · `"error404"` [404] `ErrorCatalogItems[]` · `"error429"` [429] `ErrorCatalogItems[]` · `"error500"` [500] `ErrorCatalogItems[]` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProductPricing.GetPricingRequest` (5):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `itemType` | `query` | `ItemType` | `ItemType` | no | `ItemType.Sku` | — |
| `skus` | `query` | `Skus` | `string[]` | no | — | `csv` |
| `walmartItemIds` | `query` | — | `string[]` | no | — | `csv` |
| `itemCondition` | `query` | `ItemCondition` | `ConditionTypeProductPricing` | no | — | — |
| `offerType` | `query` | `OfferType` | `OfferCustomerType` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ItemType` | `itemTypeSchema` | `src/models/item-type.ts` |
| `ConditionTypeProductPricing` | `conditionTypeProductPricingSchema` | `src/models/condition-type-product-pricing.ts` |
| `OfferCustomerType` | `offerCustomerTypeSchema` | `src/models/offer-customer-type.ts` |
| `GetPricingResponse` | `getPricingResponseSchema` | `src/models/get-pricing-response.ts` |
| `ErrorCatalogItems` | `errorCatalogItemsSchema` | `src/models/error-catalog-items.ts` |

