<!-- Generated file — do not edit; regenerated with the SDK. -->

# Shipping — operations

Accessor: `client.shipping` · Source: `src/resources/shipping.ts` · 9 operations · Request and error types: namespace `Shipping`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelShipment2

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelShipment2(request: Shipping.CancelShipment2Request, options?: RequestOptions): ApiPromise<CancelShipmentResponseShipping, Shipping.CancelShipment2Error>`
- **Wire**: `PUT /v4/fulfillment/shipping/shipments/{shipment-id}/cancel`
- **Auth**: `sellerAuth` (scopes: `shipping:write`)
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelShipmentResponseShipping`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.CancelShipment2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.CancelShipment2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelShipmentResponseShipping` | `cancelShipmentResponseShippingSchema` | `src/models/cancel-shipment-response-shipping.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getAccessPoints

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAccessPoints(request: Shipping.GetAccessPointsRequest, options?: RequestOptions): ApiPromise<GetAccessPointsResponse, Shipping.GetAccessPointsError>`
- **Wire**: `GET /v4/fulfillment/shipping/access-points`
- **Auth**: `sellerAuth` (scopes: `shipping:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAccessPointsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.GetAccessPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.GetAccessPointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accessPointTypes` | `query` | `string` | yes |
| `countryCode` | `query` | `string` | yes |
| `postalCode` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAccessPointsResponse` | `getAccessPointsResponseSchema` | `src/models/get-access-points-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getAdditionalInputs

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAdditionalInputs(request: Shipping.GetAdditionalInputsRequest, options?: RequestOptions): ApiPromise<GetAdditionalInputsResponse, Shipping.GetAdditionalInputsError>`
- **Wire**: `GET /v4/fulfillment/shipping/shipments/additional-input-schemas`
- **Auth**: `sellerAuth` (scopes: `shipping:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAdditionalInputsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.GetAdditionalInputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.GetAdditionalInputsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `rateId` | `query` | `string` | yes |
| `requestToken` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAdditionalInputsResponse` | `getAdditionalInputsResponseSchema` | `src/models/get-additional-inputs-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getRates

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRates(request: Shipping.GetRatesRequestParams, options?: RequestOptions): ApiPromise<GetRatesResponse, Shipping.GetRatesError>`
- **Wire**: `POST /v4/fulfillment/shipping/shipment-rates`
- **Auth**: `sellerAuth` (scopes: `shipping:read`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetRatesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.GetRatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.GetRatesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetRatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRatesRequest` | `getRatesRequestSchema` | `src/models/get-rates-request.ts` |
| `GetRatesResponse` | `getRatesResponseSchema` | `src/models/get-rates-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getShipmentDocuments

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipmentDocuments(request: Shipping.GetShipmentDocumentsRequest, options?: RequestOptions): ApiPromise<GetShipmentDocumentsResponse, Shipping.GetShipmentDocumentsError>`
- **Wire**: `GET /v4/fulfillment/shipping/shipments/{shipment-id}/documents`
- **Auth**: `sellerAuth` (scopes: `shipping:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetShipmentDocumentsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.GetShipmentDocumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.GetShipmentDocumentsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `packageClientReferenceId` | `query` | — | `string` | no |
| `format` | `query` | — | `FormatShipping` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormatShipping` | `formatShippingSchema` | `src/models/format-shipping.ts` |
| `GetShipmentDocumentsResponse` | `getShipmentDocumentsResponseSchema` | `src/models/get-shipment-documents-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getTracking

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTracking(request: Shipping.GetTrackingRequest, options?: RequestOptions): ApiPromise<GetTrackingResponse, Shipping.GetTrackingError>`
- **Wire**: `GET /v4/fulfillment/shipping/tracking-events`
- **Auth**: `sellerAuth` (scopes: `shipping:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTrackingResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.GetTrackingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.GetTrackingRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `trackingId` | `query` | `string` | yes |
| `carrierId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTrackingResponse` | `getTrackingResponseSchema` | `src/models/get-tracking-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### oneClickShipment

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `oneClickShipment(request: Shipping.OneClickShipmentRequestParams, options?: RequestOptions): ApiPromise<OneClickShipmentResponse, Shipping.OneClickShipmentError>`
- **Wire**: `POST /v4/fulfillment/shipping/shipments/oneClickShipment`
- **Auth**: `sellerAuth` (scopes: `shipping:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `OneClickShipmentResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.OneClickShipmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.OneClickShipmentRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OneClickShipmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `OneClickShipmentRequest` | `oneClickShipmentRequestSchema` | `src/models/one-click-shipment-request.ts` |
| `OneClickShipmentResponse` | `oneClickShipmentResponseSchema` | `src/models/one-click-shipment-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### purchaseShipment

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `purchaseShipment(request: Shipping.PurchaseShipmentRequestParams, options?: RequestOptions): ApiPromise<PurchaseShipmentResponse, Shipping.PurchaseShipmentError>`
- **Wire**: `POST /v4/fulfillment/shipping/shipments`
- **Auth**: `sellerAuth` (scopes: `shipping:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PurchaseShipmentResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.PurchaseShipmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.PurchaseShipmentRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PurchaseShipmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PurchaseShipmentRequest` | `purchaseShipmentRequestSchema` | `src/models/purchase-shipment-request.ts` |
| `PurchaseShipmentResponse` | `purchaseShipmentResponseSchema` | `src/models/purchase-shipment-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### submitNdrFeedback

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `submitNdrFeedback(request: Shipping.SubmitNdrFeedbackRequestParams, options?: RequestOptions): ApiPromise<undefined, Shipping.SubmitNdrFeedbackError>`
- **Wire**: `POST /v4/fulfillment/shipping/ndr-feedback`
- **Auth**: `sellerAuth` (scopes: `shipping:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Shipping.SubmitNdrFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Shipping.SubmitNdrFeedbackRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SubmitNdrFeedbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubmitNdrFeedbackRequest` | `submitNdrFeedbackRequestSchema` | `src/models/submit-ndr-feedback-request.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

