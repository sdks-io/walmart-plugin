---
title: "Walmart V3 → V4: Inventory and lag time"
---

# Inventory and lag time: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Single-node and multi-node inventory reads and updates, WFS inventory, and fulfillment lag time.

- `sku` moves from the query string (V3 `/v3/inventory?sku=`) into the path (`/v4/inventory/items/{sku}`). URL-encode it.
- V4 reads return **several quantities per ship node** (`onHandQuantity`, `fulfillableQuantity`,
  reserved, inbound, unfulfillable, researching) where V3 returned one. See BC-INV-01 before mapping a quantity.
- V4 writes take a plain integer `quantity` (V3: `{ unit: "EACH", amount }`).
- Inventory **feeds** (`feedType=inventory|MP_INVENTORY`) and **lag-time feeds** are covered in [feeds.md](feeds.md).
- **Don't set lag time through the inventory endpoints.** `updateInventoryForSku` / `bulkUpdateInventory` accept
  `fulfillmentLag`, but `quantity` is required, so a lag-only change would overwrite stock. Use the `LAG_TIME` feed.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/inventory` <br>`getInventory` | `GET /v4/inventory/items/{sku}` (`getInventoryForSku`) | direct | high | [BC-INV-01](#bc-inv-01) |
| `PUT /v3/inventory` <br>`updateInventoryForAnItem` | `PUT /v4/inventory/items/{sku}` (`updateInventoryForSku`) | direct | high | [BC-INV-02](#bc-inv-02) |
| `GET /v3/inventories/{sku}` <br>`getMultiNodeInventoryForSkuAndAllShipnodes` | `GET /v4/inventory/items/{sku}` (`getInventoryForSku`) | direct | medium | [BC-INV-01](#bc-inv-01) |
| `PUT /v3/inventories/{sku}` <br>`updateMultiNodeInventory` | `POST /v4/inventory/items/bulk` (`bulkUpdateInventory`) | direct | medium | [BC-INV-02](#bc-inv-02), [BC-INV-03](#bc-inv-03) |
| `GET /v3/inventories` <br>`getMultiNodeInventoryForAllSkuAndAllShipNodes` | `GET /v4/inventory/items` (`getInventorySummaries`) | direct | medium | [BC-INV-01](#bc-inv-01) |
| `GET /v3/fulfillment/inventory` <br>`getWFSInventory` | `GET /v4/inventory/items/wfs` (`getWfsInventoryItems`) | direct | medium | [BC-INV-04](#bc-inv-04) |
| `GET /v3/wfs/inventory` <br>`getWFSInventoryDetails` | `GET /v4/inventory/items/wfs` (`getWfsInventoryItems`) | direct | medium | [BC-INV-04](#bc-inv-04) |
| `GET /v3/report/wfs/getInventoryHealthReport` <br>`getInventoryHealthReport` | `GET /v4/inventory/items/wfs` (`getWfsInventoryItems`) | direct | low | [BC-INV-05](#bc-inv-05) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/lagtime` <br>`getLagTime` | No V4 read returns fulfillment lag time. | `createReport`: reportType LAGTIME (async, all SKUs). |

## `getInventory`: `GET /v3/inventory`

