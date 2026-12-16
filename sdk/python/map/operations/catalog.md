<!-- Generated file — do not edit; regenerated with the SDK. -->

# Catalog — operations

Accessor: `client.catalog` · Source: `walmart_apis/apis/catalog.py` · 2 operations

Each `###` block is one operation and assumes `sdk-map.md` is loaded: blocks omit what its invariants table covers and are otherwise self-contained, so chunk at block level. Signatures are the sync parsed spelling; the async and raw spellings take the same parameter names, the async ones typing `request_options` as `AsyncRequestOptionsOrDict` (see sdk-map.md). **Type sources** names the module declaring each type an operation mentions, so resolving a body, return or error payload is a lookup rather than a search; the runtime types `RawError` and `ApiResult` are excluded.

### client.catalog.get_catalog_item

- **Route**: `GET /v4/catalog/items/{gtin}`
- **Auth**: `seller_auth`
- **Server**: `default_catalog_items`
- **Signature**: `def get_catalog_item(gtin: str, marketplace_ids: list[str], *, included_data: list[IncludedDatumOrStr] | None = None, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `gtin`, `marketplace_ids`
- **Params**: `gtin` — path · `marketplace_ids` — query `marketplaceIds` (comma-separated) · `included_data` — query `includedData` (comma-separated)
- **Returns (parsed)**: `Item`
- **Returns (raw)**: `ApiResult[Item, GetCatalogItemErrorBody]`
- **Error**: `GetCatalogItemErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorList` [400, 403, 404, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `IncludedDatumOrStr` | `walmart_apis/models/enums/included_datum.py` |
| `Item` | `walmart_apis/models/item.py` |
| `GetCatalogItemErrorBody` | `walmart_apis/errors/get_catalog_item_error.py` |
| `ErrorList` | `walmart_apis/models/error_list.py` |

### client.catalog.search_catalog_items

- **Route**: `GET /v4/catalog/items`
- **Auth**: `seller_auth`
- **Server**: `default_catalog_items`
- **Signature**: `def search_catalog_items(marketplace_ids: list[str], *, keywords: str | None = None, walmart_item_ids: str | None = None, seller_sku: str | None = None, gtin: str | None = None, upc: str | None = None, included_data: list[IncludedDatumOrStr] | None = None, page_size: int | None = 10, page_token: str | None = None, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `marketplace_ids`
- **Params**: `marketplace_ids` — query `marketplaceIds` (comma-separated) · `keywords` — query · `walmart_item_ids` — query `walmartItemIds` · `seller_sku` — query `sellerSku` · `gtin` — query · `upc` — query · `included_data` — query `includedData` (comma-separated) · `page_size` — query `pageSize` · `page_token` — query `pageToken`
- **Returns (parsed)**: `ItemSearchResults`
- **Returns (raw)**: `ApiResult[ItemSearchResults, SearchCatalogItemsErrorBody]`
- **Error**: `SearchCatalogItemsErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorList` [400, 403, 404, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `IncludedDatumOrStr` | `walmart_apis/models/enums/included_datum.py` |
| `ItemSearchResults` | `walmart_apis/models/item_search_results.py` |
| `SearchCatalogItemsErrorBody` | `walmart_apis/errors/search_catalog_items_error.py` |
| `ErrorList` | `walmart_apis/models/error_list.py` |

