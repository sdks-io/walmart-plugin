---
title: "Walmart V3 → V4: WFS inbound shipments (sending inventory to Walmart fulfillment centers)"
---

# WFS inbound shipments (sending inventory to Walmart fulfillment centers): V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

**This is a workflow redesign, not an endpoint swap.** V3 creates an inbound order in one synchronous call
(`POST /v3/fulfillment/inbound-shipments`), and Walmart splits it into shipments to fulfillment centers right away.
V4 models an **inbound plan** that you walk through as option-based steps.

**Every V4 inbound write is asynchronous** except `createMarketplaceItemLabels` and `scheduleSelfShipAppointment`.
Each generate, create, confirm, set, update and cancel call returns `202` with an `operationId`. Poll
`getInboundOperationStatus` until `SUCCESS` (keep polling on `IN_PROGRESS`; on `FAILED` read `operationProblems`)
**before the next step**. Then read the result (e.g. the options) with the matching list/get call.

V4 flow (all paths under `/v4/fulfillment/inbound/`; each write is followed by a poll):

| Step | V4 operations | Replaces in V3 |
|---|---|---|
| 1. Item prep constraints | `listPrepDetails` (labelOwner/prepOwner constraints per MSKU; needs `marketplaceId`), optionally `setPrepDetails`, `getPrepInstructions` | V3 `addOnServices` (partly; see BC-INB-03) |
| 2. Create plan | `createInboundPlan` (items with labelOwner/prepOwner allowed by step 1) | `createShipment` (first half) |
| 3. Packing | `generatePackingOptions` → `listPackingOptions` → `confirmPackingOption` → `listPackingGroupItems` (per `packingGroupId`) → `setPackingInformation` (boxes per `packingGroupId`: dimensions, weight, quantity, content source) | V3 pack quantities in `createShipment` |
| 4. Placement (which FCs) | `generatePlacementOptions` (`customPlacement[].warehouseId` if the code pinned a ship node) → `listPlacementOptions` → `confirmPlacementOption` | `inboundPreview` and the FC split done by `createShipment` |
| 5. Transportation | `generateTransportationOptions` (`placementOptionId`, per-shipment `readyToShipWindow.start`, contact, freight) → `listTransportationOptions` → `confirmTransportationOptions` | `createCarrierRateQuotes`, `getCarrierRateQuote`, `confirmCarrierRateQuote` |
| 6. Delivery window (per shipment) | `generateDeliveryWindowOptions` → `listDeliveryWindowOptions` → `confirmDeliveryWindowOptions`, or self-ship appointment slots | `orderItems[].expectedDeliveryDate` (the seller now picks a Walmart-offered window) |
| 7. Labels and documents | `getLabels` (paged), `getBillOfLading` | `createInboundShipmentLabelV2`, `printCarrierLabel` |
| 8. Tracking | `updateShipmentTrackingDetails` (plan-scoped) | `updateShipmentTrackingDetails` |
| 9. Changes | `generateShipmentContentUpdatePreviews` → `listShipmentContentUpdatePreviews` / `getShipmentContentUpdatePreview` → `confirmShipmentContentUpdatePreview` | `updateShipmentQuantity` |
| 10. Read | `getShipment`, `listShipmentItems` (plan-scoped, any state), `getShipments`, `getShipmentItemsByShipmentId`, `getShipmentItems` (confirmed shipments) | `getInboundShipments`, `getInboundShipmentItems` |

Steps 5 and 6 aren't strictly ordered by the spec. Before `confirmTransportationOptions`, check each option's
`preconditions`; if one requires a confirmed delivery window, do step 6 first.

Notes:
- **Persist ids.** Keep `inboundPlanId`, every `operationId` you start, and for each shipment both `shipmentId` and
  `shipmentConfirmationId` (from `getShipment`). Everything under `/plans/{plan-id}/…` needs the plan id. The
  shipment-id-only operations (`getShipments`, `getShipmentItemsByShipmentId`, `getLabels`, `getBillOfLading`)
  describe their id as the confirmed/external shipment id. Verify which id they accept before relying on it.
