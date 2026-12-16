<!-- Generated file — do not edit; regenerated with the SDK. -->

# Orders — operations

Accessor: `client.orders` · Source: `src/resources/orders.ts` · 14 operations · Request and error types: namespace `Orders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acknowledgeOrder

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `acknowledgeOrder(request: Orders.AcknowledgeOrderRequestParams, options?: RequestOptions): ApiPromise<AcknowledgeOrderResponse, Orders.AcknowledgeOrderError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/acknowledge`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AcknowledgeOrderResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.AcknowledgeOrderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.AcknowledgeOrderRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `AcknowledgeOrderRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AcknowledgeOrderRequest` | `acknowledgeOrderRequestSchema` | `src/models/acknowledge-order-request.ts` |
| `AcknowledgeOrderResponse` | `acknowledgeOrderResponseSchema` | `src/models/acknowledge-order-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### cancelOrderLines

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelOrderLines(request: Orders.CancelOrderLinesRequestParams, options?: RequestOptions): ApiPromise<CancelOrderLinesResponse, Orders.CancelOrderLinesError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/cancel`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelOrderLinesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.CancelOrderLinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.CancelOrderLinesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `CancelOrderLinesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelOrderLinesRequest` | `cancelOrderLinesRequestSchema` | `src/models/cancel-order-lines-request.ts` |
| `CancelOrderLinesResponse` | `cancelOrderLinesResponseSchema` | `src/models/cancel-order-lines-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### deliverOrderLines

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deliverOrderLines(request: Orders.DeliverOrderLinesRequestParams, options?: RequestOptions): ApiPromise<DeliverOrderLinesResponse, Orders.DeliverOrderLinesError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/deliver`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeliverOrderLinesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.DeliverOrderLinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.DeliverOrderLinesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `DeliverOrderLinesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeliverOrderLinesRequest` | `deliverOrderLinesRequestSchema` | `src/models/deliver-order-lines-request.ts` |
| `DeliverOrderLinesResponse` | `deliverOrderLinesResponseSchema` | `src/models/deliver-order-lines-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrder

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrder(request: Orders.GetOrderRequest, options?: RequestOptions): ApiPromise<GetOrderResponse, Orders.GetOrderError>`
- **Wire**: `GET /v4/orders/{purchase-order-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrderResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrderRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrderResponse` | `getOrderResponseSchema` | `src/models/get-order-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrderAddress

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrderAddress(request: Orders.GetOrderAddressRequest, options?: RequestOptions): ApiPromise<GetOrderAddressResponse, Orders.GetOrderAddressError>`
- **Wire**: `GET /v4/orders/{purchase-order-id}/address`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrderAddressResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrderAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrderAddressRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrderAddressResponse` | `getOrderAddressResponseSchema` | `src/models/get-order-address-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrderBuyerInfo

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrderBuyerInfo(request: Orders.GetOrderBuyerInfoRequest, options?: RequestOptions): ApiPromise<GetOrderBuyerInfoResponse, Orders.GetOrderBuyerInfoError>`
- **Wire**: `GET /v4/orders/{purchase-order-id}/buyer-info`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrderBuyerInfoResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrderBuyerInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrderBuyerInfoRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrderBuyerInfoResponse` | `getOrderBuyerInfoResponseSchema` | `src/models/get-order-buyer-info-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrderItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrderItems(request: Orders.GetOrderItemsRequest, options?: RequestOptions): ApiPromise<GetOrderItemsResponse, Orders.GetOrderItemsError>`
- **Wire**: `GET /v4/orders/{purchase-order-id}/items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrderItemsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrderItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrderItemsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrderItemsResponse` | `getOrderItemsResponseSchema` | `src/models/get-order-items-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrderRegulatedInfo

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrderRegulatedInfo(request: Orders.GetOrderRegulatedInfoRequest, options?: RequestOptions): ApiPromise<GetOrderRegulatedInfoResponse, Orders.GetOrderRegulatedInfoError>`
- **Wire**: `GET /v4/orders/{purchase-order-id}/regulated-info`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrderRegulatedInfoResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrderRegulatedInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrderRegulatedInfoRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOrderRegulatedInfoResponse` | `getOrderRegulatedInfoResponseSchema` | `src/models/get-order-regulated-info-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getOrders

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOrders(request?: Orders.GetOrdersRequest, options?: RequestOptions): ApiPromise<GetOrdersResponse, Orders.GetOrdersError>`
- **Wire**: `GET /v4/orders`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOrdersResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.GetOrdersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.GetOrdersRequest` (7):

| Field | Channel | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- |
| `createdAfter` | `query` | `Date` (date-time) | no | — | — |
| `createdBefore` | `query` | `Date` (date-time) | no | — | — |
| `lastUpdatedAfter` | `query` | `Date` (date-time) | no | — | — |
| `orderStatuses` | `query` | `OrderStatusGetOrders[]` | no | — | `csv` |
| `fulfillmentTypes` | `query` | `FulfillmentTypeGetOrders[]` | no | — | `csv` |
| `pageSize` | `query` | `number` | no | `100` | — |
| `nextToken` | `query` | `string` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `OrderStatusGetOrders` | `orderStatusGetOrdersSchema` | `src/models/order-status-get-orders.ts` |
| `FulfillmentTypeGetOrders` | `fulfillmentTypeGetOrdersSchema` | `src/models/fulfillment-type-get-orders.ts` |
| `GetOrdersResponse` | `getOrdersResponseSchema` | `src/models/get-orders-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### refundOrderLines

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `refundOrderLines(request: Orders.RefundOrderLinesRequestParams, options?: RequestOptions): ApiPromise<RefundOrderLinesResponse, Orders.RefundOrderLinesError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/refund`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RefundOrderLinesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.RefundOrderLinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.RefundOrderLinesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `RefundOrderLinesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RefundOrderLinesRequest` | `refundOrderLinesRequestSchema` | `src/models/refund-order-lines-request.ts` |
| `RefundOrderLinesResponse` | `refundOrderLinesResponseSchema` | `src/models/refund-order-lines-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### shipOrderLines

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `shipOrderLines(request: Orders.ShipOrderLinesRequestParams, options?: RequestOptions): ApiPromise<ShipOrderLinesResponse, Orders.ShipOrderLinesError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/shipping`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ShipOrderLinesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.ShipOrderLinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.ShipOrderLinesRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `ShipOrderLinesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShipOrderLinesRequest` | `shipOrderLinesRequestSchema` | `src/models/ship-order-lines-request.ts` |
| `ShipOrderLinesResponse` | `shipOrderLinesResponseSchema` | `src/models/ship-order-lines-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### shipOrderMultiPackage

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `shipOrderMultiPackage(request: Orders.ShipOrderMultiPackageRequest, options?: RequestOptions): ApiPromise<MultiPackageShipResponse, Orders.ShipOrderMultiPackageError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/multi-package-shipping`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MultiPackageShipResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.ShipOrderMultiPackageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.ShipOrderMultiPackageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `MultiPackageShipRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MultiPackageShipRequest` | `multiPackageShipRequestSchema` | `src/models/multi-package-ship-request.ts` |
| `MultiPackageShipResponse` | `multiPackageShipResponseSchema` | `src/models/multi-package-ship-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### updateShipmentStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateShipmentStatus(request: Orders.UpdateShipmentStatusRequestParams, options?: RequestOptions): ApiPromise<UpdateShipmentStatusResponse, Orders.UpdateShipmentStatusError>`
- **Wire**: `POST /v4/orders/{purchase-order-id}/shipment-status`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateShipmentStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.UpdateShipmentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.UpdateShipmentStatusRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `UpdateShipmentStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateShipmentStatusRequest` | `updateShipmentStatusRequestSchema` | `src/models/update-shipment-status-request.ts` |
| `UpdateShipmentStatusResponse` | `updateShipmentStatusResponseSchema` | `src/models/update-shipment-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### updateVerificationStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateVerificationStatus(request: Orders.UpdateVerificationStatusRequestParams, options?: RequestOptions): ApiPromise<UpdateVerificationStatusResponse, Orders.UpdateVerificationStatusError>`
- **Wire**: `PATCH /v4/orders/{purchase-order-id}/regulated-info`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVerificationStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Orders.UpdateVerificationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"errorList6"` [503] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Orders.UpdateVerificationStatusRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `purchaseOrderId` | `path` | `purchase-order-id` | `string` | yes |
| `body` | `body` | — | `UpdateVerificationStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateVerificationStatusRequest` | `updateVerificationStatusRequestSchema` | `src/models/update-verification-status-request.ts` |
| `UpdateVerificationStatusResponse` | `updateVerificationStatusResponseSchema` | `src/models/update-verification-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

