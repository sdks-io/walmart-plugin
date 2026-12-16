---
title: "Walmart V3 → V4: Items, catalog search and taxonomy"
---

# Items, catalog search and taxonomy: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Reading, searching and retiring the seller's items; searching Walmart's catalog; taxonomy and item-spec lookups.
Bulk item setup and maintenance (V3 `POST /v3/feeds?feedType=MP_ITEM…`) is in [feeds.md](feeds.md).

V3 had one "items" API. V4 splits it in two:
- **Listings** (`/v4/items/listings/{seller-id}/…`): the seller's own offers. Every call needs the
  **seller ID in the path** and **`marketplaceIds` in the query** (required; `WALMART_US` for the US).
  Get the seller ID once from `sellers.getAccount` (`sellerId`) and cache it.
- **Catalog** (`/v4/catalog/items`): Walmart's product catalog, independent of the seller.

Listings responses only include the sections you ask for. Always pass `includedData` explicitly
(`summaries`, `attributes`, `issues`, `offers`, `fulfillmentAvailability`, `procurement`). The spec gives no default.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/items/{id}` <br>`getAnItem` | `GET /v4/items/listings/{seller-id}/{sku}` (`getListingsItem`) | direct | high | [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03) |
| `GET /v3/items` <br>`getAllItems` | `GET /v4/items/listings/{seller-id}` (`searchListingsItems`) | direct | medium | [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03) |
| `POST /v3/items/catalog/search` <br>`getCatalogSearch` | `GET /v4/items/listings/{seller-id}` (`searchListingsItems`) | direct | high | [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03) |
| `GET /v3/items/walmart/search` <br>`getSearchResult` | `GET /v4/catalog/items` (`searchCatalogItems`) | direct | medium | [BC-ITM-04](#bc-itm-04) |
| `DELETE /v3/items/{SKU}` <br>`retireAnItem` | `DELETE /v4/items/listings/{seller-id}/{sku}` (`deleteListingsItem`) | direct | high | — |
| `GET /v3/items/taxonomy` <br>`getTaxonomyResponse` | `GET /definitions/v4/taxonomy` (`getTaxonomy`) | merge | high | [BC-ITM-05](#bc-itm-05) |
| `GET /v3/utilities/taxonomy` <br>`getTaxonomyResponse` | `GET /definitions/v4/taxonomy` (`getTaxonomy`) | merge | high | [BC-ITM-05](#bc-itm-05) |
| `GET /v3/utilities/taxonomy/departments` <br>`getDepartmentList` | `GET /definitions/v4/taxonomy` (`getTaxonomy`) | merge | high | [BC-ITM-05](#bc-itm-05) |
| `GET /v3/utilities/taxonomy/departments/{departmentId}` <br>`getCategories` | `GET /definitions/v4/taxonomy` (`getTaxonomy`) | merge | high | [BC-ITM-05](#bc-itm-05) |
| `POST /v3/items/spec` <br>`getSpec` | `GET /definitions/v4/productTypes/{productType}` (`getDefinitionsProductType`) | direct | medium | [BC-ITM-06](#bc-itm-06) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `POST /v3/items/associations` <br>`getItemAssociations` | No V4 operation returns shipping-template / ship-node associations per item. | — |
| `GET /v3/items/groups/count` <br>`getVariantCount` | No variant-group count endpoint. | — |
| `GET /v3/items/count` <br>`getCountByStatus` | No count-by-status endpoint. | `searchListingsItems`: numberOfResults with a publishedStatus/lifecycleStatus filter gives the same count, one query per status. |
| `GET /v3/items/gtin-exemption/status` <br>`getGtinExemption` | No GTIN-exemption API. | — |
| `POST /v3/feeds?feedType=OMNI_RICH_MEDIA` <br>`richMediaOperation` | Rich media is not in V4 yet (portal mapping); keep the V3 OMNI_RICH_MEDIA feed. | — |
| `GET /v3/items/assets` <br>`getAllAssets` | Rich media is not in V4 yet. | — |
| `GET /v3/utilities/apiStatus` <br>`getApiPlatformStatus` | No API status endpoint. | — |

## `getAnItem`: `GET /v3/items/{id}`

- **V4:** `GET /v4/items/listings/{seller-id}/{sku}`, operation `getListingsItem` (listings-items). SDK: TS `client.listingsItems.getListingsItem` · Py `client.listings_items.get_listings_item` · C# `client.ListingsItems.GetListingsItem`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03)

`getListingsItem` looks up by **SKU only**. When the V3 call used `productIdType` other than `SKU`
(GTIN, UPC, ISBN, EAN, ITEM_ID), call `searchListingsItems` with `identifierType` = `gtin|upc|isbn|ean|itemId`
and `identifierValue` = the id instead.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `id` | `sku` | Only when productIdType=SKU; see note. |
| `productIdType` | **none** | SKU → getListingsItem; anything else → searchListingsItems.identifierType. |
| *(new)* | `seller-id` | From sellers.getAccount.sellerId. |
| *(new)* | `marketplaceIds` | Required. WALMART_US for the US. |
| *(new)* | `includedData` | Send summaries,offers,issues,attributes, or what the caller reads. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `ItemResponse[]` | — |  | Fields: see [field set `listing`](#fields-listing) below, relative to these roots.

## `getAllItems`: `GET /v3/items`

- **V4:** `GET /v4/items/listings/{seller-id}`, operation `searchListingsItems` (listings-items). SDK: TS `client.listingsItems.searchListingsItems` · Py `client.listings_items.search_listings_items` · C# `client.ListingsItems.SearchListingsItems`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `identifierType` | identifierType=sku and identifierValue=<sku>. |
| `lifecycleStatus` | `lifecycleStatus` | confidence: low; V4 accepts a list; the spec doesn't enumerate the values. Pass the V3 values through and verify. |
| `publishedStatus` | `publishedStatus` | confidence: low; As above. |
| `variantGroupId` | **none** | [BC-ITM-02](#bc-itm-02) |
| `limit` | `pageSize` |  |
| `offset` | `pageToken` | opaque token (see conventions) |
| `nextCursor` | `pageToken` | opaque token (see conventions) |
| *(new)* | `seller-id` |  |
| *(new)* | `marketplaceIds` |  |
| *(new)* | `includedData` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `totalItems` | `numberOfResults` |  |
| `nextCursor` | `pagination.nextToken` | opaque token (see conventions) |
| `ItemResponse[]` | `items[]` |  | Fields: see [field set `listing`](#fields-listing) below, relative to these roots.

## `getCatalogSearch`: `POST /v3/items/catalog/search`

- **V4:** `GET /v4/items/listings/{seller-id}`, operation `searchListingsItems` (listings-items). SDK: TS `client.listingsItems.searchListingsItems` · Py `client.listings_items.search_listings_items` · C# `client.ListingsItems.SearchListingsItems`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-01](#bc-itm-01), [BC-ITM-02](#bc-itm-02), [BC-ITM-03](#bc-itm-03)

Despite its V3 path (`/items/catalog/search`), this V3 call searches the **seller's own items**.
Its search fields, filters and sort options are the V4 `searchListingsItems` query parameters.
The V3 POST body becomes query parameters on a V4 GET.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `limit` | `pageSize` |  |
| `nextCursor` | `pageToken` | opaque token (see conventions) |
| `page` | `pageToken` | opaque token (see conventions); No page numbers; walk the tokens. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `query.field` | **none** | → query param identifierType (same values: productName, sku, gtin, wpid, upc, isbn, ean, itemId). |
| `query.value` | **none** | → query param identifierValue. |
| `filters[].field` | **none** | Each filter becomes its own query param: lifecycleStatus, publishedStatus, unpublishedReasons, inventoryStatus, fulfillmentType (op=equals; values → list). customerRating between → minCustomerRating/maxCustomerRating; price between → minPrice/maxPrice. num_reviews has no V4 filter (BC-ITM-03). |
| `filters[].op` | **none** | greater_than / less_than → only the min / max bound of the matching pair. |
| `filters[].values` | **none** | See filters[].field. |
| `sort.field` | **none** | → query param sortBy (same values). |
| `sort.order` | **none** | → query param sortOrder (ASC/DESC). |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `totalItems` | `numberOfResults` |  |
| `nextCursor` | `pagination.nextToken` | opaque token (see conventions) |
| `limit` | **none** | Not returned. |
| `status` | **none** | Not returned; use the HTTP status. |
| `payload[].sku` | `items[].sku` |  |
| `payload[].itemId` | `items[].summaries[].walmartItemId` |  |
| `payload[].productName` | `items[].summaries[].itemName` |  |
| `payload[].productType` | `items[].summaries[].productType` |  |
| `payload[].price.amount` | `items[].offers[].price.amount` | number → decimal string; Needs includedData=offers. |
| `payload[].price.unit` | `items[].offers[].price.currencyCode` |  |
| `payload[].publishedStatus.status` | `items[].summaries[].status` | confidence: low; [BC-ITM-01](#bc-itm-01) |
| `payload[].publishedStatus.reasons` | `items[].issues[]` | confidence: low; Issues carry code/message/severity instead of reason strings. Needs includedData=issues. |
| `payload[].wpid` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].upc` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].isbn` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].ean` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].gtin` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].brand` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].manufacturer` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].num_reviews` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].customerRating` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].fulfillmentType` | `items[].fulfillmentAvailability[].fulfillmentChannelCode` | confidence: low; Needs includedData=fulfillmentAvailability; values DEFAULT\|WFS. |
| `payload[].inventoryStatus` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].lifecycleStatus` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].shelf` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].mart` | `items[].summaries[].marketplaceId` |  |
| `payload[].shop_ref` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].shop_product_id` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].shop_variant_id` | **none** | [BC-ITM-03](#bc-itm-03) |
| `payload[].variantGroupId` | **none** | [BC-ITM-02](#bc-itm-02) |
| `payload[].variantGroupInfo` | **none** | [BC-ITM-02](#bc-itm-02) |

## `getSearchResult`: `GET /v3/items/walmart/search`

- **V4:** `GET /v4/catalog/items`, operation `searchCatalogItems` (catalog-items). SDK: TS `client.catalog.searchCatalogItems` · Py `client.catalog.search_catalog_items` · C# `client.Catalog.SearchCatalogItems`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-ITM-04](#bc-itm-04)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `query` | `keywords` |  |
| `upc` | `upc` |  |
| `gtin` | `gtin` |  |
| *(new)* | `marketplaceIds` | Required; one value (WALMART_US). |
| *(new)* | `includedData` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `items[].itemId` | `items[].walmartItemId` |  |
| `items[].images[].url` | `items[].images[].link` |  |
| `items[].productType` | `items[].productTypes[].productType` |  |
| `items[].title` | `items[].attributes` | confidence: low; V4 attributes is a free-form map of attribute name → values; the spec doesn't fix the key names. |
| `items[].description` | `items[].attributes` | confidence: low |
| `items[].brand` | `items[].attributes` | confidence: low |
| `items[].properties.variants` | `items[].relationships` | confidence: low; Relationship type VARIATION. |
| `items[].properties.variant_items_num` | `items[].variantCount` |  |
| `items[].properties.categories` | **none** | Not returned; refinements.classificationRefinements describe the result set, not each item. |
| `items[].price` | **none** | [BC-ITM-04](#bc-itm-04) |
| `items[].customerRating` | **none** | [BC-ITM-04](#bc-itm-04) |
| `items[].properties.num_reviews` | **none** | [BC-ITM-04](#bc-itm-04) |
| `items[].isMarketPlaceItem` | **none** | [BC-ITM-04](#bc-itm-04) |
| `items[].properties.next_day_eligible` | **none** | [BC-ITM-04](#bc-itm-04) |

## `retireAnItem`: `DELETE /v3/items/{SKU}`

- **V4:** `DELETE /v4/items/listings/{seller-id}/{sku}`, operation `deleteListingsItem` (listings-items). SDK: TS `client.listingsItems.deleteListingsItem` · Py `client.listings_items.delete_listings_item` · C# `client.ListingsItems.DeleteListingsItem`
- **Kind:** direct; **confidence:** high

`status: ACCEPTED` means the request was queued, not completed; `INVALID` comes with `issues[]`. Treat ACCEPTED like V3's success message.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `SKU` | `sku` |  |
| *(new)* | `seller-id` |  |
| *(new)* | `marketplaceIds` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `sku` |  |
| `message` | `status` | ACCEPTED \| INVALID, plus issues[] and submissionId. |

## `getTaxonomyResponse`: `GET /v3/items/taxonomy`

- **V4:** `GET /definitions/v4/taxonomy`, operation `getTaxonomy` (product-type-definitions). SDK: TS `client.productTypeDefinitions.getTaxonomy` · Py `client.product_type_definitions.get_taxonomy` · C# `client.ProductTypeDefinitions.GetTaxonomy`
- **Kind:** merge; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-05](#bc-itm-05)

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].category` | `categories[].category` |  |
| `payload[].subcategory[].subCategoryName` | `categories[].productTypeGroups[].productTypeGroupName` | confidence: medium; V4 hierarchy is category → product-type group → product type. |
| `payload[].subcategory[].subCategoryId` | **none** | [BC-ITM-05](#bc-itm-05) |
| `status` | **none** | Use the HTTP status. |

## `getTaxonomyResponse`: `GET /v3/utilities/taxonomy`

- **V4:** `GET /definitions/v4/taxonomy`, operation `getTaxonomy` (product-type-definitions). SDK: TS `client.productTypeDefinitions.getTaxonomy` · Py `client.product_type_definitions.get_taxonomy` · C# `client.ProductTypeDefinitions.GetTaxonomy`
- **Kind:** merge; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-05](#bc-itm-05)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | **none** | V4 taxonomy doesn't depend on the feed type or spec version. |
| `version` | **none** | As above. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].category` | `categories[].category` |  |
| `payload[].subcategory[].subCategoryName` | `categories[].productTypeGroups[].productTypeGroupName` | confidence: medium |
| `payload[].subcategory[].subCategoryId` | **none** | [BC-ITM-05](#bc-itm-05) |

## `getDepartmentList`: `GET /v3/utilities/taxonomy/departments`

- **V4:** `GET /definitions/v4/taxonomy`, operation `getTaxonomy` (product-type-definitions). SDK: TS `client.productTypeDefinitions.getTaxonomy` · Py `client.product_type_definitions.get_taxonomy` · C# `client.ProductTypeDefinitions.GetTaxonomy`
- **Kind:** merge; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-05](#bc-itm-05)

Call getTaxonomy with no `category` (V4 spec, verbatim intent).

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].superDepartment` | **none** | [BC-ITM-05](#bc-itm-05) |
| `payload[].superDepartmentId` | **none** | [BC-ITM-05](#bc-itm-05) |
| `payload[].departments[].departmentName` | `categories[].category` | confidence: medium |
| `payload[].departments[].departmentId` | **none** | [BC-ITM-05](#bc-itm-05); The category name is the identifier in V4. |

## `getCategories`: `GET /v3/utilities/taxonomy/departments/{departmentId}`

- **V4:** `GET /definitions/v4/taxonomy`, operation `getTaxonomy` (product-type-definitions). SDK: TS `client.productTypeDefinitions.getTaxonomy` · Py `client.product_type_definitions.get_taxonomy` · C# `client.ProductTypeDefinitions.GetTaxonomy`
- **Kind:** merge; **confidence:** high
- **Behaviour changes to raise:** [BC-ITM-05](#bc-itm-05)

Call getTaxonomy with `category` = the department/category **name** (V4 has no numeric department id).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `departmentId` | `category` | [BC-ITM-05](#bc-itm-05); Pass the name, not the id; keep a V3 id → name lookup if stored ids exist. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `response.departmentName` | `categories[].category` |  |
| `response.departmentId` | **none** | [BC-ITM-05](#bc-itm-05) |
| `response.category[].categoryName` | `categories[].productTypeGroups[].productTypeGroupName` | confidence: low |
| `response.category[].categoryId` | **none** | [BC-ITM-05](#bc-itm-05) |

## `getSpec`: `POST /v3/items/spec`

- **V4:** `GET /definitions/v4/productTypes/{productType}`, operation `getDefinitionsProductType` (product-type-definitions). SDK: TS `client.productTypeDefinitions.getDefinitionsProductType` · Py `client.product_type_definitions.get_definitions_product_type` · C# `client.ProductTypeDefinitions.GetDefinitionsProductType`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-ITM-06](#bc-itm-06)

One GET per product type (V3 took a list in one POST). V4 returns a JSON Schema for the product type's attributes (`schema`, `requirements`, `propertyGroups`).

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `productTypes[]` | **none** | Loop: one call per entry, productType in the path. |
| `feedType` | **none** | [BC-ITM-06](#bc-itm-06) |
| `version` | **none** | [BC-ITM-06](#bc-itm-06) |

## Fields: listing

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `sku` |  |
| `productName` | `summaries[].itemName` | includedData=summaries. |
| `productType` | `summaries[].productType` |  |
| `mart` | `summaries[].marketplaceId` |  |
| `publishedStatus` | `summaries[].status` | confidence: low; [BC-ITM-01](#bc-itm-01) |
| `unpublishedReasons.reason` | `issues[].message` | confidence: low; includedData=issues. Different vocabulary. |
| `price.amount` | `offers[].price.amount` | includedData=offers. Both are strings. |
| `price.currency` | `offers[].price.currencyCode` |  |
| `additionalAttributes` | `attributes` | confidence: low; includedData=attributes. V4 is a free-form map keyed by attribute name; V3 was a name/value list. |
| `wpid` | **none** | [BC-ITM-03](#bc-itm-03) |
| `upc` | **none** | [BC-ITM-03](#bc-itm-03); Read identifiers from catalog-items.getCatalogItem if needed. |
| `gtin` | **none** | [BC-ITM-03](#bc-itm-03) |
| `shelf` | **none** | [BC-ITM-03](#bc-itm-03) |
| `lifecycleStatus` | **none** | [BC-ITM-03](#bc-itm-03); Still usable as a search filter, but not returned. |
| `variantGroupId` | **none** | [BC-ITM-02](#bc-itm-02) |
| `variantGroupInfo` | **none** | [BC-ITM-02](#bc-itm-02) |
| *(new)* | `summaries[].walmartItemId` | New. |
| *(new)* | `fulfillmentAvailability[].quantity` | New (includedData=fulfillmentAvailability). |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-ITM-01

**Published-status vocabulary changed** — ℹ️ changed

- **V3:** publishedStatus (PUBLISHED, UNPUBLISHED, STAGE, …) with unpublishedReasons strings.
- **V4:** summaries[].status is BUYABLE | SUPPRESSED | DISCOVERABLE; problems come as issues[] (code, message, severity).
- **Impact:** Status checks, dashboards and alerting on unpublished items need new logic; there is no one-to-one value table.
- **Agent action:** Raise it, listing the V3 statuses the code branches on.

### BC-ITM-02

**Variant group data not returned for listings** — ⚠️ lossy

- **V3:** variantGroupId, variantGroupInfo (isPrimary, grouping attributes); filter by variantGroupId.
- **V4:** Not in listings responses or filters. Catalog items expose relationships[] (VARIATION) by Walmart item id.
- **Impact:** Variant-family management code loses its inputs.
- **Agent action:** Raise it.

### BC-ITM-03

**Identifiers and merchandising fields not returned in listing searches** — ⚠️ lossy

- **V3:** wpid, upc, gtin, isbn, ean, brand, manufacturer, shelf, num_reviews, customerRating, inventoryStatus, lifecycleStatus, shop_* fields.
- **V4:** Listings return summaries/offers/issues/attributes. Identifiers are only available from catalog-items.getCatalogItem; brand may appear in the free-form attributes.
- **Impact:** More calls to rebuild an item row; some fields can't be reproduced.
- **Agent action:** Raise it, listing the fields the code actually reads.

### BC-ITM-04

**Walmart catalog search drops price, ratings and marketplace flags** — ⚠️ lossy

- **V3:** getSearchResult returns price, customerRating, num_reviews, isMarketPlaceItem, next_day_eligible.
- **V4:** searchCatalogItems returns identifiers, images, product types, sales ranks, relationships and attributes. No price or rating.
- **Impact:** Competitive lookups that read price or rating break; for price, see pricing.getItemOffers (new in V4).
- **Agent action:** Raise it.

### BC-ITM-05

**Taxonomy uses names, not numeric ids; hierarchy changed** — ℹ️ changed

- **V3:** superDepartment → department → category (and category → subcategory) with numeric ids.
- **V4:** category → product-type group → product type, identified by name. The V4 spec also marks getTaxonomy 'seller exposure: pending decision'.
- **Impact:** Stored V3 ids can't be looked up; the endpoint may not be available to sellers.
- **Agent action:** Raise it. Note that availability of getTaxonomy is unconfirmed.

### BC-ITM-06

**Item spec is per product type, not per feed type/version** — ℹ️ changed

- **V3:** POST /v3/items/spec with feedType + version + productTypes[].
- **V4:** GET one product type's attribute JSON Schema; no feed type or spec version.
- **Impact:** Tooling that pins a spec version (e.g. 4.8, 5.0) or validates feed files against it needs review.
- **Agent action:** Raise it.