- **V4:** `GET /v4/inventory/items/{sku}`, operation `getInventoryForSku` (inventory). SDK: TS `client.inventory.getInventoryForSku` · Py `client.inventory.get_inventory_for_sku` · C# `client.Inventory.GetInventoryForSku`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-INV-01](#bc-inv-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `sku` | Query → path. |
| `shipNode` | `shipNode` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `sellerSku` |  |
| `quantity.amount` | `inventoryDetails[].onHandQuantity` | see note; confidence: low; [BC-INV-01](#bc-inv-01); V4 returns an array per ship node. Pick the entry whose shipNode matches the request (or the only entry). See BC-INV-01 for which quantity to read. |
| `quantity.unit` | **none** | Always EACH; V4 quantities are plain integers. |
| `inventoryAvailableDate` | `inventoryDetails[].inventoryAvailableDate` |  |
| *(new)* | `inventoryDetails[].fulfillableQuantity` | New. Candidate for 'available to sell'; see BC-INV-01. |

## `updateInventoryForAnItem`: `PUT /v3/inventory`

- **V4:** `PUT /v4/inventory/items/{sku}`, operation `updateInventoryForSku` (inventory). SDK: TS `client.inventory.updateInventoryForSku` · Py `client.inventory.update_inventory_for_sku` · C# `client.Inventory.UpdateInventoryForSku`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-INV-02](#bc-inv-02)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `sku` | Query → path. Drop the duplicate sku from the body. |
| `shipNode` | **none** | Moves into the body (shipNode). |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | **none** | Path parameter only. |
| `quantity.amount` | `quantity` | see note; number → integer. |
| `quantity.unit` | **none** | Always EACH; drop. |
| `inventoryAvailableDate` | **none** | [BC-INV-02](#bc-inv-02) |
| *(new)* | `shipNode` | From the V3 shipNode query param. |
| *(new)* | `fulfillmentLag` | Optional. Leave it unset unless the V3 code also changed lag time in this flow. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `sellerSku` |  |
| `quantity.amount` | `quantity` |  |
| `quantity.unit` | **none** | Not returned. |
| `inventoryAvailableDate` | **none** | [BC-INV-02](#bc-inv-02) |
| *(new)* | `updatedAt` |  |

## `getMultiNodeInventoryForSkuAndAllShipnodes`: `GET /v3/inventories/{sku}`

- **V4:** `GET /v4/inventory/items/{sku}`, operation `getInventoryForSku` (inventory). SDK: TS `client.inventory.getInventoryForSku` · Py `client.inventory.get_inventory_for_sku` · C# `client.Inventory.GetInventoryForSku`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INV-01](#bc-inv-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `sku` |  |
| `shipNode` | `shipNode` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `sellerSku` |  |
| `nodes[].shipNode` | `inventoryDetails[].shipNode` |  |
| `nodes[].inputQty.amount` | `inventoryDetails[].onHandQuantity` | confidence: low; [BC-INV-01](#bc-inv-01) |
| `nodes[].availToSellQty.amount` | `inventoryDetails[].fulfillableQuantity` | confidence: medium; [BC-INV-01](#bc-inv-01) |
| `nodes[].reservedQty.amount` | `inventoryDetails[].reservedQuantity.totalReservedQuantity` | confidence: medium |
| `nodes[].inventoryAvailableDate` | `inventoryDetails[].inventoryAvailableDate` |  |
| `nodes[].errors` | **none** | No per-node errors in V4 reads; failures come back as an RFC 9457 error response. |

## `updateMultiNodeInventory`: `PUT /v3/inventories/{sku}`

- **V4:** `POST /v4/inventory/items/bulk`, operation `bulkUpdateInventory` (inventory). SDK: TS `client.inventory.bulkUpdateInventory` · Py `client.inventory.bulk_update_inventory` · C# `client.Inventory.BulkUpdateInventory`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INV-02](#bc-inv-02), [BC-INV-03](#bc-inv-03)

Walmart's portal mapping routes this to `updateInventoryForSku` (one call per node). `bulkUpdateInventory` does the
same in fewer calls; either is fine.
Send one `items[]` entry per V3 node: the same `sellerSku`, a different `shipNode`. **At most 10 entries per request**
(an 11th returns 400). Chunk larger updates. The response lists `succeeded[]` and `errors[]` per SKU,
so a partial failure is a 200: check `errors[]`.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | **none** | Copy it into every items[].sellerSku. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `inventories.nodes[].shipNode` | `items[].shipNode` |  |
| `inventories.nodes[].inputQty.amount` | `items[].quantity` | see note; number → integer. |
| `inventories.nodes[].inputQty.unit` | **none** | Always EACH; drop. |
| `inventories.nodes[].inventoryAvailableDate` | **none** | [BC-INV-02](#bc-inv-02) |
| *(new)* | `items[].sellerSku` | From the V3 path sku. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `sku` | `succeeded[].sellerSku` |  |
| `nodes[].status` | **none** | [BC-INV-03](#bc-inv-03) |
| *(new)* | `errors[]` | Per-SKU failures; check on every 200. |

## `getMultiNodeInventoryForAllSkuAndAllShipNodes`: `GET /v3/inventories`

- **V4:** `GET /v4/inventory/items`, operation `getInventorySummaries` (inventory). SDK: TS `client.inventory.getInventorySummaries` · Py `client.inventory.get_inventory_summaries` · C# `client.Inventory.GetInventorySummaries`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INV-01](#bc-inv-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `limit` | `pageSize` |  |
| `nextCursor` | `nextToken` | opaque token (see conventions) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `meta.nextCursor` | `pagination.nextToken` | opaque token (see conventions) |
| `meta.totalCount` | `pagination.totalCount` |  |
| `elements.inventories[].sku` | `inventorySummaries[].sellerSku` |  |
| `elements.inventories[].nodes[].shipNode` | `inventorySummaries[].inventoryDetails[].shipNode` |  |
| `elements.inventories[].nodes[].inputQty.amount` | `inventorySummaries[].inventoryDetails[].onHandQuantity` | confidence: low; [BC-INV-01](#bc-inv-01) |
| `elements.inventories[].nodes[].availToSellQty.amount` | `inventorySummaries[].inventoryDetails[].fulfillableQuantity` | confidence: medium; [BC-INV-01](#bc-inv-01) |
| `elements.inventories[].nodes[].reservedQty.amount` | `inventorySummaries[].inventoryDetails[].reservedQuantity.totalReservedQuantity` | confidence: medium |

## `getWFSInventory`: `GET /v3/fulfillment/inventory`

- **V4:** `GET /v4/inventory/items/wfs`, operation `getWfsInventoryItems` (inventory). SDK: TS `client.wfsInventory.getWfsInventoryItems` · Py `client.wfs_inventory.get_wfs_inventory_items` · C# `client.WfsInventory.GetWfsInventoryItems`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INV-04](#bc-inv-04)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `skus` |  |
| `limit` | `pageSize` | Max 300 per page. |
| `offset` | `nextToken` | opaque token (see conventions) |
| `fromModifiedDate` | **none** | [BC-INV-04](#bc-inv-04) |
| `toModifiedDate` | **none** | [BC-INV-04](#bc-inv-04) |
| `shipNodeType` | **none** | [BC-INV-04](#bc-inv-04) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `headers.totalCount` | `pagination.totalCount` |  |
| `headers.limit` | **none** | Not returned. |
| `headers.offset` | `pagination.nextToken` | opaque token (see conventions) |
| `payload.inventory[].sku` | `inventorySummaries[].sellerSku` |  |
| `payload.inventory[].shipNodes[].availToSellQty` | `inventorySummaries[].inventoryDetails.fulfillableQuantity` | confidence: medium; V4 WFS rows have one inventoryDetails object, not a list of ship nodes. |
| `payload.inventory[].shipNodes[].onHandQty` | `inventorySummaries[].inventoryDetails.onHandQuantity` |  |
| `payload.inventory[].shipNodes[].modifiedDate` | `inventorySummaries[].lastUpdated` | see note; V4 is a date-time string. |
| `payload.inventory[].shipNodes[].shipNodeType` | **none** | [BC-INV-04](#bc-inv-04) |

## `getWFSInventoryDetails`: `GET /v3/wfs/inventory`

- **V4:** `GET /v4/inventory/items/wfs`, operation `getWfsInventoryItems` (inventory). SDK: TS `client.wfsInventory.getWfsInventoryItems` · Py `client.wfs_inventory.get_wfs_inventory_items` · C# `client.WfsInventory.GetWfsInventoryItems`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INV-04](#bc-inv-04)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `sku` | `skus` |  |
| `limit` | `pageSize` | Max 300 per page. |
| `offset` | `nextToken` | opaque token (see conventions) |
| `gtin` | **none** | [BC-INV-04](#bc-inv-04) |
| `customerFavorite` | **none** | [BC-INV-04](#bc-inv-04) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `headers.totalCount` | `pagination.totalCount` |  |
| `headers.offset` | `pagination.nextToken` | opaque token (see conventions) |
| `headers.limit` | **none** | Not returned. |
| `payload.inventory[].itemInformation.sku` | `inventorySummaries[].sellerSku` |  |
| `payload.inventory[].itemInformation.itemName` | `inventorySummaries[].productName` |  |
| `payload.inventory[].itemInformation.gtin` | `inventorySummaries[].gtin` |  |
| `payload.inventory[].itemInformation.itemID` | `inventorySummaries[].walmartItemId` |  |
| `payload.inventory[].itemInformation.offerID` | `inventorySummaries[].offerId` |  |
| `payload.inventory[].itemInformation.brand` | `inventorySummaries[].brand` |  |
| `payload.inventory[].itemInformation.itemCondition` | `inventorySummaries[].condition` | confidence: medium; V4 is an enum (NewItem, UsedLikeNew, …); V3 was free text. Compare case-insensitively. |
| `payload.inventory[].inventoryData.publishingStatus` | `inventorySummaries[].inventoryDetails.publishingStatus` |  |
| `payload.inventory[].inventoryData.itemLifecycle` | `inventorySummaries[].inventoryDetails.itemLifecycle` |  |
| `payload.inventory[].inventoryData.stockStatus` | `inventorySummaries[].inventoryDetails.stockStatus` |  |
| `payload.inventory[].inventoryData.availableUnits` | `inventorySummaries[].inventoryDetails.fulfillableQuantity` | confidence: medium |
| `payload.inventory[].inventoryData.reservedUnits` | `inventorySummaries[].inventoryDetails.reservedQuantity.totalReservedQuantity` |  |
| `payload.inventory[].inventoryData.inboundUnits` | `inventorySummaries[].inventoryDetails.inboundQuantity` |  |
| `payload.inventory[].inventoryData.onhandUnits` | `inventorySummaries[].inventoryDetails.onHandQuantity` |  |
| `payload.inventory[].inventoryData.unavailableUnits.inventoryReviewUnits` | `inventorySummaries[].inventoryDetails.unavailableQuantity.inventoryReviewUnits` |  |
| `payload.inventory[].inventoryData.unavailableUnits.inventoryMovementUnits` | `inventorySummaries[].inventoryDetails.unavailableQuantity.inventoryMovementUnits` |  |
| `payload.inventory[].inventoryData.inventoryAge.0To90days` | `inventorySummaries[].inventoryDetails.inventoryAge.days0To90` |  |
| `payload.inventory[].inventoryData.inventoryAge.91To180days` | `inventorySummaries[].inventoryDetails.inventoryAge.days91To180` |  |
| `payload.inventory[].inventoryData.inventoryAge.181To270days` | `inventorySummaries[].inventoryDetails.inventoryAge.days181To270` |  |
| `payload.inventory[].inventoryData.inventoryAge.271To365days` | `inventorySummaries[].inventoryDetails.inventoryAge.days271To365` |  |
| `payload.inventory[].inventoryData.inventoryAge.365PlusDays` | `inventorySummaries[].inventoryDetails.inventoryAge.days365Plus` | V4 also splits it into days365To450 and days450Plus. |
| `payload.inventory[].inventoryData.firstInStockDate` | `inventorySummaries[].inventoryDetails.firstInStockDate` |  |
| `payload.inventory[].inventoryInsights.salesForecastWeek1to4` | `inventorySummaries[].inventoryInsights.salesForecastWeek1to4` |  |
| `payload.inventory[].inventoryInsights.salesForecastWeek5to8` | `inventorySummaries[].inventoryInsights.salesForecastWeek5to8` |  |
| `payload.inventory[].inventoryInsights.salesForecastWeek9to12` | `inventorySummaries[].inventoryInsights.salesForecastWeek9to12` |  |
| `payload.inventory[].inventoryInsights.sellThroughRate` | `inventorySummaries[].inventoryInsights.sellThroughRate` |  |
| `payload.inventory[].inventoryInsights.daysOfSupply` | `inventorySummaries[].inventoryInsights.daysOfSupply` |  |
| `payload.inventory[].inventoryInsights.outOfStockDate` | `inventorySummaries[].inventoryInsights.outOfStockDate` |  |
| `payload.inventory[].inventoryInsights.suggestedUnits` | `inventorySummaries[].inventoryInsights.suggestedUnits` |  |
| `payload.inventory[].inventoryInsights.surplusUnits` | `inventorySummaries[].inventoryInsights.surplusUnits` |  |
| `payload.inventory[].inventoryInsights.customerFavorite` | `inventorySummaries[].inventoryInsights.customerFavorite` | V3 enum True/False → V4 boolean. |

## `getInventoryHealthReport`: `GET /v3/report/wfs/getInventoryHealthReport`

- **V4:** `GET /v4/inventory/items/wfs`, operation `getWfsInventoryItems` (inventory). SDK: TS `client.wfsInventory.getWfsInventoryItems` · Py `client.wfs_inventory.get_wfs_inventory_items` · C# `client.WfsInventory.GetWfsInventoryItems`
- **Kind:** direct; **confidence:** low
- **Behaviour changes to raise:** [BC-INV-05](#bc-inv-05)

V3 returned a downloadable file (octet-stream). V4 returns the same health data (stock status, age buckets, forecasts) as paged JSON. Build the file from it only if the caller needs one.

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-INV-01

**Several quantities per node; the V3 quantity has no exact twin** — ℹ️ changed

- **V3:** One seller-set quantity per node (quantity / inputQty), plus availToSellQty and reservedQty in multi-node reads.
- **V4:** onHandQuantity, fulfillableQuantity, reservedQuantity.*, inbound*, unfulfillableQuantity.*, researchingQuantity.* per node. The spec doesn't define which one equals the V3 seller-set quantity.
- **Impact:** Reading the wrong quantity silently changes stock sync, oversell protection or reorder logic.
- **Agent action:** Raise it, naming the V3 field the code reads and the proposed V4 field (default: inputQty→onHandQuantity, availToSellQty→fulfillableQuantity), and wait for confirmation.

### BC-INV-02

**Inventory available date can't be set** — ⚠️ lossy

- **V3:** inventoryAvailableDate on single and multi-node updates (pre-order / back-in-stock date).
- **V4:** Update bodies accept quantity, shipNode and fulfillmentLag only. inventoryAvailableDate is read-only.
- **Impact:** Pre-order and back-in-stock dates set through the API stop being sent.
- **Agent action:** Raise it if the code sends inventoryAvailableDate.

### BC-INV-03

**Multi-node updates are capped at 10 entries and report per SKU** — ℹ️ changed

- **V3:** One PUT per SKU with any number of nodes; per-node status in the response.
- **V4:** bulkUpdateInventory accepts at most 10 items (SKU×node) per call and returns succeeded[] / errors[] per SKU.
- **Impact:** More calls for large node counts; partial failures arrive in a 200 response.
- **Agent action:** Raise it as informational; chunk to 10 and handle errors[].

### BC-INV-04

**WFS inventory filters removed** — ⚠️ lossy

- **V3:** getWFSInventory filters by fromModifiedDate/toModifiedDate and shipNodeType; getWFSInventoryDetails by gtin and customerFavorite.
- **V4:** getWfsInventoryItems filters by skus only.
- **Impact:** Incremental "changed since" WFS inventory sync can't be expressed; callers get full pages.
- **Agent action:** Raise it.

### BC-INV-05

**WFS inventory health is JSON, not a file** — ℹ️ changed

- **V3:** getInventoryHealthReport returned a report file.
- **V4:** Equivalent data comes from getWfsInventoryItems as paged JSON; the file columns are not guaranteed to match.
- **Impact:** Code that parses or forwards the file breaks.
- **Agent action:** Raise it; confirm the needed columns.

### BC-INV-06

**Bulk inventory has two V4 routes with different limits** — ℹ️ changed

- **V3:** Inventory feed (feedType inventory / MP_INVENTORY), any size.
- **V4:** INVENTORY_FEED via createFeed (async, any size), or bulkUpdateInventory (sync, max 10 entries per call), which Walmart's portal mapping names as the replacement.
- **Impact:** bulkUpdateInventory means many calls for large catalogs (rate limits, partial failures); the feed keeps V3 behaviour but its document format is unconfirmed (BC-FEED-01).
- **Agent action:** Raise it with the catalog size; default to INVENTORY_FEED unless the user picks bulkUpdateInventory.

### BC-INV-07

**Lag-time updates have two V4 routes** — ℹ️ changed

- **V3:** Lag-time feed with sku + fulfillmentLagTime only.
- **V4:** LAG_TIME feed, or fulfillmentLag on inventory updates (portal mapping). Inventory updates require quantity.
- **Impact:** Sending lag time through inventory updates would overwrite stock unless the current quantity is sent too.
- **Agent action:** Raise it. Default to the LAG_TIME feed; only use inventory updates where the code already sends quantity in the same flow.