- V4 items are keyed by `msku` (merchant SKU) with `labelOwner`/`prepOwner` (SELLER|NONE only).
- V4 needs data V3 never collected (box dimensions and weights, contact phone numbers, ready-to-ship dates): BC-INB-05.
- Plan-scoped operations can't address V3-created shipments (they have no plan id). Whether the shipment-id-only
  reads return V3-created shipments is undocumented; verify before moving reads (BC-INB-02).

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/fulfillment/inbound-shipments` <br>`createShipment` | `POST /v4/fulfillment/inbound/plans` (`createInboundPlan`)<br>`GET /v4/fulfillment/inbound/items/prep-details` (`listPrepDetails`)<br>`GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options` (`generatePackingOptions`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/packing-options` (`listPackingOptions`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm` (`confirmPackingOption`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items` (`listPackingGroupItems`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/packing-information` (`setPackingInformation`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`generatePlacementOptions`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`listPlacementOptions`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm` (`confirmPlacementOption`) | workflow | medium | [BC-INB-01](#bc-inb-01), [BC-INB-03](#bc-inb-03), [BC-INB-05](#bc-inb-05), [BC-INB-06](#bc-inb-06) |
| `POST /v3/fulfillment/inbound-preview` <br>`inboundPreview` | `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`generatePlacementOptions`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`listPlacementOptions`) | workflow | low | [BC-INB-01](#bc-inb-01), [BC-INB-03](#bc-inb-03) |
| `GET /v3/fulfillment/inbound-shipments` <br>`getInboundShipments` | `GET /v4/fulfillment/inbound/shipments` (`getShipments`) | direct | medium | [BC-INB-02](#bc-inb-02), [BC-INB-06](#bc-inb-06) |
| `GET /v3/fulfillment/inbound-shipment-items` <br>`getInboundShipmentItems` | `GET /v4/fulfillment/inbound/shipments/{shipment-id}/items` (`getShipmentItemsByShipmentId`) | direct | medium | — |
| `GET /v3/fulfillment/inbound-shipment-errors` <br>`getInboundOrderErrors` | `GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`) | workflow | low | — |
| `PUT /v3/fulfillment/shipment-quantities` <br>`updateShipmentQuantity` | `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews` (`generateShipmentContentUpdatePreviews`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items` (`listShipmentItems`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes` (`listShipmentBoxes`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews` (`listShipmentContentUpdatePreviews`)<br>`POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm` (`confirmShipmentContentUpdatePreview`) | workflow | medium | [BC-INB-01](#bc-inb-01), [BC-INB-02](#bc-inb-02) |
| `POST /v3/fulfillment/shipment-tracking` <br>`updateShipmentTrackingDetails` | `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details` (`updateShipmentTrackingDetails`)<br>`GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes` (`listShipmentBoxes`) | workflow | medium | [BC-INB-02](#bc-inb-02), [BC-INB-07](#bc-inb-07) |
| `POST /v3/fulfillment/shipment-label` <br>`createInboundShipmentLabelV2` | `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels` (`getLabels`) | direct | medium | [BC-INB-04](#bc-inb-04) |
| `GET /v3/fulfillment/label/{shipmentId}` <br>`createInboundShipmentLabel` | `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels` (`getLabels`) | direct | medium | [BC-INB-04](#bc-inb-04) |
| `DELETE /v3/fulfillment/inbound-shipments/{inboundOrderId}` <br>`cancelShipment` | `PUT /v4/fulfillment/inbound/plans/{plan-id}/cancel` (`cancelInboundPlan`)<br>`GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`) | workflow | medium | [BC-INB-02](#bc-inb-02) |
| `POST /v3/fulfillment/carrier-rate-quotes` <br>`createCarrierRateQuotes` | `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options` (`generateTransportationOptions`)<br>`GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`) | workflow | medium | [BC-INB-01](#bc-inb-01), [BC-INB-05](#bc-inb-05), [BC-INB-08](#bc-inb-08) |
| `GET /v3/fulfillment/carrier-rate-quotes` <br>`getCarrierRateQuote` | `GET /v4/fulfillment/inbound/plans/{plan-id}/transportation-options` (`listTransportationOptions`) | direct | medium | [BC-INB-08](#bc-inb-08) |
| `POST /v3/fulfillment/carrier-rate-quote/confirm` <br>`confirmCarrierRateQuote` | `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm` (`confirmTransportationOptions`)<br>`GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`) | workflow | medium | [BC-INB-05](#bc-inb-05) |
| `POST /v3/fulfillment/carrier-label/{shipmentId}` <br>`printCarrierLabel` | `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels` (`getLabels`) | direct | low | — |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `DELETE /v3/fulfillment/carrier-rate-quote/{shipmentId}` <br>`voidCarrierRateQuote` | V4 transportation quotes expose quote.voidableUntil but there is no void operation; whether cancelInboundPlan voids carrier charges is undocumented. Keep the V3 call and raise it; don't substitute plan cancellation. | — |
| `POST /v3/items/onhold/search` <br>`wercsFeedback` | No hazmat on-hold search in V4 (listItemComplianceDetails returns tax data, not hazmat holds). | — |
| `GET /v3/report/wfs/inventoryReconciliationReport` <br>`getInventoryReconciliationReport` | No WFS inventory reconciliation endpoint in V4. | `createReport`: reportType INVENTORY_RECON (unconfirmed equivalence). |

## `createShipment`: `POST /v3/fulfillment/inbound-shipments`

- **V4:** `POST /v4/fulfillment/inbound/plans`, operation `createInboundPlan` (fulfillment-inbound). SDK: TS `client.wfsInbound.createInboundPlan` · Py `client.wfs_inbound.create_inbound_plan` · C# `client.WfsInbound.CreateInboundPlan`
- **V4:** `GET /v4/fulfillment/inbound/items/prep-details`, operation `listPrepDetails` (fulfillment-inbound-prep). SDK: TS `client.wfsInbound.listPrepDetails` · Py `client.wfs_inbound.list_prep_details` · C# `client.WfsInbound.ListPrepDetails`
- **V4:** `GET /v4/fulfillment/inbound/operations/{operation-id}`, operation `getInboundOperationStatus` (fulfillment-inbound). SDK: TS `client.wfsInbound.getInboundOperationStatus` · Py `client.wfs_inbound.get_inbound_operation_status` · C# `client.WfsInbound.GetInboundOperationStatus`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options`, operation `generatePackingOptions` (fulfillment-inbound-packing). SDK: TS `client.wfsInbound.generatePackingOptions` · Py `client.wfs_inbound.generate_packing_options` · C# `client.WfsInbound.GeneratePackingOptions`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-options`, operation `listPackingOptions` (fulfillment-inbound-packing). SDK: TS `client.wfsInbound.listPackingOptions` · Py `client.wfs_inbound.list_packing_options` · C# `client.WfsInbound.ListPackingOptions`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm`, operation `confirmPackingOption` (fulfillment-inbound-packing). SDK: TS `client.wfsInbound.confirmPackingOption` · Py `client.wfs_inbound.confirm_packing_option` · C# `client.WfsInbound.ConfirmPackingOption`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items`, operation `listPackingGroupItems` (fulfillment-inbound-packing). SDK: TS `client.wfsInbound.listPackingGroupItems` · Py `client.wfs_inbound.list_packing_group_items` · C# `client.WfsInbound.ListPackingGroupItems`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-information`, operation `setPackingInformation` (fulfillment-inbound-packing). SDK: TS `client.wfsInbound.setPackingInformation` · Py `client.wfs_inbound.set_packing_information` · C# `client.WfsInbound.SetPackingInformation`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options`, operation `generatePlacementOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.generatePlacementOptions` · Py `client.wfs_inbound.generate_placement_options` · C# `client.WfsInbound.GeneratePlacementOptions`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options`, operation `listPlacementOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.listPlacementOptions` · Py `client.wfs_inbound.list_placement_options` · C# `client.WfsInbound.ListPlacementOptions`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm`, operation `confirmPlacementOption` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.confirmPlacementOption` · Py `client.wfs_inbound.confirm_placement_option` · C# `client.WfsInbound.ConfirmPlacementOption`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-01](#bc-inb-01), [BC-INB-03](#bc-inb-03), [BC-INB-05](#bc-inb-05), [BC-INB-06](#bc-inb-06)

Steps 1–4 of the workflow above, polling after every write. The field rows below are for createInboundPlan; packing and placement data come from steps 3–4.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `inboundOrderId` | `name` | confidence: low; [BC-INB-06](#bc-inb-06); Max 40 characters and not unique; see BC-INB-06. |
| `returnAddress.addressLine1` | `sourceAddress.addressLine1` | confidence: low; [BC-INB-05](#bc-inb-05); Meaning differs: V3 returnAddress is the seller's return address, V4 sourceAddress is the ship-from address. Prefer the V3 ship-from (createCarrierRateQuotes originLocation) if the code has one; otherwise raise it rather than copying silently. V4 also requires sourceAddress.name and phoneNumber. |
| `returnAddress.addressLine2` | `sourceAddress.addressLine2` | confidence: low |
| `returnAddress.city` | `sourceAddress.city` | confidence: low |
| `returnAddress.stateCode` | `sourceAddress.stateOrProvinceCode` | confidence: low |
| `returnAddress.countryCode` | `sourceAddress.countryCode` | confidence: low |
| `returnAddress.postalCode` | `sourceAddress.postalCode` | confidence: low |
| `orderItems[].sku` | `items[].msku` |  |
| `orderItems[].itemQty` | `items[].quantity` |  |
| `orderItems[].vendorPackQty` | **none** | Packing step: describe the boxes in setPackingInformation. |
| `orderItems[].innerPackQty` | **none** | Packing step. |
| `orderItems[].expectedDeliveryDate` | **none** | [BC-INB-01](#bc-inb-01); Step 6: pick one of Walmart's delivery windows; the date can't be stated. |
| `orderItems[].dimensions` | **none** | [BC-INB-05](#bc-inb-05); Item dimensions have no V4 field; V4 needs box dimensions instead. Don't copy item values into boxes. |
| `orderItems[].itemWeightQty` | **none** | [BC-INB-05](#bc-inb-05); As above: box weights, not item weights. |
| `orderItems[].shipNode` | **none** | Use generatePlacementOptions customPlacement[].warehouseId to pin a fulfillment center. |
| `orderItems[].itemNbr` | **none** | Not sent; msku identifies the item. |
| `orderItems[].nonSortItem` | **none** | Not sent. |
| `orderItems[].productId` | **none** | Not sent; msku identifies the item. |
| `orderItems[].productType` | **none** | Not sent. |
| `orderItems[].itemDesc` | **none** | Not sent. |
| `orderItems[].addOnServices` | **none** | [BC-INB-03](#bc-inb-03) |
| `inboundServices` | **none** | [BC-INB-03](#bc-inb-03) |
| *(new)* | `destinationMarketplaces` | Required: a one-element array with the token's market (e.g. WALMART_US; unconfirmed for this field). |
| *(new)* | `items[].labelOwner` | Required: SELLER or NONE, allowed by listPrepDetails labelOwnerConstraint. |
| *(new)* | `items[].prepOwner` | Required: SELLER or NONE, allowed by listPrepDetails prepOwnerConstraint. |
| *(new)* | `items[].expiration` | Optional, new. |
| *(new)* | `items[].manufacturingLotCode` | Optional, new. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].shipmentId` | **none** | Final shipment ids come from the confirmed placement option (listPlacementOptions shipmentIds / getInboundPlan shipments). |
| `payload[].shipToAddress` | **none** | From the confirmed placement option / getShipment. |
| `payload[].shipmentItems` | **none** | listShipmentItems per shipment. |
| `payload[].expectedDeliveryDate` | **none** | getShipment selectedDeliveryWindow after step 6. |
| *(new)* | `inboundPlanId` |  |
| *(new)* | `operationId` |  |

## `inboundPreview`: `POST /v3/fulfillment/inbound-preview`

- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options`, operation `generatePlacementOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.generatePlacementOptions` · Py `client.wfs_inbound.generate_placement_options` · C# `client.WfsInbound.GeneratePlacementOptions`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options`, operation `listPlacementOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.listPlacementOptions` · Py `client.wfs_inbound.list_placement_options` · C# `client.WfsInbound.ListPlacementOptions`
- **Kind:** workflow; **confidence:** low
- **Behaviour changes to raise:** [BC-INB-01](#bc-inb-01), [BC-INB-03](#bc-inb-03)

V3 inboundPreview estimates Inventory Transfer Service (ITS) cost. V4 needs an existing plan before placement options (with their fees, e.g. target 'Placement Services') can be generated, so there is no stateless preview, and fee equivalence to ITS is unverified.

## `getInboundShipments`: `GET /v3/fulfillment/inbound-shipments`

- **V4:** `GET /v4/fulfillment/inbound/shipments`, operation `getShipments` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.getShipments` · Py `client.wfs_inbound.get_shipments` · C# `client.WfsInbound.GetShipments`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-02](#bc-inb-02), [BC-INB-06](#bc-inb-06)

Rules that break a direct port:
- `queryType=SHIPMENT` takes **exactly one** of `shipmentIdList` or `shipmentStatusList`. For V3 shipmentId + status, query by id and filter status client-side.
- A V3 call with no filters becomes `queryType=DATE_RANGE`, which **requires** `lastUpdatedAfter`.
- Next pages use `queryType=NEXT_TOKEN` and must **resend the original filters**; the token only encodes the cursor.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `shipmentId` | `shipmentIdList` | With queryType=SHIPMENT. |
| `status` | `shipmentStatusList` | values: [inboundStatus](#value-inboundstatus); confidence: low; With queryType=SHIPMENT (not together with shipmentIdList). |
| `fromCreateDate` | `lastUpdatedAfter` | confidence: low; With queryType=DATE_RANGE; V4 filters on last update, not creation. |
| `toCreateDate` | `lastUpdatedBefore` | confidence: low |
| `offset` | `paginationToken` | opaque token (see conventions) |
| `limit` | **none** | No page size. |
| `inboundOrderId` | **none** | [BC-INB-06](#bc-inb-06); listInboundPlans can't filter by name; keep your own inboundOrderId → planId map. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].inboundOrderId` | **none** | Shipments are linked to plans, not inbound orders. |
| `payload[].returnAddress` | `shipments[].shipFromAddress` | confidence: low; Different meaning (see createShipment). |
| `payload[].createdDate` | **none** | Not returned. |
| `payload[].orderItems` | **none** | Use getShipmentItemsByShipmentId. |
| `payload[].errors` | **none** | Errors surface on operation status. |
| *(new)* | `shipments[].shipmentId` |  |
| *(new)* | `shipments[].status` | Full enum incl. PROCESSING; getShipment may also return UNCONFIRMED. Handle unknown values defensively. |
| *(new)* | `shipments[].destinationFulfillmentCenterId` |  |

## `getInboundShipmentItems`: `GET /v3/fulfillment/inbound-shipment-items`

- **V4:** `GET /v4/fulfillment/inbound/shipments/{shipment-id}/items`, operation `getShipmentItemsByShipmentId` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.getShipmentItemsByShipmentId` · Py `client.wfs_inbound.get_shipment_items_by_shipment_id` · C# `client.WfsInbound.GetShipmentItemsByShipmentId`
- **Kind:** direct; **confidence:** medium

Returns **confirmed** shipments only (no draft lookup). For shipments not yet confirmed use the plan-scoped listShipmentItems; for a date-based search across shipments use getShipmentItems (one dateRangeFilter + dateRangeValue, not a range).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `shipmentId` | `shipment-id` | Optional in V3, required in V4. |
| `limit` | `pageSize` | Default 10, max 100. |
| `offset` | `paginationToken` | opaque token (see conventions) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload[].orderItems[].sku` | `items[].msku` |  |
| `payload[].orderItems[].itemQty` | `items[].quantityShipped` | confidence: medium |
| `payload[].orderItems[].innerPackQty` | `items[].quantityInCase` | confidence: medium |
| `payload[].orderItems[].expectedDeliveryDate` | `items[].releaseDate` | confidence: low |
| *(new)* | `items[].quantityReceived` | New. |

## `getInboundOrderErrors`: `GET /v3/fulfillment/inbound-shipment-errors`

- **V4:** `GET /v4/fulfillment/inbound/operations/{operation-id}`, operation `getInboundOperationStatus` (fulfillment-inbound). SDK: TS `client.wfsInbound.getInboundOperationStatus` · Py `client.wfs_inbound.get_inbound_operation_status` · C# `client.WfsInbound.GetInboundOperationStatus`
- **Kind:** workflow; **confidence:** low

V4 reports creation and update problems per async operation (operationProblems), not as a list of failed inbound orders. Keep every operationId you start.

## `updateShipmentQuantity`: `PUT /v3/fulfillment/shipment-quantities`

- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews`, operation `generateShipmentContentUpdatePreviews` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.generateShipmentContentUpdatePreviews` · Py `client.wfs_inbound.generate_shipment_content_update_previews` · C# `client.WfsInbound.GenerateShipmentContentUpdatePreviews`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items`, operation `listShipmentItems` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.listShipmentItems` · Py `client.wfs_inbound.list_shipment_items` · C# `client.WfsInbound.ListShipmentItems`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes`, operation `listShipmentBoxes` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.listShipmentBoxes` · Py `client.wfs_inbound.list_shipment_boxes` · C# `client.WfsInbound.ListShipmentBoxes`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews`, operation `listShipmentContentUpdatePreviews` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.listShipmentContentUpdatePreviews` · Py `client.wfs_inbound.list_shipment_content_update_previews` · C# `client.WfsInbound.ListShipmentContentUpdatePreviews`
- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm`, operation `confirmShipmentContentUpdatePreview` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.confirmShipmentContentUpdatePreview` · Py `client.wfs_inbound.confirm_shipment_content_update_preview` · C# `client.WfsInbound.ConfirmShipmentContentUpdatePreview`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-01](#bc-inb-01), [BC-INB-02](#bc-inb-02)

V3 sent per-SKU new quantities. V4 needs the **complete post-update content**: read the current items
(`listShipmentItems`) and boxes (`listShipmentBoxes`), apply the change, and send all `items[]` plus at least one
`boxes[]` entry to `generateShipmentContentUpdatePreviews` → poll → `listShipmentContentUpdatePreviews` (get the
`contentUpdatePreviewId`, check `expiration` and any transportation cost change, which may need the user) →
`confirmShipmentContentUpdatePreview` → poll. Needs plan-id and shipment-id.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `inboundOrderId` | **none** | Use the plan id (path). |
| `shipmentId` | **none** | Path: shipment-id. |
| `orderItems[].sku` | `items[].msku` |  |
| `orderItems[].updatedShipmentQty` | `items[].quantity` | Send the full item list, not just changed SKUs. |
| *(new)* | `boxes[]` | Required (min 1): current boxes from listShipmentBoxes, adjusted. |

## `updateShipmentTrackingDetails`: `POST /v3/fulfillment/shipment-tracking`

- **V4:** `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details`, operation `updateShipmentTrackingDetails` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.updateShipmentTrackingDetails` · Py `client.wfs_inbound.update_shipment_tracking_details` · C# `client.WfsInbound.UpdateShipmentTrackingDetails`
- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes`, operation `listShipmentBoxes` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.listShipmentBoxes` · Py `client.wfs_inbound.list_shipment_boxes` · C# `client.WfsInbound.ListShipmentBoxes`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-02](#bc-inb-02), [BC-INB-07](#bc-inb-07)

PUT with plan-id and shipment-id; returns 202 + operationId (poll). Small parcel (own carrier): one {boxId, trackingId} per box, boxIds from listShipmentBoxes. LTL: ltlTrackingDetail.freightBillNumber[] (required) and billOfLadingNumber.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipmentId` | **none** | Path. |
| `trackingInfo[]` | `trackingDetails.spdTrackingDetail.spdTrackingItems[].trackingId` | [BC-INB-07](#bc-inb-07); Each tracking number needs its Walmart boxId. |
| *(new)* | `trackingDetails.spdTrackingDetail.spdTrackingItems[].boxId` | [BC-INB-07](#bc-inb-07) |
| `carrierName` | **none** | Not a separate field in V4. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `status` | `operationId` | Poll getInboundOperationStatus. |

## `createInboundShipmentLabelV2`: `POST /v3/fulfillment/shipment-label`

- **V4:** `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels`, operation `getLabels` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.getLabels` · Py `client.wfs_inbound.get_labels` · C# `client.WfsInbound.GetLabels`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-04](#bc-inb-04)

V3 V2 labels are WFS receiving labels (not carrier labels). getLabels takes only shipment-id. It returns labels for the packages registered in packing, paged: default pageSize 100 (max 1000) with pageStartIndex. Page through or raise pageSize, or larger shipments silently lose labels.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipmentId` | **none** | Path: shipment-id. |
| `labelSize` | **none** | → query pageType (required): 4x6 → PackageLabel_4x6, 4x3⅓ → PackageLabel_4x3, 4x6 ZPL → PackageLabel_Thermal (ZPL output unverified). Default PackageLabel_4x6 where V3 used its blank 4x6 default. |
| `labelFormat` | **none** | Follows pageType. |
| `loadTypes[].loadType` | **none** | → query labelType (required): box → BARCODE_2D, pallet → PALLET. UNIQUE is a carrier label, not a receiving label. |
| `loadTypes[].count` | **none** | None: labels follow the packing information. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(new)* | `documentDownload.uri` | [BC-INB-04](#bc-inb-04) |

## `createInboundShipmentLabel`: `GET /v3/fulfillment/label/{shipmentId}`

- **V4:** `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels`, operation `getLabels` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.getLabels` · Py `client.wfs_inbound.get_labels` · C# `client.WfsInbound.GetLabels`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-04](#bc-inb-04)

Already deprecated in V3; same translation as createInboundShipmentLabelV2.

## `cancelShipment`: `DELETE /v3/fulfillment/inbound-shipments/{inboundOrderId}`

- **V4:** `PUT /v4/fulfillment/inbound/plans/{plan-id}/cancel`, operation `cancelInboundPlan` (fulfillment-inbound). SDK: TS `client.wfsInbound.cancelInboundPlan` · Py `client.wfs_inbound.cancel_inbound_plan` · C# `client.WfsInbound.CancelInboundPlan`
- **V4:** `GET /v4/fulfillment/inbound/operations/{operation-id}`, operation `getInboundOperationStatus` (fulfillment-inbound). SDK: TS `client.wfsInbound.getInboundOperationStatus` · Py `client.wfs_inbound.get_inbound_operation_status` · C# `client.WfsInbound.GetInboundOperationStatus`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-02](#bc-inb-02)

Returns 202 + operationId; poll. Order-level cancel is unchanged from V3 (V3 also couldn't cancel a single shipment).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `inboundOrderId` | **none** | Use the plan id that replaced this inbound order. |

## `createCarrierRateQuotes`: `POST /v3/fulfillment/carrier-rate-quotes`

- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options`, operation `generateTransportationOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.generateTransportationOptions` · Py `client.wfs_inbound.generate_transportation_options` · C# `client.WfsInbound.GenerateTransportationOptions`
- **V4:** `GET /v4/fulfillment/inbound/operations/{operation-id}`, operation `getInboundOperationStatus` (fulfillment-inbound). SDK: TS `client.wfsInbound.getInboundOperationStatus` · Py `client.wfs_inbound.get_inbound_operation_status` · C# `client.WfsInbound.GetInboundOperationStatus`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-01](#bc-inb-01), [BC-INB-05](#bc-inb-05), [BC-INB-08](#bc-inb-08)

Plan-scoped; needs the confirmed placementOptionId. V3 quotes were the WFS Preferred Carrier program; reproduce that by picking options with shippingSolution=WALMART_PREFERRED_CARRIER (BC-INB-08). Returns 202; poll, then listTransportationOptions.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipmentId` | `shipmentTransportationConfigurations[].shipmentId` |  |
| `pickupFromDateTime` | `shipmentTransportationConfigurations[].readyToShipWindow.start` | confidence: medium; Required in V4. |
| `originLocation.address.phone` | `shipmentTransportationConfigurations[].contactInformation.phoneNumber` | confidence: medium; Contact name and phone are required in V4. |
| `declaredValue` | `shipmentTransportationConfigurations[].freightInformation.declaredValue.amount` | Integer → {amount, code}; set code to the currency. |
| `freightClass` | `shipmentTransportationConfigurations[].freightInformation.freightClass` | confidence: low; Check the V4 value format. |
| `loadTypes[]` | `shipmentTransportationConfigurations[].pallets[]` | confidence: low |
| `mode` | **none** | Filter listTransportationOptions by shippingMode. |
| `originLocation` | **none** | Comes from the plan's sourceAddress. |
| `destinationLocation` | **none** | Comes from the confirmed placement. |
| `returnLocation` | **none** | Not sent. |
| `customer` | **none** | Not sent. |
| `shipmentPackages[]` | **none** | Packages come from the packing step. |
| *(new)* | `placementOptionId` | Required: the confirmed placement option. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `rateQuotes[]` | **none** | V4 returns 202 + operationId; read options with listTransportationOptions (see getCarrierRateQuote). |

## `getCarrierRateQuote`: `GET /v3/fulfillment/carrier-rate-quotes`

- **V4:** `GET /v4/fulfillment/inbound/plans/{plan-id}/transportation-options`, operation `listTransportationOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.listTransportationOptions` · Py `client.wfs_inbound.list_transportation_options` · C# `client.WfsInbound.ListTransportationOptions`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-08](#bc-inb-08)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `shipmentId` | `shipmentId` | Or placementOptionId; one of them is required. |
| `mode` | **none** | Filter on transportationOptions[].shippingMode. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `quoteId` | `transportationOptions[].transportationOptionId` |  |
| `rateQuote.netCharge` | `transportationOptions[].quote.cost.amount` |  |
| `rateQuote.currency` | `transportationOptions[].quote.cost.code` |  |
| `carrier.carrierName` | `transportationOptions[].carrier.name` |  |
| `rateQuote.expiryDate` | `transportationOptions[].quote.expiration` |  |
| `estimatedDeliveryDateTime` | **none** | Not returned; delivery comes from the delivery-window step. |
| `rateQuote.transitDays` | **none** | Not returned. |
| *(new)* | `transportationOptions[].shippingSolution` | [BC-INB-08](#bc-inb-08) |
| *(new)* | `transportationOptions[].preconditions` | Check before confirming (see step order). |

## `confirmCarrierRateQuote`: `POST /v3/fulfillment/carrier-rate-quote/confirm`

- **V4:** `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm`, operation `confirmTransportationOptions` (fulfillment-inbound-placement-transport). SDK: TS `client.wfsInbound.confirmTransportationOptions` · Py `client.wfs_inbound.confirm_transportation_options` · C# `client.WfsInbound.ConfirmTransportationOptions`
- **V4:** `GET /v4/fulfillment/inbound/operations/{operation-id}`, operation `getInboundOperationStatus` (fulfillment-inbound). SDK: TS `client.wfsInbound.getInboundOperationStatus` · Py `client.wfs_inbound.get_inbound_operation_status` · C# `client.WfsInbound.GetInboundOperationStatus`
- **Kind:** workflow; **confidence:** medium
- **Behaviour changes to raise:** [BC-INB-05](#bc-inb-05)

Returns 202 + operationId; poll.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipmentId` | `transportationSelections[].shipmentId` |  |
| *(new)* | `transportationSelections[].transportationOptionId` | Required: from listTransportationOptions. |
| *(new)* | `transportationSelections[].contactInformation` | Optional; name + phone if sent. |

## `printCarrierLabel`: `POST /v3/fulfillment/carrier-label/{shipmentId}`

- **V4:** `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels`, operation `getLabels` (fulfillment-inbound-shipments). SDK: TS `client.wfsInbound.getLabels` · Py `client.wfs_inbound.get_labels` · C# `client.WfsInbound.GetLabels`
- **Kind:** direct; **confidence:** low

Use labelType=UNIQUE (carrier label, PARCEL only). For LTL use getBillOfLading.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipDate` | **none** | Set at the transportation step as readyToShipWindow.start, not at label time. |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: inboundStatus

V3 status strings → V4 shipmentStatusList values. Only the first three are documented pairs; treat others as low confidence.

| V3 value | V4 value | Note |
|---|---|---|
| `Receiving in Progress` | `RECEIVING` | |
| `Closed` | `CLOSED` | |
| `Cancelled` | `CANCELLED` | |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-INB-01

**Inbound shipments become a multi-step plan with choices** — 🛑 blocking

- **V3:** One synchronous call creates the inbound order with an expected delivery date; Walmart picks FCs; carrier quotes are optional.
- **V4:** Async plan → packing → placement → transportation → delivery window, each generate/list/confirm with polling and possible fees; delivery is a Walmart-offered window the seller picks.
- **Impact:** Automated replenishment jobs need a state machine, polling, and a policy for choosing options (cheapest? fewest FCs?).
- **Agent action:** Stop and raise it. Agree on how options are chosen before migrating.

### BC-INB-02

**Plan-scoped operations need the plan id; V3 shipments have none** — ℹ️ changed

- **V3:** Shipments addressed by shipmentId (and inboundOrderId).
- **V4:** Everything under /plans/{plan-id}/… needs plan-id. getShipments, getShipmentItems, getShipmentItemsByShipmentId, getLabels and getBillOfLading take no plan id; whether they return V3-created shipments is undocumented.
- **Impact:** In-flight V3 shipments can't be updated through V4; reads may or may not work.
- **Agent action:** Raise it. Keep V3 calls for shipments created on V3 until they close; verify V4 reads before moving them; persist plan ids for new ones.

### BC-INB-03

**Inbound add-on services and Walmart-side prep not modelled** — ⚠️ lossy

- **V3:** inboundServices (Inventory Transfer Service), inboundPreview ITS cost, per-item addOnServices (Walmart labelling, poly-bagging).
- **V4:** labelOwner/prepOwner accept SELLER or NONE only; no ITS flag. The nearest lever is choosing a placement option (fees with target 'Placement Services'); equivalence unverified.
- **Impact:** Walmart-performed labelling/prep and transfer services can't be requested as before.
- **Agent action:** Raise it if the code sends them.

### BC-INB-04

**Inbound labels are paged, short-lived download links** — ℹ️ changed

- **V3:** PDF or ZPL bytes in the response, as many as requested.
- **V4:** documentDownload.uri with an expiration; pageType and labelType required; paged by package (default 100).
- **Impact:** Download immediately; page through large shipments; don't store the link.
- **Agent action:** Raise it as informational.

### BC-INB-05

**V4 needs data the V3 integration may not have** — 🛑 blocking

- **V3:** Item-level dimensions/weights, a return address, optional pickup dates; no box data or contact phones.
- **V4:** Box-level dimensions, weight and count per box (setPackingInformation), ship-from address with name and phone, transportation contact name and phone, ready-to-ship date.
- **Impact:** The integration may not be able to supply required fields; item values can't stand in for box values.
- **Agent action:** Stop and raise it, naming the fields the codebase lacks.

### BC-INB-06

**No duplicate protection on plan creation** — ℹ️ changed

- **V3:** A reused inboundOrderId was rejected ('Duplicated Inbound Order ID'), making retries safe.
- **V4:** name is a free label (max 40 chars, not unique, not filterable); a retried createInboundPlan creates a second plan.
- **Impact:** Retries can create duplicate plans; long V3 ids are rejected.
- **Agent action:** Raise it. Persist inboundPlanId before any retry and keep an inboundOrderId → planId map.

### BC-INB-07

**Tracking numbers must be tied to boxes** — ℹ️ changed

- **V3:** trackingInfo[] is a list of tracking-number strings per shipment.
- **V4:** spdTrackingItems[] needs {boxId, trackingId} per box (documented for non-partnered small-parcel shipments); LTL uses freight bill numbers.
- **Impact:** Passing the V3 list through returns 400; the code must know which box each tracking number belongs to.
- **Agent action:** Raise it if the code can't link tracking numbers to boxes.

### BC-INB-08

**Transportation options include more than Walmart's preferred carrier** — ℹ️ changed

- **V3:** Carrier rate quotes were only for the WFS Preferred Carrier program.
- **V4:** Options span WALMART_PREFERRED_CARRIER and USE_YOUR_OWN_CARRIER; every plan must confirm one, even for own-carrier shipping.
- **Impact:** Code that never requested quotes (own carrier) now has to pick a transportation option.
- **Agent action:** Raise it; filter on shippingSolution to match the V3 behaviour.

