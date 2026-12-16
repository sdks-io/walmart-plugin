---
title: "Walmart V3 → V4: Orders"
---

# Orders: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Seller-fulfilled order retrieval and order-line actions (acknowledge, ship, cancel, refund).
V4 keeps the purchase-order-centric model, but it **reshapes every payload** and **removes most list filters**.
The biggest change is that V4 `getOrders` cannot filter by date (BC-ORD-01), which breaks the usual
"poll for orders changed since my last run" loop. Raise it before migrating any order poller.

V3 orders return a *nested* structure (`orderLines.orderLine[].orderLineStatuses.orderLineStatus[]`).
V4 returns flat lines (`orderLines[]`) with one `lineStatus`. Buyer contact data moves to a separate call
(`getOrderBuyerInfo`); the shipping address is still inline (`shippingAddress`), so `getOrderAddress` is optional.

**Two V3 defaults disappear even if the code never set them** (BC-ORD-01, BC-ORD-02): V3 order lists only returned
orders from the last 7 days (max 180 days / 20,000 orders) and only **SellerFulfilled** orders. V4 `getOrders` has
neither default and can't filter by date or fulfillment type. Raise both for every order-list migration.

**Reading V4 values back into V3-era code:** switch statements must handle values V3 never produced:
`quantity.unit` `CASE`/`CARTON` (needs a unit rule from the user), `fulfillmentType` `WFS` (V3: `WFSFulfilled`),
and status `Refunded` (V3: `Refund`).

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/orders` <br>`getAllOrders` | `GET /v4/orders` (`getOrders`) | direct | high | [BC-ORD-01](#bc-ord-01), [BC-ORD-02](#bc-ord-02), [BC-ORD-03](#bc-ord-03), [BC-ORD-04](#bc-ord-04), [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19) |
| `GET /v3/orders/released` <br>`getAllReleasedOrders` | `GET /v4/orders` (`getOrders`) | direct | medium | [BC-ORD-01](#bc-ord-01), [BC-ORD-02](#bc-ord-02), [BC-ORD-03](#bc-ord-03), [BC-ORD-04](#bc-ord-04), [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19) |
| `GET /v3/orders/{purchaseOrderId}` <br>`getAnOrder` | `GET /v4/orders/{purchase-order-id}` (`getOrder`) | direct | high | [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19) |
| `POST /v3/orders/{purchaseOrderId}/acknowledge` <br>`acknowledgeOrders` | `POST /v4/orders/{purchase-order-id}/acknowledge` (`acknowledgeOrder`) | direct | high | [BC-ORD-10](#bc-ord-10) |
| `POST /v3/orders/{purchaseOrderId}/shipping` <br>`shippingUpdates` | `POST /v4/orders/{purchase-order-id}/shipping` (`shipOrderLines`) | direct | high | [BC-ORD-10](#bc-ord-10), [BC-ORD-11](#bc-ord-11), [BC-ORD-12](#bc-ord-12), [BC-ORD-16](#bc-ord-16), [BC-ORD-17](#bc-ord-17), [BC-ORD-20](#bc-ord-20) |
| `POST /v3/orders/{purchaseOrderId}/cancel` <br>`cancelOrderLines` | `POST /v4/orders/{purchase-order-id}/cancel` (`cancelOrderLines`) | direct | high | [BC-ORD-10](#bc-ord-10), [BC-ORD-13](#bc-ord-13) |
| `POST /v3/orders/{purchaseOrderId}/refund` <br>`refundOrderLines` | `POST /v4/orders/{purchase-order-id}/refund` (`refundOrderLines`) | direct | high | [BC-ORD-10](#bc-ord-10), [BC-ORD-14](#bc-ord-14) |
| `POST /v3/returns/{returnOrderId}/refund` <br>`issueRefund` | `POST /v4/orders/{purchase-order-id}/refund` (`refundOrderLines`) | partial | low | [BC-ORD-14](#bc-ord-14), [BC-ORD-18](#bc-ord-18) |

## `getAllOrders`: `GET /v3/orders`

- **V4:** `GET /v4/orders`, operation `getOrders` (orders). SDK: TS `client.orders.getOrders` · Py `client.orders.get_orders` · C# `client.Orders.GetOrders`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-01](#bc-ord-01), [BC-ORD-02](#bc-ord-02), [BC-ORD-03](#bc-ord-03), [BC-ORD-04](#bc-ord-04), [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `status` | `orderStatuses` | values: [orderStatus](#value-orderstatus); [BC-ORD-03](#bc-ord-03); Send one value only. V3 matched POs with any line in that status; V4 matches the order-level status. |
| `limit` | `pageSize` | Max 200 (same as V3). V4 default is 100. |
| `hasMoreElements` | `nextToken` | opaque token (see conventions) |
| `soIndex` | `nextToken` | opaque token (see conventions) |
| `poIndex` | `nextToken` | opaque token (see conventions) |
| `createdStartDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `createdEndDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `lastModifiedStartDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `lastModifiedEndDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `fromExpectedShipDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `toExpectedShipDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `purchaseOrderId` | **none** | Call orders.getOrder instead. |
| `sku` | **none** | [BC-ORD-02](#bc-ord-02) |
| `customerOrderId` | **none** | [BC-ORD-02](#bc-ord-02) |
| `shipNodeType` | **none** | [BC-ORD-02](#bc-ord-02); V4 has a fulfillmentTypes param, but it returns 400 FILTER_NOT_SUPPORTED. |
| `shippingProgramType` | **none** | [BC-ORD-02](#bc-ord-02) |
| `orderType` | **none** | [BC-ORD-02](#bc-ord-02) |
| `replacementInfo` | **none** | [BC-ORD-15](#bc-ord-15) |
| `productInfo` | **none** | [BC-ORD-15](#bc-ord-15) |
| `partnerId` | **none** | Comes from the token. |
| `sellerId` | **none** | Comes from the token. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `list.meta.nextCursor` | `payload.nextToken` | opaque token (see conventions) |
| `list.meta.totalCount` | **none** | [BC-ORD-04](#bc-ord-04) |
| `list.elements.order[].orderType` | **none** | [BC-ORD-15](#bc-ord-15); REGULAR / REPLACEMENT. |
| `list.elements.order[].originalCustomerOrderID` | **none** | [BC-ORD-15](#bc-ord-15) |
| `list.meta.limit` | **none** | Echo of the request; not needed. |
| `list.elements.order[]` | `payload.orders[]` |  | Fields: see [field set `order_header`](#fields-order-header) below, relative to these roots.
| `list.elements.order[].orderLines.orderLine[]` | `payload.orders[].orderLines[]` |  | Fields: see [field set `order_line`](#fields-order-line) below, relative to these roots.

## `getAllReleasedOrders`: `GET /v3/orders/released`

- **V4:** `GET /v4/orders`, operation `getOrders` (orders). SDK: TS `client.orders.getOrders` · Py `client.orders.get_orders` · C# `client.Orders.GetOrders`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-ORD-01](#bc-ord-01), [BC-ORD-02](#bc-ord-02), [BC-ORD-03](#bc-ord-03), [BC-ORD-04](#bc-ord-04), [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19)

V4 has no 'released' view. Call getOrders with orderStatuses=Created. V3 returned orders with any line in Created; V4 filters on the order-level status, so partly processed orders may be missing (BC-ORD-03).

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `limit` | `pageSize` |  |
| `createdStartDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `createdEndDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `fromExpectedShipDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `toExpectedShipDate` | **none** | [BC-ORD-01](#bc-ord-01) |
| `purchaseOrderId` | **none** | Call orders.getOrder instead. |
| `sku` | **none** | [BC-ORD-02](#bc-ord-02) |
| `customerOrderId` | **none** | [BC-ORD-02](#bc-ord-02) |
| `shipNodeType` | **none** | [BC-ORD-02](#bc-ord-02) |
| `shippingProgramType` | **none** | [BC-ORD-02](#bc-ord-02) |
| `orderType` | **none** | [BC-ORD-02](#bc-ord-02) |
| `replacementInfo` | **none** | [BC-ORD-15](#bc-ord-15) |
| `productInfo` | **none** | [BC-ORD-15](#bc-ord-15) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `list.elements.order[]` | `payload.orders[]` |  | Fields: see [field set `order_header`](#fields-order-header) below, relative to these roots.
| `list.elements.order[].orderLines.orderLine[]` | `payload.orders[].orderLines[]` |  | Fields: see [field set `order_line`](#fields-order-line) below, relative to these roots.
| `list.meta.nextCursor` | `payload.nextToken` | opaque token (see conventions) |

## `getAnOrder`: `GET /v3/orders/{purchaseOrderId}`

- **V4:** `GET /v4/orders/{purchase-order-id}`, operation `getOrder` (orders). SDK: TS `client.orders.getOrder` · Py `client.orders.get_order` · C# `client.Orders.GetOrder`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-05](#bc-ord-05), [BC-ORD-06](#bc-ord-06), [BC-ORD-07](#bc-ord-07), [BC-ORD-08](#bc-ord-08), [BC-ORD-09](#bc-ord-09), [BC-ORD-15](#bc-ord-15), [BC-ORD-16](#bc-ord-16), [BC-ORD-19](#bc-ord-19)

Buyer email now needs orders.getOrderBuyerInfo (a second call). At runtime V3 wraps the order as { order: {...} }, so the V3 paths below sit under `order.`; V4 wraps it in payload.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `purchaseOrderId` | `purchase-order-id` |  |
| `productInfo` | **none** | [BC-ORD-15](#bc-ord-15) |
| `replacementInfo` | **none** | [BC-ORD-15](#bc-ord-15) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | `payload` |  | Fields: see [field set `order_header`](#fields-order-header) below, relative to these roots.
| `orderLines.orderLine[]` | `payload.orderLines[]` |  | Fields: see [field set `order_line`](#fields-order-line) below, relative to these roots.

## `acknowledgeOrders`: `POST /v3/orders/{purchaseOrderId}/acknowledge`

- **V4:** `POST /v4/orders/{purchase-order-id}/acknowledge`, operation `acknowledgeOrder` (orders). SDK: TS `client.orders.acknowledgeOrder` · Py `client.orders.acknowledge_order` · C# `client.Orders.AcknowledgeOrder`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-10](#bc-ord-10)

V3 acknowledged the PO's open lines with an empty body. V4 requires the lines: read the order (getOrder or
getOrderItems) and send each line whose `lineStatus` is `Created` as { lineNumber, statusCode: "Acknowledged" }.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `purchaseOrderId` | `purchase-order-id` |  |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| *(new)* | `orderLines[].lineNumber` | Required. One entry per line of the PO. |
| *(new)* | `orderLines[].statusCode` | Constant: Acknowledged. |
| *(new)* | `orderLines[].statusQuantity` | Optional; the spec doesn't define what omitting it means. Verify. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | `purchaseOrderId` | [BC-ORD-10](#bc-ord-10); V3 returned the updated Order. V4 returns only purchaseOrderId + acknowledgedAt. Re-fetch if the caller used the order. |
| *(new)* | `acknowledgedAt` |  |

## `shippingUpdates`: `POST /v3/orders/{purchaseOrderId}/shipping`

- **V4:** `POST /v4/orders/{purchase-order-id}/shipping`, operation `shipOrderLines` (orders). SDK: TS `client.orders.shipOrderLines` · Py `client.orders.ship_order_lines` · C# `client.Orders.ShipOrderLines`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-10](#bc-ord-10), [BC-ORD-11](#bc-ord-11), [BC-ORD-12](#bc-ord-12), [BC-ORD-16](#bc-ord-16), [BC-ORD-17](#bc-ord-17), [BC-ORD-20](#bc-ord-20)

Splitting one line across packages is BC-ORD-17; shipOrderMultiPackage (see new-in-v4.md) is only an option the user can approve.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `purchaseOrderId` | `purchase-order-id` |  |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `orderShipment.processMode` | **none** | [BC-ORD-20](#bc-ord-20) |
| `orderShipment.orderLines.orderLine[].lineNumber` | `orderLines[].lineNumber` |  |
| `orderShipment.orderLines.orderLine[].sellerOrderId` | **none** | [BC-ORD-16](#bc-ord-16) |
| `orderShipment.orderLines.orderLine[].sellerOrderNo` | **none** | [BC-ORD-16](#bc-ord-16) |
| `orderShipment.orderLines.orderLine[].intentToCancelOverride` | **none** | [BC-ORD-16](#bc-ord-16) |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].status` | **none** | Implied by the endpoint (always Shipped). |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].statusQuantity.amount` | `orderLines[].shipQuantity.amount` | string → number |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].statusQuantity.unitOfMeasurement` | `orderLines[].shipQuantity.unit` | values: [quantityUnit](#value-quantityunit) |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.shipDateTime` | `orderLines[].trackingInfo.shippedDate` | epoch ms → ISO-8601 |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.carrierName.carrier` | `orderLines[].trackingInfo.carrier` | values: [carrier](#value-carrier); [BC-ORD-11](#bc-ord-11) |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.carrierName.otherCarrier` | **none** | [BC-ORD-11](#bc-ord-11); V4 carrier is required: when V3 sent only otherCarrier, send carrier=OTHER. |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.methodCode` | `orderLines[].trackingInfo.methodCode` | values: [methodCode](#value-methodcode); [BC-ORD-12](#bc-ord-12) |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.trackingNumber` | `orderLines[].trackingInfo.trackingNumber` |  |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].trackingInfo.trackingURL` | **none** | [BC-ORD-11](#bc-ord-11) |
| `orderShipment.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].returnCenterAddress` | **none** | [BC-ORD-16](#bc-ord-16) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | `purchaseOrderId` | [BC-ORD-10](#bc-ord-10) |
| *(new)* | `shippedAt` |  |

## `cancelOrderLines`: `POST /v3/orders/{purchaseOrderId}/cancel`

- **V4:** `POST /v4/orders/{purchase-order-id}/cancel`, operation `cancelOrderLines` (orders). SDK: TS `client.orders.cancelOrderLines` · Py `client.orders.cancel_order_lines` · C# `client.Orders.CancelOrderLines`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-10](#bc-ord-10), [BC-ORD-13](#bc-ord-13)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `purchaseOrderId` | `purchase-order-id` |  |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `orderCancellation.orderLines.orderLine[].lineNumber` | `orderLines[].lineNumber` |  |
| `orderCancellation.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].status` | **none** | Implied (Cancelled). |
| `orderCancellation.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].cancellationReason` | `orderLines[].cancellationReason` | values: [cancellationReason](#value-cancellationreason); [BC-ORD-13](#bc-ord-13) |
| `orderCancellation.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].statusQuantity.amount` | `orderLines[].cancelQuantity.amount` | string → number |
| `orderCancellation.orderLines.orderLine[].orderLineStatuses.orderLineStatus[].statusQuantity.unitOfMeasurement` | `orderLines[].cancelQuantity.unit` | values: [quantityUnit](#value-quantityunit) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | `purchaseOrderId` | [BC-ORD-10](#bc-ord-10) |
| *(new)* | `cancelledAt` |  |

## `refundOrderLines`: `POST /v3/orders/{purchaseOrderId}/refund`

- **V4:** `POST /v4/orders/{purchase-order-id}/refund`, operation `refundOrderLines` (orders). SDK: TS `client.orders.refundOrderLines` · Py `client.orders.refund_order_lines` · C# `client.Orders.RefundOrderLines`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-ORD-10](#bc-ord-10), [BC-ORD-14](#bc-ord-14)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `purchaseOrderId` | `purchase-order-id` |  |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `orderRefund.purchaseOrderId` | **none** | Path parameter only. |
| `orderRefund.orderLines.orderLine[].lineNumber` | `orderLines[].lineNumber` |  |
| `orderRefund.orderLines.orderLine[].isFullRefund` | **none** | [BC-ORD-14](#bc-ord-14) |
| `orderRefund.orderLines.orderLine[].refunds.refund[].refundComments` | `orderLines[].reason` | One reason per line, max 500 characters. If a V3 line carries several refunds/comments, raise it with BC-ORD-14. |
| `orderRefund.orderLines.orderLine[].refunds.refund[].refundCharges.refundCharge[].refundReason` | `orderLines[].refundType` | see note; [BC-ORD-14](#bc-ord-14); There is no defined mapping from refundReason to RETURN\|CANCELLATION\|GOODWILL. Raise it; don't invent one. If refundComments is empty, carry the V3 reason text in orderLines[].reason. |
| `orderRefund.orderLines.orderLine[].refunds.refund[].refundCharges.refundCharge[].charge.chargeAmount.amount` | `orderLines[].refundAmount.amount` | number → decimal string; [BC-ORD-14](#bc-ord-14); V3 refund amounts are negative numbers; V4 doesn't document the sign of refundAmount. Don't negate or pass the sign through without confirmation. V3 also itemizes charges (PRODUCT/SHIPPING) and tax while V4 takes one amount per line; whether tax and shipping go into it is a business decision. Raise both. |
| `orderRefund.orderLines.orderLine[].refunds.refund[].refundCharges.refundCharge[].charge.chargeAmount.currency` | `orderLines[].refundAmount.currencyCode` |  |
| `orderRefund.orderLines.orderLine[].refunds.refund[].refundCharges.refundCharge[].charge.tax` | **none** | [BC-ORD-14](#bc-ord-14) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| *(whole body)* | `purchaseOrderId` | [BC-ORD-10](#bc-ord-10) |
| *(new)* | `refundId` |  |
| *(new)* | `refundedAt` |  |

## `issueRefund`: `POST /v3/returns/{returnOrderId}/refund`

- **V4:** `POST /v4/orders/{purchase-order-id}/refund`, operation `refundOrderLines` (orders). SDK: TS `client.orders.refundOrderLines` · Py `client.orders.refund_order_lines` · C# `client.Orders.RefundOrderLines`
- **Kind:** partial; **confidence:** low
- **Behaviour changes to raise:** [BC-ORD-14](#bc-ord-14), [BC-ORD-18](#bc-ord-18)

Walmart's portal mapping lists this as "partly" covered by `refundOrderLines` (refunds only). Reading returns
(`GET /v3/returns`) stays on V3, and so does the return order data needed to translate the ids.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `returnOrderId` | `purchase-order-id` | see note; [BC-ORD-18](#bc-ord-18); Look up the return with V3 getReturns: returnOrderLines[].purchaseOrderId. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `customerOrderId` | **none** | Not sent; V4 is keyed by purchase order. |
| `refundLines[].returnOrderLineNumber` | `orderLines[].lineNumber` | see note; [BC-ORD-18](#bc-ord-18); Use getReturns returnOrderLines[].purchaseOrderLineNumber (integer → string). |
| `refundLines[].quantity` | **none** | [BC-ORD-18](#bc-ord-18) |
| *(new)* | `orderLines[].refundType` | RETURN. |
| *(new)* | `orderLines[].refundAmount` | [BC-ORD-18](#bc-ord-18); Caller-supplied. getReturns returnOrderLines[].chargeTotals is the V3 source the user may choose; sign undocumented (see refundOrderLines). |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `returnOrderId` | **none** | Not returned; keep the returnOrderId you already have. Don't store purchaseOrderId in its place. |
| *(new)* | `purchaseOrderId` |  |
| *(new)* | `refundId` |  |

## Fields: order-header

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `purchaseOrderId` | `purchaseOrderId` |  |
| `customerOrderId` | `customerOrderId` |  |
| `customerEmailId` | `payload.buyerEmail` via `getOrderBuyerInfo` | extra call |
| `orderDate` | `purchaseDate` | epoch ms → ISO-8601; V3 sends epoch ms at runtime even where the schema says date-time. |
| `buyerId` | **none** | [BC-ORD-15](#bc-ord-15) |
| `mart` | **none** | [BC-ORD-15](#bc-ord-15) |
| `isGuest` | **none** | [BC-ORD-15](#bc-ord-15) |
| `paymentTypes` | **none** | [BC-ORD-15](#bc-ord-15) |
| `pickupPersons` | **none** | [BC-ORD-15](#bc-ord-15) |
| `shippingInfo.phone` | **none** | [BC-ORD-06](#bc-ord-06); No V4 equivalent. getOrderBuyerInfo.buyerPhoneAnonymized is the buyer's phone masked to its last 4 digits: display only, never a contact or label phone. |
| `shippingInfo.estimatedDeliveryDate` | **none** | [BC-ORD-05](#bc-ord-05) |
| `shippingInfo.estimatedShipDate` | **none** | [BC-ORD-05](#bc-ord-05) |
| `shippingInfo.methodCode` | **none** | [BC-ORD-05](#bc-ord-05) |
| `shippingInfo.postalAddress.name` | `shippingAddress.name` |  |
| `shippingInfo.postalAddress.address1` | `shippingAddress.addressLine1` |  |
| `shippingInfo.postalAddress.address2` | `shippingAddress.addressLine2` |  |
| `shippingInfo.postalAddress.city` | `shippingAddress.city` |  |
| `shippingInfo.postalAddress.state` | `shippingAddress.state` |  |
| `shippingInfo.postalAddress.postalCode` | `shippingAddress.postalCode` |  |
| `shippingInfo.postalAddress.country` | `shippingAddress.country` | confidence: medium; V3 sent USA (alpha-3); V4 defaults to US (alpha-2). Normalise; don't compare literals. |
| `shippingInfo.postalAddress.addressType` | **none** | [BC-ORD-15](#bc-ord-15) |
| `orderSummary.totalAmount.currencyAmount` | `orderTotal.amount` | number → decimal string |
| `orderSummary.totalAmount.currencyUnit` | `orderTotal.currencyCode` |  |
| `orderSummary.orderSubTotals` | **none** | [BC-ORD-07](#bc-ord-07) |
| `shipNode.id` | **none** | [BC-ORD-19](#bc-ord-19); V4 orderLines[].shipNode is documented only as the Walmart ship node for WFS orders; seller-fulfilled orders have no ship-node field. |
| `shipNode.name` | **none** | Not returned; look it up with shipping-management.listSupplySources if needed. |
| `shipNode.type` | `fulfillmentType` | values: [shipNodeType](#value-shipnodetype); confidence: low |
| *(new)* | `sellerId` | New. |
| *(new)* | `orderStatus` | New: order-level status. V3 code derived it from the line statuses. |
| *(new)* | `lastUpdatedDate` | New. |

## Fields: order-line

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `lineNumber` | `lineNumber` |  |
| `item.sku` | `sellerSku` |  |
| `item.productName` | `productName` |  |
| `item.imageUrl` | **none** | [BC-ORD-15](#bc-ord-15) |
| `item.weight` | **none** | [BC-ORD-15](#bc-ord-15) |
| `charges.charge[]` | `itemPrice` | see note; confidence: low; [BC-ORD-07](#bc-ord-07); Take chargeAmount.amount (number → decimal string) and chargeAmount.currency (→ itemPrice.currencyCode) from the charge with chargeType=PRODUCT. SHIPPING charges and all tax amounts have no V4 field. The spec doesn't say whether itemPrice is a unit or a line total; verify. |
| `orderLineQuantity.amount` | `quantity.amount` | string → number |
| `orderLineQuantity.unitOfMeasurement` | `quantity.unit` | values: [quantityUnit](#value-quantityunit) |
| `statusDate` | **none** | [BC-ORD-08](#bc-ord-08) |
| `orderLineStatuses.orderLineStatus[].status` | `lineStatus` | see note; values: [orderStatus](#value-orderstatus); [BC-ORD-08](#bc-ord-08); V3 can hold several statuses per line (quantity splits). V4 has one lineStatus. |
| `orderLineStatuses.orderLineStatus[].statusQuantity` | **none** | [BC-ORD-08](#bc-ord-08) |
| `orderLineStatuses.orderLineStatus[].trackingInfo` | **none** | [BC-ORD-08](#bc-ord-08) |
| `orderLineStatuses.orderLineStatus[].cancellationReason` | **none** | [BC-ORD-08](#bc-ord-08) |
| `orderLineStatuses.orderLineStatus[].returnCenterAddress` | **none** | [BC-ORD-08](#bc-ord-08) |
| `returnOrderId` | **none** | [BC-ORD-15](#bc-ord-15) |
| `refund` | **none** | [BC-ORD-07](#bc-ord-07) |
| `fulfillment.fulfillmentOption` | `fulfillmentOption` | V4 restricts this to S2H, S2S, PICKUP_TODAY. |
| `fulfillment.shipMethod` | **none** | [BC-ORD-05](#bc-ord-05) |
| `fulfillment.storeId` | **none** | [BC-ORD-15](#bc-ord-15) |
| `fulfillment.pickUpDateTime` | **none** | [BC-ORD-15](#bc-ord-15) |
| `fulfillment.pickUpBy` | **none** | [BC-ORD-15](#bc-ord-15) |
| `fulfillment.shippingProgramType` | **none** | [BC-ORD-15](#bc-ord-15) |
| `intentToCancel` | **none** | [BC-ORD-09](#bc-ord-09) |
| `originalCarrierMethod` | **none** | [BC-ORD-15](#bc-ord-15) |
| `referenceLineId` | **none** | [BC-ORD-15](#bc-ord-15) |
| `serialNumbers` | **none** | [BC-ORD-15](#bc-ord-15) |
| `configId` | **none** | [BC-ORD-15](#bc-ord-15) |
| `sellerOrderId` | **none** | [BC-ORD-16](#bc-ord-16) |
| *(new)* | `walmartItemId` | New. |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: orderStatus

| V3 value | V4 value | Note |
|---|---|---|
| `Created` | `Created` | |
| `Acknowledged` | `Acknowledged` | |
| `Shipped` | `Shipped` | |
| `Delivered` | `Delivered` | |
| `Cancelled` | `Cancelled` | |
| `Refund` | `Refunded` | |

### Value: quantityUnit

| V3 value | V4 value | Note |
|---|---|---|
| `EACH` | `EACH` | |
| `EA` | `EA` | |

### Value: shipNodeType

V3 order shipNode.type / shipNodeType filter -> V4 fulfillmentType.

| V3 value | V4 value | Note |
|---|---|---|
| `SellerFulfilled` | `SellerFulfilled` | |
| `WFSFulfilled` | `WFS` | |
| `3PLFulfilled` | **none** | |

### Value: cancellationReason

| V3 value | V4 value | Note |
|---|---|---|
| `CUSTOMER_REQUESTED_SELLER_TO_CANCEL` | `CUSTOMER_REQUESTED` | |
| `SELLER_CANCEL_PRICING_ERROR` | `PRICE_ERROR` | |
| `SELLER_CANCEL_OUT_OF_STOCK` | `OUT_OF_STOCK` | |
| `SELLER_CANCEL_FRAUD_STOP_SHIPMENT` | `SELLER_INITIATED` | lossy |
| `SELLER_CANCEL_ADDRESS_NOT_SERVICEABLE` | `SELLER_INITIATED` | lossy |

### Value: methodCode

V4 adds SameDay. Don't map OneDay to SameDay; they are different services.

| V3 value | V4 value | Note |
|---|---|---|
| `Standard` | `Standard` | |
| `Express` | `Express` | |
| `Freight` | `Freight` | |
| `OneDay` | **none** | |
| `WhiteGlove` | **none** | |
| `Value` | **none** | |

### Value: carrier

| V3 value | V4 value | Note |
|---|---|---|
| `UPS` | `UPS` | |
| `USPS` | `USPS` | |
| `FedEx` | `FedEx` | |
| `FDX` | `FedEx` | |
| `OnTrac` | `OnTrac` | |
| `LS` | `LaserShip` | confidence: medium; LS is LaserShip in Walmart's V3 carrier list. Don't confuse it with LSO. |
| `FEDEXSP` | `FedEx` | confidence: low; FedEx SmartPost; final-mile delivery is often USPS. Confirm with the user. |
| `UPSMI` | `OTHER` | lossy; UPS Mail Innovations: don't map to UPS; its tracking numbers aren't UPS tracking. |
| *any other* | `OTHER` | lossy; Every other V3 carrier (~50, e.g. DHL, LSO, Canada Post) becomes OTHER, and V4 has no field for the carrier name. |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-ORD-18

**Return refunds need a purchase-order line and an amount** — 🛑 blocking

- **V3:** POST /v3/returns/{returnOrderId}/refund refunds return lines by quantity; Walmart computes the amount.
- **V4:** orders.refundOrderLines refunds purchase-order lines and requires refundAmount and refundType from the caller.
- **Impact:** The code must translate return ids to PO lines and decide the refund amount itself; mistakes refund the wrong money.
- **Agent action:** Stop and raise it. Keep the V3 return refund until the user approves the amount rule.

### BC-ORD-01

**Order lists can't be filtered by date** — 🛑 blocking

- **V3:** getAllOrders / getAllReleasedOrders filter by created, last-modified and expected-ship date windows, and default to the last 7 days (max 180 days / 20,000 orders) when no date is sent.
- **V4:** getOrders documents createdAfter, createdBefore and lastUpdatedAfter, but says they are not supported (400 FILTER_NOT_SUPPORTED). No expected-ship-date filter and no default window.
- **Impact:** Applies to every order-list migration, even code that never sent a date: results now span all history. Incremental order sync ("orders changed since the last run") can't be expressed; paging everything by status changes volume, latency and rate-limit cost.
- **Agent action:** Stop and raise it. Don't replace the poller with a full-scan loop without the user's approval.

### BC-ORD-02

**Order list filters removed, including the implicit SellerFulfilled-only default** — ⚠️ lossy

- **V3:** Filter by sku, customerOrderId, shipNodeType, shippingProgramType, orderType. shipNodeType defaults to SellerFulfilled, so calls without it return seller-fulfilled orders only.
- **V4:** Not available. fulfillmentTypes exists but returns 400 FILTER_NOT_SUPPORTED; nothing says WFS orders are excluded.
- **Impact:** Applies to every order-list migration: unfiltered pages, and WFS orders may reach code that acknowledges, ships or cancels orders.
- **Agent action:** Stop and raise it. With the user's approval, filter client-side (fulfillmentType == SellerFulfilled, orderLines[].sellerSku, customerOrderId) before any action call.

### BC-ORD-03

**Status filter moves from line level to order level** — ⚠️ lossy

- **V3:** status matches purchase orders that have any line in that status (released orders: any line Created).
- **V4:** orderStatuses (one value) matches the order-level orderStatus.
- **Impact:** Partly processed orders (e.g. some lines shipped, some still Created) can drop out of a Created poll, leaving lines unshipped.
- **Agent action:** Raise it. Don't assume order-level status equals the V3 line-level match.

### BC-ORD-04

**No total count in order lists** — ⚠️ lossy

- **V3:** list.meta.totalCount
- **V4:** Only payload.nextToken.
- **Impact:** UIs or progress logic that show totals break.
- **Agent action:** Raise it.

### BC-ORD-05

**Ship-by / deliver-by dates and shipping method are not returned** — ⚠️ lossy

- **V3:** shippingInfo.estimatedShipDate, estimatedDeliveryDate, methodCode; line fulfillment.shipMethod.
- **V4:** No equivalent fields in getOrder, getOrders or getOrderItems.
- **Impact:** SLA tracking, carrier/service selection and late-shipment prevention lose their inputs.
- **Agent action:** Stop and raise it. Don't default these values.

### BC-ORD-06

**Buyer phone is masked and buyer data needs another call** — ⚠️ lossy

- **V3:** shippingInfo.phone (full number) and customerEmailId on the order.
- **V4:** getOrderBuyerInfo returns buyerName, buyerEmail and buyerPhoneAnonymized (last four digits only).
- **Impact:** Label creation with third-party carriers that require a recipient phone, and customer-contact flows, lose the full number. Each order costs one more call.
- **Agent action:** Raise it.

### BC-ORD-07

**Charge, tax and refund breakdown not returned** — ⚠️ lossy

- **V3:** Per-line charges (PRODUCT, SHIPPING) with tax; orderSummary.orderSubTotals; line refund details.
- **V4:** One itemPrice per line and one orderTotal.
- **Impact:** Accounting, invoicing, tax remittance and reconciliation code loses its inputs.
- **Agent action:** Stop and raise it.

### BC-ORD-08

**Per-line status history and tracking not returned** — ⚠️ lossy

- **V3:** orderLineStatuses.orderLineStatus[] with quantity splits, trackingInfo, cancellationReason, statusDate.
- **V4:** One lineStatus per line; no tracking or quantity breakdown in reads.
- **Impact:** Partial shipments or cancellations can't be seen; tracking lookups by order break.
- **Agent action:** Raise it.

### BC-ORD-09

**Customer cancel intent not exposed** — ⚠️ lossy

- **V3:** orderLine.intentToCancel and the intentToCancelOverride flag on ship.
- **V4:** Not present.
- **Impact:** Code that stops shipping a line after a customer requests cancellation loses that signal.
- **Agent action:** Stop and raise it.

### BC-ORD-10

**Action responses no longer return the order; acknowledge needs lines** — ℹ️ changed

- **V3:** acknowledge/ship/cancel/refund return the updated Order; acknowledge takes no body.
- **V4:** They return purchaseOrderId + a timestamp (refund also returns refundId). acknowledgeOrder requires orderLines[].
- **Impact:** One extra read where callers used the returned order; acknowledge needs the line list first.
- **Agent action:** Raise it as informational, then re-fetch the order where its data was used.

### BC-ORD-11

**Carrier list narrowed; carrier name and tracking URL dropped** — ⚠️ lossy

- **V3:** ~55 carriers + otherCarrier free text + trackingURL.
- **V4:** UPS, USPS, FedEx, OnTrac, LaserShip, WALMART_GROUND, OTHER. No carrier-name or tracking-URL field.
- **Impact:** For most regional and international carriers, Walmart customers may no longer get working tracking.
- **Agent action:** Stop and raise it, listing the carriers the codebase actually sends.

### BC-ORD-12

**Shipping method codes OneDay, WhiteGlove and Value not accepted** — 🛑 blocking

- **V3:** Standard, Express, OneDay, Freight, WhiteGlove, Value
- **V4:** Standard, Express, SameDay, Freight. methodCode is optional in V4 (it was required in V3).
- **Impact:** Shipments sent with those method codes have no valid V4 value.
- **Agent action:** Stop and raise it, offering the option of omitting methodCode for those shipments. Never substitute another code.

### BC-ORD-13

**Cancellation reasons collapsed** — ⚠️ lossy

- **V3:** 5 reasons, including fraud stop and address not serviceable.
- **V4:** CUSTOMER_REQUESTED, OUT_OF_STOCK, PRICE_ERROR, SELLER_INITIATED
- **Impact:** Fraud and address cancellations become SELLER_INITIATED; reporting on reasons loses detail.
- **Agent action:** Raise it.

### BC-ORD-14

**Refund model changed** — 🛑 blocking

- **V3:** Per-line list of charges, each with refundReason (22 values), amount and tax; isFullRefund flag.
- **V4:** One refundAmount + refundType (RETURN|CANCELLATION|GOODWILL) + free-text reason per line.
- **Impact:** Refund amounts (with or without tax and shipping) and the refund type are business decisions the code can't infer.
- **Agent action:** Stop and raise it. Ask for the refundReason→refundType table and the amount rule.

### BC-ORD-15

**Secondary order data removed** — ⚠️ lossy

- **V3:** buyerId, mart, isGuest, paymentTypes, pickupPersons, addressType, product image/weight (productInfo), replacement-order info (orderType, originalCustomerOrderID), returnOrderId, store pickup details, serialNumbers, configId, referenceLineId, originalCarrierMethod.
- **V4:** Not present.
- **Impact:** Depends on use. Store pickup (pickupPersons, pickUpBy) and replacement orders are the most likely to matter.
- **Agent action:** Raise it if the codebase reads any of these fields; otherwise drop them silently.

### BC-ORD-16

**Ship request drops sellerOrderId, return address and cancel override** — ⚠️ lossy

- **V3:** sellerOrderId (required), returnCenterAddress and intentToCancelOverride on each shipped line.
- **V4:** Not accepted.
- **Impact:** Custom return addresses on shipments and the seller's own order reference are no longer sent to Walmart.
- **Agent action:** Raise it if the codebase sends returnCenterAddress or relies on sellerOrderId.

### BC-ORD-17

**Quantity splits with different tracking per line** — ℹ️ changed

- **V3:** A line can carry several orderLineStatus entries (quantity splits with different tracking numbers) in one call.
- **V4:** Each orderLines[] entry carries one trackingInfo and shipQuantity; whether a lineNumber may repeat is undocumented. shipOrderMultiPackage exists for multi-package shipments.
- **Impact:** Split shipments need restructuring.
- **Agent action:** Raise it. Use one call per package, or shipOrderMultiPackage only if the user approves it.

### BC-ORD-19

**Seller ship node not returned for seller-fulfilled orders** — ⚠️ lossy

- **V3:** Order-level shipNode (type, name, id) for every order, including the seller's own nodes.
- **V4:** orderLines[].shipNode is documented only as the Walmart ship node for WFS orders.
- **Impact:** Warehouse routing by ship node breaks silently for seller-fulfilled orders.
- **Agent action:** Stop and raise it if the code reads shipNode.

### BC-ORD-20

**Post-shipment tracking correction not available** — ⚠️ lossy

- **V3:** processMode=PARTIAL_UPDATE on the ship call updates tracking on already-shipped lines.
- **V4:** No documented way to correct tracking; re-posting a shipped line is undocumented.
- **Impact:** Tracking-number fixes stop working.
- **Agent action:** Stop and raise it if the code sends processMode.

