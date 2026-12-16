---
title: "Walmart V3 → V4: WFS multichannel (outbound) fulfillment orders"
---

# WFS multichannel (outbound) fulfillment orders: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Asking WFS to ship your inventory for orders from other channels (V3 "Multichannel Solutions",
`/v3/fulfillment/orders-fulfillments`). V4 uses `/v4/fulfillment/outbound/orders`.

- One **destination per order** (`destinationAddress`); V3 had `shippingTo` on every order item.
- The order id moves to the path: `seller-fulfillment-order-id` = your V3 `sellerOrderId`.
- `createFulfillmentOrder` returns no order body on success; read it back with `getFulfillmentOrder`.
- MCS return orders and sales-channel onboarding stay on V3.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/fulfillment/orders-fulfillments` <br>`createFulfillment` | `POST /v4/fulfillment/outbound/orders` (`createFulfillmentOrder`) | direct | medium | [BC-OUT-01](#bc-out-01), [BC-OUT-02](#bc-out-02) |
| `POST /v3/fulfillment/orders-fulfillments/fetchOrderPromiseOptions` <br>`promiseFulfillments` | `POST /v4/fulfillment/outbound/orders/preview` (`getFulfillmentPreview`) | direct | medium | [BC-OUT-01](#bc-out-01), [BC-OUT-02](#bc-out-02) |
| `POST /v3/fulfillment/orders-fulfillments/cancel` <br>`cancelFulfillment` | `PUT /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}/cancel` (`cancelFulfillmentOrder`) | direct | medium | [BC-OUT-03](#bc-out-03) |
| `GET /v3/fulfillment/orders-fulfillments/status` <br>`getFulfillmentOrdersStatus` | `GET /v4/fulfillment/outbound/orders` (`listAllFulfillmentOrders`) | direct | medium | [BC-OUT-04](#bc-out-04) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `POST /v3/fulfillment/return-orders` <br>`createReturnFulfillment` | MCS customer return orders are not in V4. | — |
| `GET /v3/fulfillment/return-orders` <br>`getReturnOrdersStatus` | MCS customer return orders are not in V4. | — |
| `POST /v3/fulfillment/return-orders/{orderId}/cancel` <br>`cancelReturnFulfillment` | MCS customer return orders are not in V4. | — |
| `POST /v3/fulfillment/orders-fulfillments/channel-details` <br>`mcsSellerOnboarding` | MCS sales-channel onboarding is not in V4. | — |
| `GET /v3/fulfillment/orders-fulfillments/channel-details` <br>`getMcsSellerOrderChannelIds` | MCS sales-channel onboarding is not in V4. | — |
| `PUT /v3/fulfillment/orders-fulfillments/channel-details` <br>`updateMcsSellerOnboarding` | MCS sales-channel onboarding is not in V4. | — |

## `createFulfillment`: `POST /v3/fulfillment/orders-fulfillments`

- **V4:** `POST /v4/fulfillment/outbound/orders`, operation `createFulfillmentOrder` (fulfillment-outbound). SDK: TS `client.fulfillmentOutbound.createFulfillmentOrder` · Py `client.fulfillment_outbound.create_fulfillment_order` · C# `client.FulfillmentOutbound.CreateFulfillmentOrder`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-OUT-01](#bc-out-01), [BC-OUT-02](#bc-out-02)

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `payload.sellerOrderId` | `sellerFulfillmentOrderId` |  |
| `payload.orderPlacedTime` | `displayableOrderDate` |  |
| *(new)* | `displayableOrderId` | Required: the order number shown to the customer (use sellerOrderId unless the code has a separate display number). |
| `payload.orderChannelId` | **none** | [BC-OUT-01](#bc-out-01) |
| `payload.needsConfirmation` | **none** | [BC-OUT-01](#bc-out-01) |
| `payload.partialFulfillments` | **none** | [BC-OUT-01](#bc-out-01) |
| `payload.customer.contact.email` | `notificationEmails` | confidence: medium |
| `payload.customer.contact.name` | **none** | Use the ship-to contact for destinationAddress.name. |
| `payload.orderItems[].sellerLineId` | `items[].sellerFulfillmentOrderItemId` |  |
| `payload.orderItems[].itemDetail.sku` | `items[].sellerSku` |  |
| `payload.orderItems[].qty.measurementValue` | `items[].quantity` | see note; number → integer. |
| `payload.orderItems[].shippingMethod` | `shippingSpeedCategory` | values: [shippingMethod](#value-shippingmethod); [BC-OUT-02](#bc-out-02); Per item in V3, per order in V4. |
| `payload.orderItems[].shippingTo.address.line1` | `destinationAddress.addressLine1` | [BC-OUT-02](#bc-out-02) |
| `payload.orderItems[].shippingTo.address.city` | `destinationAddress.city` |  |
| `payload.orderItems[].shippingTo.address.state` | `destinationAddress.stateOrRegion` |  |
| `payload.orderItems[].shippingTo.address.zip` | `destinationAddress.postalCode` |  |
| `payload.orderItems[].shippingTo.address.country` | `destinationAddress.countryCode` |  |
| `payload.orderItems[].shippingTo.contact.phone` | `destinationAddress.phone` |  |
| `payload.orderItems[].chargeDetails` | **none** | [BC-OUT-01](#bc-out-01) |
| `payload.orderItems[].fulfillmentType` | **none** | Implied (WFS). |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload` | **none** | V4 returns an empty success body; call getFulfillmentOrder. |

## `promiseFulfillments`: `POST /v3/fulfillment/orders-fulfillments/fetchOrderPromiseOptions`

- **V4:** `POST /v4/fulfillment/outbound/orders/preview`, operation `getFulfillmentPreview` (fulfillment-outbound). SDK: TS `client.fulfillmentOutbound.getFulfillmentPreview` · Py `client.fulfillment_outbound.get_fulfillment_preview` · C# `client.FulfillmentOutbound.GetFulfillmentPreview`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-OUT-01](#bc-out-01), [BC-OUT-02](#bc-out-02)

Same request translation as createFulfillment (address, items, speed). V4 returns delivery estimates, costs and ship nodes; there is no prepurchaseHandle.

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `payload.prepurchaseHandle` | **none** | [BC-OUT-01](#bc-out-01) |
| `payload.offers` | **none** | Use the preview's estimates instead; field names differ. |

## `cancelFulfillment`: `POST /v3/fulfillment/orders-fulfillments/cancel`

- **V4:** `PUT /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}/cancel`, operation `cancelFulfillmentOrder` (fulfillment-outbound). SDK: TS `client.fulfillmentOutbound.cancelFulfillmentOrder` · Py `client.fulfillment_outbound.cancel_fulfillment_order` · C# `client.FulfillmentOutbound.CancelFulfillmentOrder`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-OUT-03](#bc-out-03)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| *(new)* | `seller-fulfillment-order-id` | From V3 payload.sellerOrderId. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `payload.sellerOrderId` | **none** | Moves to the path. |
| `payload.orderItems[].sellerLineId` | **none** | [BC-OUT-03](#bc-out-03) |
| `payload.orderItems[].qty` | **none** | [BC-OUT-03](#bc-out-03) |

## `getFulfillmentOrdersStatus`: `GET /v3/fulfillment/orders-fulfillments/status`

- **V4:** `GET /v4/fulfillment/outbound/orders`, operation `listAllFulfillmentOrders` (fulfillment-outbound). SDK: TS `client.fulfillmentOutbound.listAllFulfillmentOrders` · Py `client.fulfillment_outbound.list_all_fulfillment_orders` · C# `client.FulfillmentOutbound.ListAllFulfillmentOrders`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-OUT-04](#bc-out-04)

For one order use getFulfillmentOrder (sellerOrderId in the path) and getFulfillmentOrderShipments for tracking.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `fromOrderDate` | `queryStartDate` |  |
| `offset` | `nextToken` | opaque token (see conventions) |
| `orgId` | **none** | From the token. |
| `limit` | **none** | No page size in V4. |
| `toOrderDate` | **none** | [BC-OUT-04](#bc-out-04) |
| `orderNumber` | **none** | Use getFulfillmentOrder. |
| `trackingNumber` | **none** | [BC-OUT-04](#bc-out-04) |
| `shipmentNumber` | **none** | [BC-OUT-04](#bc-out-04) |
| `sortBy` | **none** | [BC-OUT-04](#bc-out-04) |
| `sortOrder` | **none** | [BC-OUT-04](#bc-out-04) |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: shippingMethod

| V3 value | V4 value | Note |
|---|---|---|
| `STANDARD` | `Standard` | |
| `EXPEDITED` | `Expedited` | |
| `RUSH` | `Priority` | confidence: low; Confirm RUSH = Priority. |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-OUT-01

**Sales channel, charges and confirmation flags not accepted** — ⚠️ lossy

- **V3:** orderChannelId, needsConfirmation, partialFulfillments, per-item chargeDetails (price, tax), prepurchaseHandle from the promise call.
- **V4:** Not part of createFulfillmentOrder / getFulfillmentPreview.
- **Impact:** Channel attribution, charge-based packing slips, all-or-nothing fulfillment and promise-to-order handles can't be expressed.
- **Agent action:** Raise it.

### BC-OUT-02

**One address and one speed per order** — ℹ️ changed

- **V3:** shippingTo and shippingMethod on each order item.
- **V4:** destinationAddress and shippingSpeedCategory on the order.
- **Impact:** Orders whose items go to different addresses or at different speeds must be split into several fulfillment orders.
- **Agent action:** Raise it if any code path sends mixed addresses or speeds.

### BC-OUT-03

**Partial (line-level) cancellation not available** — ⚠️ lossy

- **V3:** Cancel specific lines and quantities.
- **V4:** cancelFulfillmentOrder cancels the whole order.
- **Impact:** Partial cancellations either cancel too much or can't be done.
- **Agent action:** Stop and raise it if the code cancels individual lines.

### BC-OUT-04

**Fulfillment-order search filters removed** — ⚠️ lossy

- **V3:** Filter by date range end, tracking number, shipment number; sort.
- **V4:** listAllFulfillmentOrders takes a start date and a token only.
- **Impact:** Lookups by tracking or shipment number need a local index.
- **Agent action:** Raise it.

