<!-- Generated file — do not edit; regenerated with the SDK. -->

# WfsInbound — operations

Accessor: `client.wfsInbound` · Source: `src/resources/wfs-inbound.ts` · 52 operations · Request and error types: namespace `WfsInbound`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelInboundPlan

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelInboundPlan(request: WfsInbound.CancelInboundPlanRequest, options?: RequestOptions): ApiPromise<CancelInboundPlanResponse, WfsInbound.CancelInboundPlanError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/cancel`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelInboundPlanResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.CancelInboundPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.CancelInboundPlanRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelInboundPlanResponse` | `cancelInboundPlanResponseSchema` | `src/models/cancel-inbound-plan-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### cancelSelfShipAppointment

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelSelfShipAppointment(request: WfsInbound.CancelSelfShipAppointmentRequestParams, options?: RequestOptions): ApiPromise<CancelSelfShipAppointmentResponse, WfsInbound.CancelSelfShipAppointmentError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-cancel`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelSelfShipAppointmentResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.CancelSelfShipAppointmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.CancelSelfShipAppointmentRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `CancelSelfShipAppointmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelSelfShipAppointmentRequest` | `cancelSelfShipAppointmentRequestSchema` | `src/models/cancel-self-ship-appointment-request.ts` |
| `CancelSelfShipAppointmentResponse` | `cancelSelfShipAppointmentResponseSchema` | `src/models/cancel-self-ship-appointment-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### confirmDeliveryWindowOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmDeliveryWindowOptions(request: WfsInbound.ConfirmDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise<ConfirmDeliveryWindowOptionsResponse, WfsInbound.ConfirmDeliveryWindowOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options/{delivery-window-option-id}/confirm`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfirmDeliveryWindowOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ConfirmDeliveryWindowOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ConfirmDeliveryWindowOptionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `deliveryWindowOptionId` | `path` | `delivery-window-option-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfirmDeliveryWindowOptionsResponse` | `confirmDeliveryWindowOptionsResponseSchema` | `src/models/confirm-delivery-window-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### confirmPackingOption

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmPackingOption(request: WfsInbound.ConfirmPackingOptionRequest, options?: RequestOptions): ApiPromise<ConfirmPackingOptionResponse, WfsInbound.ConfirmPackingOptionError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfirmPackingOptionResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ConfirmPackingOptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ConfirmPackingOptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `packingOptionId` | `path` | `packing-option-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfirmPackingOptionResponse` | `confirmPackingOptionResponseSchema` | `src/models/confirm-packing-option-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### confirmPlacementOption

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmPlacementOption(request: WfsInbound.ConfirmPlacementOptionRequest, options?: RequestOptions): ApiPromise<ConfirmPlacementOptionResponse, WfsInbound.ConfirmPlacementOptionError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfirmPlacementOptionResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ConfirmPlacementOptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ConfirmPlacementOptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `placementOptionId` | `path` | `placement-option-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfirmPlacementOptionResponse` | `confirmPlacementOptionResponseSchema` | `src/models/confirm-placement-option-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### confirmShipmentContentUpdatePreview

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmShipmentContentUpdatePreview(request: WfsInbound.ConfirmShipmentContentUpdatePreviewRequest, options?: RequestOptions): ApiPromise<ConfirmShipmentContentUpdatePreviewResponse, WfsInbound.ConfirmShipmentContentUpdatePreviewError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfirmShipmentContentUpdatePreviewResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ConfirmShipmentContentUpdatePreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ConfirmShipmentContentUpdatePreviewRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `contentUpdatePreviewId` | `path` | `content-update-preview-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfirmShipmentContentUpdatePreviewResponse` | `confirmShipmentContentUpdatePreviewResponseSchema` | `src/models/confirm-shipment-content-update-preview-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### confirmTransportationOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `confirmTransportationOptions(request: WfsInbound.ConfirmTransportationOptionsRequestParams, options?: RequestOptions): ApiPromise<ConfirmTransportationOptionsResponse, WfsInbound.ConfirmTransportationOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConfirmTransportationOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ConfirmTransportationOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ConfirmTransportationOptionsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `body` | `body` | — | `ConfirmTransportationOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfirmTransportationOptionsRequest` | `confirmTransportationOptionsRequestSchema` | `src/models/confirm-transportation-options-request.ts` |
| `ConfirmTransportationOptionsResponse` | `confirmTransportationOptionsResponseSchema` | `src/models/confirm-transportation-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### createInboundPlan

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createInboundPlan(request: WfsInbound.CreateInboundPlanRequestParams, options?: RequestOptions): ApiPromise<CreateInboundPlanResponse, WfsInbound.CreateInboundPlanError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateInboundPlanResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.CreateInboundPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.CreateInboundPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateInboundPlanRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateInboundPlanRequest` | `createInboundPlanRequestSchema` | `src/models/create-inbound-plan-request.ts` |
| `CreateInboundPlanResponse` | `createInboundPlanResponseSchema` | `src/models/create-inbound-plan-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### createMarketplaceItemLabels

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createMarketplaceItemLabels(request: WfsInbound.CreateMarketplaceItemLabelsRequestParams, options?: RequestOptions): ApiPromise<CreateMarketplaceItemLabelsResponse, WfsInbound.CreateMarketplaceItemLabelsError>`
- **Wire**: `POST /v4/fulfillment/inbound/items/labels`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateMarketplaceItemLabelsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.CreateMarketplaceItemLabelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.CreateMarketplaceItemLabelsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateMarketplaceItemLabelsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateMarketplaceItemLabelsRequest` | `createMarketplaceItemLabelsRequestSchema` | `src/models/create-marketplace-item-labels-request.ts` |
| `CreateMarketplaceItemLabelsResponse` | `createMarketplaceItemLabelsResponseSchema` | `src/models/create-marketplace-item-labels-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generateDeliveryWindowOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generateDeliveryWindowOptions(request: WfsInbound.GenerateDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise<GenerateDeliveryWindowOptionsResponse, WfsInbound.GenerateDeliveryWindowOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateDeliveryWindowOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GenerateDeliveryWindowOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GenerateDeliveryWindowOptionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `scac` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenerateDeliveryWindowOptionsResponse` | `generateDeliveryWindowOptionsResponseSchema` | `src/models/generate-delivery-window-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generatePackingOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generatePackingOptions(request: WfsInbound.GeneratePackingOptionsRequest, options?: RequestOptions): ApiPromise<GeneratePackingOptionsResponse, WfsInbound.GeneratePackingOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GeneratePackingOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GeneratePackingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GeneratePackingOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GeneratePackingOptionsResponse` | `generatePackingOptionsResponseSchema` | `src/models/generate-packing-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generatePlacementOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generatePlacementOptions(request: WfsInbound.GeneratePlacementOptionsRequestParams, options?: RequestOptions): ApiPromise<GeneratePlacementOptionsResponse, WfsInbound.GeneratePlacementOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GeneratePlacementOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GeneratePlacementOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GeneratePlacementOptionsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `body` | `body` | — | `GeneratePlacementOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GeneratePlacementOptionsRequest` | `generatePlacementOptionsRequestSchema` | `src/models/generate-placement-options-request.ts` |
| `GeneratePlacementOptionsResponse` | `generatePlacementOptionsResponseSchema` | `src/models/generate-placement-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generateSelfShipAppointmentSlots

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generateSelfShipAppointmentSlots(request: WfsInbound.GenerateSelfShipAppointmentSlotsRequestParams, options?: RequestOptions): ApiPromise<GenerateSelfShipAppointmentSlotsResponse, WfsInbound.GenerateSelfShipAppointmentSlotsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateSelfShipAppointmentSlotsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GenerateSelfShipAppointmentSlotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GenerateSelfShipAppointmentSlotsRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `GenerateSelfShipAppointmentSlotsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenerateSelfShipAppointmentSlotsRequest` | `generateSelfShipAppointmentSlotsRequestSchema` | `src/models/generate-self-ship-appointment-slots-request.ts` |
| `GenerateSelfShipAppointmentSlotsResponse` | `generateSelfShipAppointmentSlotsResponseSchema` | `src/models/generate-self-ship-appointment-slots-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generateShipmentContentUpdatePreviews

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generateShipmentContentUpdatePreviews(request: WfsInbound.GenerateShipmentContentUpdatePreviewsRequestParams, options?: RequestOptions): ApiPromise<GenerateShipmentContentUpdatePreviewsResponse, WfsInbound.GenerateShipmentContentUpdatePreviewsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateShipmentContentUpdatePreviewsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GenerateShipmentContentUpdatePreviewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GenerateShipmentContentUpdatePreviewsRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `GenerateShipmentContentUpdatePreviewsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenerateShipmentContentUpdatePreviewsRequest` | `generateShipmentContentUpdatePreviewsRequestSchema` | `src/models/generate-shipment-content-update-previews-request.ts` |
| `GenerateShipmentContentUpdatePreviewsResponse` | `generateShipmentContentUpdatePreviewsResponseSchema` | `src/models/generate-shipment-content-update-previews-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### generateTransportationOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `generateTransportationOptions(request: WfsInbound.GenerateTransportationOptionsRequestParams, options?: RequestOptions): ApiPromise<GenerateTransportationOptionsResponse, WfsInbound.GenerateTransportationOptionsError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateTransportationOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GenerateTransportationOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GenerateTransportationOptionsRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `body` | `body` | — | `GenerateTransportationOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GenerateTransportationOptionsRequest` | `generateTransportationOptionsRequestSchema` | `src/models/generate-transportation-options-request.ts` |
| `GenerateTransportationOptionsResponse` | `generateTransportationOptionsResponseSchema` | `src/models/generate-transportation-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getBillOfLading

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillOfLading(request: WfsInbound.GetBillOfLadingRequest, options?: RequestOptions): ApiPromise<GetBillOfLadingResponse, WfsInbound.GetBillOfLadingError>`
- **Wire**: `GET /v4/fulfillment/inbound/shipments/{shipment-id}/bill-of-lading`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBillOfLadingResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetBillOfLadingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetBillOfLadingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBillOfLadingResponse` | `getBillOfLadingResponseSchema` | `src/models/get-bill-of-lading-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getDeliveryChallanDocument

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getDeliveryChallanDocument(request: WfsInbound.GetDeliveryChallanDocumentRequest, options?: RequestOptions): ApiPromise<GetDeliveryChallanDocumentResponse, WfsInbound.GetDeliveryChallanDocumentError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-challan-document`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDeliveryChallanDocumentResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetDeliveryChallanDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetDeliveryChallanDocumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDeliveryChallanDocumentResponse` | `getDeliveryChallanDocumentResponseSchema` | `src/models/get-delivery-challan-document-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getInboundOperationStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInboundOperationStatus(request: WfsInbound.GetInboundOperationStatusRequest, options?: RequestOptions): ApiPromise<CommonInboundOperationStatus, WfsInbound.GetInboundOperationStatusError>`
- **Wire**: `GET /v4/fulfillment/inbound/operations/{operation-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CommonInboundOperationStatus`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetInboundOperationStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetInboundOperationStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `operationId` | `path` | `operation-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommonInboundOperationStatus` | `commonInboundOperationStatusSchema` | `src/models/common-inbound-operation-status.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getInboundPlan

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInboundPlan(request: WfsInbound.GetInboundPlanRequest, options?: RequestOptions): ApiPromise<InboundPlan, WfsInbound.GetInboundPlanError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `InboundPlan`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetInboundPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetInboundPlanRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InboundPlan` | `inboundPlanSchema` | `src/models/inbound-plan.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getItemEligibilityPreview

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getItemEligibilityPreview(request: WfsInbound.GetItemEligibilityPreviewRequest, options?: RequestOptions): ApiPromise<GetItemEligibilityPreviewResponse, WfsInbound.GetItemEligibilityPreviewError>`
- **Wire**: `GET /v4/fulfillment/inbound/eligibility/item-preview`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetItemEligibilityPreviewResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetItemEligibilityPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetItemEligibilityPreviewRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `itemId` | `query` | `string` | yes |
| `program` | `query` | `ProgramGetItemEligibilityPreview` | yes |
| `marketplaceIds` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProgramGetItemEligibilityPreview` | `programGetItemEligibilityPreviewSchema` | `src/models/program-get-item-eligibility-preview.ts` |
| `GetItemEligibilityPreviewResponse` | `getItemEligibilityPreviewResponseSchema` | `src/models/get-item-eligibility-preview-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getLabels

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getLabels(request: WfsInbound.GetLabelsRequest, options?: RequestOptions): ApiPromise<GetLabelsResponse, WfsInbound.GetLabelsError>`
- **Wire**: `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetLabelsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetLabelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetLabelsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageType` | `query` | — | `PageType` | yes |
| `labelType` | `query` | — | `LabelType` | yes |
| `pageSize` | `query` | — | `number` | no |
| `pageStartIndex` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PageType` | `pageTypeSchema` | `src/models/page-type.ts` |
| `LabelType` | `labelTypeSchema` | `src/models/label-type.ts` |
| `GetLabelsResponse` | `getLabelsResponseSchema` | `src/models/get-labels-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getPrepInstructions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPrepInstructions(request: WfsInbound.GetPrepInstructionsRequest, options?: RequestOptions): ApiPromise<GetPrepInstructionsResponse, WfsInbound.GetPrepInstructionsError>`
- **Wire**: `GET /v4/fulfillment/inbound/items/prep-instructions`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPrepInstructionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetPrepInstructionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetPrepInstructionsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `shipToCountryCode` | `query` | `string` | yes |
| `sellerSkuList` | `query` | `string[]` | no |
| `asinList` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPrepInstructionsResponse` | `getPrepInstructionsResponseSchema` | `src/models/get-prep-instructions-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getSelfShipAppointmentSlots

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSelfShipAppointmentSlots(request: WfsInbound.GetSelfShipAppointmentSlotsRequest, options?: RequestOptions): ApiPromise<GetSelfShipAppointmentSlotsResponse, WfsInbound.GetSelfShipAppointmentSlotsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSelfShipAppointmentSlotsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetSelfShipAppointmentSlotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetSelfShipAppointmentSlotsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSelfShipAppointmentSlotsResponse` | `getSelfShipAppointmentSlotsResponseSchema` | `src/models/get-self-ship-appointment-slots-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getShipment

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipment(request: WfsInbound.GetShipmentRequest, options?: RequestOptions): ApiPromise<CommonShipment, WfsInbound.GetShipmentError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CommonShipment`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetShipmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetShipmentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommonShipment` | `commonShipmentSchema` | `src/models/common-shipment.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getShipmentContentUpdatePreview

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipmentContentUpdatePreview(request: WfsInbound.GetShipmentContentUpdatePreviewRequest, options?: RequestOptions): ApiPromise<CommonContentUpdatePreview, WfsInbound.GetShipmentContentUpdatePreviewError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CommonContentUpdatePreview`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetShipmentContentUpdatePreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetShipmentContentUpdatePreviewRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `contentUpdatePreviewId` | `path` | `content-update-preview-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommonContentUpdatePreview` | `commonContentUpdatePreviewSchema` | `src/models/common-content-update-preview.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getShipmentItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipmentItems(request?: WfsInbound.GetShipmentItemsRequest, options?: RequestOptions): ApiPromise<GetShipmentItemsResponse, WfsInbound.GetShipmentItemsError>`
- **Wire**: `GET /v4/fulfillment/inbound/shipment-items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetShipmentItemsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetShipmentItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetShipmentItemsRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `dateRangeFilter` | `query` | `DateRangeFilter` | no | — |
| `dateRangeValue` | `query` | `string` | no | — |
| `pageSize` | `query` | `number` | no | `10` |
| `paginationToken` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DateRangeFilter` | `dateRangeFilterSchema` | `src/models/date-range-filter.ts` |
| `GetShipmentItemsResponse` | `getShipmentItemsResponseSchema` | `src/models/get-shipment-items-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getShipmentItemsByShipmentId

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipmentItemsByShipmentId(request: WfsInbound.GetShipmentItemsByShipmentIdRequest, options?: RequestOptions): ApiPromise<GetShipmentItemsByShipmentIdResponse, WfsInbound.GetShipmentItemsByShipmentIdError>`
- **Wire**: `GET /v4/fulfillment/inbound/shipments/{shipment-id}/items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetShipmentItemsByShipmentIdResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetShipmentItemsByShipmentIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetShipmentItemsByShipmentIdRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `shipmentId` | `path` | `shipment-id` | `string` | yes | — |
| `pageSize` | `query` | — | `number` | no | `10` |
| `paginationToken` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetShipmentItemsByShipmentIdResponse` | `getShipmentItemsByShipmentIdResponseSchema` | `src/models/get-shipment-items-by-shipment-id-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### getShipments

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShipments(request: WfsInbound.GetShipmentsRequest, options?: RequestOptions): ApiPromise<GetShipmentsResponse, WfsInbound.GetShipmentsError>`
- **Wire**: `GET /v4/fulfillment/inbound/shipments`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetShipmentsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.GetShipmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.GetShipmentsRequest` (6):

| Field | Channel | Type | Req | Style |
| --- | --- | --- | --- | --- |
| `queryType` | `query` | `ShipmentsQueryType` | yes | — |
| `shipmentIdList` | `query` | `string[]` | no | `csv` |
| `shipmentStatusList` | `query` | `ShipmentStatus[]` | no | `csv` |
| `lastUpdatedAfter` | `query` | `string` | no | — |
| `lastUpdatedBefore` | `query` | `string` | no | — |
| `paginationToken` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShipmentsQueryType` | `shipmentsQueryTypeSchema` | `src/models/shipments-query-type.ts` |
| `ShipmentStatus` | `shipmentStatusSchema` | `src/models/shipment-status.ts` |
| `GetShipmentsResponse` | `getShipmentsResponseSchema` | `src/models/get-shipments-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listDeliveryWindowOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDeliveryWindowOptions(request: WfsInbound.ListDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise<ListDeliveryWindowOptionsResponse, WfsInbound.ListDeliveryWindowOptionsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDeliveryWindowOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListDeliveryWindowOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListDeliveryWindowOptionsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDeliveryWindowOptionsResponse` | `listDeliveryWindowOptionsResponseSchema` | `src/models/list-delivery-window-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listInboundPlanBoxes

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInboundPlanBoxes(request: WfsInbound.ListInboundPlanBoxesRequest, options?: RequestOptions): ApiPromise<ListInboundPlanBoxesResponse, WfsInbound.ListInboundPlanBoxesError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/boxes`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInboundPlanBoxesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListInboundPlanBoxesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListInboundPlanBoxesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInboundPlanBoxesResponse` | `listInboundPlanBoxesResponseSchema` | `src/models/list-inbound-plan-boxes-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listInboundPlanItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInboundPlanItems(request: WfsInbound.ListInboundPlanItemsRequest, options?: RequestOptions): ApiPromise<ListInboundPlanItemsResponse, WfsInbound.ListInboundPlanItemsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInboundPlanItemsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListInboundPlanItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListInboundPlanItemsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInboundPlanItemsResponse` | `listInboundPlanItemsResponseSchema` | `src/models/list-inbound-plan-items-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listInboundPlanPallets

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInboundPlanPallets(request: WfsInbound.ListInboundPlanPalletsRequest, options?: RequestOptions): ApiPromise<ListInboundPlanPalletsResponse, WfsInbound.ListInboundPlanPalletsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/pallets`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInboundPlanPalletsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListInboundPlanPalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListInboundPlanPalletsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInboundPlanPalletsResponse` | `listInboundPlanPalletsResponseSchema` | `src/models/list-inbound-plan-pallets-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listInboundPlans

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInboundPlans(request?: WfsInbound.ListInboundPlansRequest, options?: RequestOptions): ApiPromise<ListInboundPlansResponse, WfsInbound.ListInboundPlansError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListInboundPlansResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListInboundPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListInboundPlansRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no | `10` |
| `paginationToken` | `query` | `string` | no | — |
| `status` | `query` | `string` | no | — |
| `sortBy` | `query` | `string` | no | — |
| `sortOrder` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListInboundPlansResponse` | `listInboundPlansResponseSchema` | `src/models/list-inbound-plans-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listItemComplianceDetails

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listItemComplianceDetails(request: WfsInbound.ListItemComplianceDetailsRequest, options?: RequestOptions): ApiPromise<ListItemComplianceDetailsResponse, WfsInbound.ListItemComplianceDetailsError>`
- **Wire**: `GET /v4/fulfillment/inbound/items/compliance`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListItemComplianceDetailsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListItemComplianceDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListItemComplianceDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `mskus` | `query` | `string[]` | yes |
| `marketplaceId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListItemComplianceDetailsResponse` | `listItemComplianceDetailsResponseSchema` | `src/models/list-item-compliance-details-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listPackingGroupBoxes

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackingGroupBoxes(request: WfsInbound.ListPackingGroupBoxesRequest, options?: RequestOptions): ApiPromise<ListPackingGroupBoxesResponse, WfsInbound.ListPackingGroupBoxesError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/boxes`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackingGroupBoxesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListPackingGroupBoxesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListPackingGroupBoxesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `packingGroupId` | `path` | `packing-group-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPackingGroupBoxesResponse` | `listPackingGroupBoxesResponseSchema` | `src/models/list-packing-group-boxes-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listPackingGroupItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackingGroupItems(request: WfsInbound.ListPackingGroupItemsRequest, options?: RequestOptions): ApiPromise<ListPackingGroupItemsResponse, WfsInbound.ListPackingGroupItemsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackingGroupItemsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListPackingGroupItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListPackingGroupItemsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `packingGroupId` | `path` | `packing-group-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPackingGroupItemsResponse` | `listPackingGroupItemsResponseSchema` | `src/models/list-packing-group-items-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listPackingOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPackingOptions(request: WfsInbound.ListPackingOptionsRequest, options?: RequestOptions): ApiPromise<ListPackingOptionsResponse, WfsInbound.ListPackingOptionsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPackingOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListPackingOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListPackingOptionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPackingOptionsResponse` | `listPackingOptionsResponseSchema` | `src/models/list-packing-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listPlacementOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPlacementOptions(request: WfsInbound.ListPlacementOptionsRequest, options?: RequestOptions): ApiPromise<ListPlacementOptionsResponse, WfsInbound.ListPlacementOptionsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPlacementOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListPlacementOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListPlacementOptionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPlacementOptionsResponse` | `listPlacementOptionsResponseSchema` | `src/models/list-placement-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listPrepDetails

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPrepDetails(request: WfsInbound.ListPrepDetailsRequest, options?: RequestOptions): ApiPromise<ListPrepDetailsResponse, WfsInbound.ListPrepDetailsError>`
- **Wire**: `GET /v4/fulfillment/inbound/items/prep-details`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrepDetailsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListPrepDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListPrepDetailsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `marketplaceId` | `query` | `string` | yes |
| `mskus` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPrepDetailsResponse` | `listPrepDetailsResponseSchema` | `src/models/list-prep-details-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listShipmentBoxes

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listShipmentBoxes(request: WfsInbound.ListShipmentBoxesRequest, options?: RequestOptions): ApiPromise<ListShipmentBoxesResponse, WfsInbound.ListShipmentBoxesError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListShipmentBoxesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListShipmentBoxesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListShipmentBoxesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListShipmentBoxesResponse` | `listShipmentBoxesResponseSchema` | `src/models/list-shipment-boxes-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listShipmentContentUpdatePreviews

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listShipmentContentUpdatePreviews(request: WfsInbound.ListShipmentContentUpdatePreviewsRequest, options?: RequestOptions): ApiPromise<ListShipmentContentUpdatePreviewsResponse, WfsInbound.ListShipmentContentUpdatePreviewsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListShipmentContentUpdatePreviewsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListShipmentContentUpdatePreviewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListShipmentContentUpdatePreviewsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListShipmentContentUpdatePreviewsResponse` | `listShipmentContentUpdatePreviewsResponseSchema` | `src/models/list-shipment-content-update-previews-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listShipmentItems

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listShipmentItems(request: WfsInbound.ListShipmentItemsRequest, options?: RequestOptions): ApiPromise<ListShipmentItemsResponse, WfsInbound.ListShipmentItemsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListShipmentItemsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListShipmentItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListShipmentItemsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListShipmentItemsResponse` | `listShipmentItemsResponseSchema` | `src/models/list-shipment-items-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listShipmentPallets

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listShipmentPallets(request: WfsInbound.ListShipmentPalletsRequest, options?: RequestOptions): ApiPromise<ListShipmentPalletsResponse, WfsInbound.ListShipmentPalletsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/pallets`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListShipmentPalletsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListShipmentPalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListShipmentPalletsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListShipmentPalletsResponse` | `listShipmentPalletsResponseSchema` | `src/models/list-shipment-pallets-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### listTransportationOptions

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTransportationOptions(request: WfsInbound.ListTransportationOptionsRequest, options?: RequestOptions): ApiPromise<ListTransportationOptionsResponse, WfsInbound.ListTransportationOptionsError>`
- **Wire**: `GET /v4/fulfillment/inbound/plans/{plan-id}/transportation-options`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTransportationOptionsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ListTransportationOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ListTransportationOptionsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `pageSize` | `query` | — | `number` | no |
| `paginationToken` | `query` | — | `string` | no |
| `placementOptionId` | `query` | — | `string` | no |
| `shipmentId` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTransportationOptionsResponse` | `listTransportationOptionsResponseSchema` | `src/models/list-transportation-options-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### scheduleSelfShipAppointment

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `scheduleSelfShipAppointment(request: WfsInbound.ScheduleSelfShipAppointmentRequestParams, options?: RequestOptions): ApiPromise<ScheduleSelfShipAppointmentResponse, WfsInbound.ScheduleSelfShipAppointmentError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots/{slot-id}/schedule`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScheduleSelfShipAppointmentResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.ScheduleSelfShipAppointmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.ScheduleSelfShipAppointmentRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `slotId` | `path` | `slot-id` | `string` | yes |
| `body` | `body` | — | `ScheduleSelfShipAppointmentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScheduleSelfShipAppointmentRequest` | `scheduleSelfShipAppointmentRequestSchema` | `src/models/schedule-self-ship-appointment-request.ts` |
| `ScheduleSelfShipAppointmentResponse` | `scheduleSelfShipAppointmentResponseSchema` | `src/models/schedule-self-ship-appointment-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### setPackingInformation

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setPackingInformation(request: WfsInbound.SetPackingInformationRequestParams, options?: RequestOptions): ApiPromise<SetPackingInformationResponse, WfsInbound.SetPackingInformationError>`
- **Wire**: `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-information`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetPackingInformationResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.SetPackingInformationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.SetPackingInformationRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `body` | `body` | — | `SetPackingInformationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SetPackingInformationRequest` | `setPackingInformationRequestSchema` | `src/models/set-packing-information-request.ts` |
| `SetPackingInformationResponse` | `setPackingInformationResponseSchema` | `src/models/set-packing-information-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### setPrepDetails

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setPrepDetails(request: WfsInbound.SetPrepDetailsRequestParams, options?: RequestOptions): ApiPromise<SetPrepDetailsResponse, WfsInbound.SetPrepDetailsError>`
- **Wire**: `POST /v4/fulfillment/inbound/items/prep-details`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetPrepDetailsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.SetPrepDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.SetPrepDetailsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SetPrepDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SetPrepDetailsRequest` | `setPrepDetailsRequestSchema` | `src/models/set-prep-details-request.ts` |
| `SetPrepDetailsResponse` | `setPrepDetailsResponseSchema` | `src/models/set-prep-details-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### updateInboundPlanName

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateInboundPlanName(request: WfsInbound.UpdateInboundPlanNameRequestParams, options?: RequestOptions): ApiPromise<undefined, WfsInbound.UpdateInboundPlanNameError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/name`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.UpdateInboundPlanNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.UpdateInboundPlanNameRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `body` | `body` | — | `UpdateInboundPlanNameRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateInboundPlanNameRequest` | `updateInboundPlanNameRequestSchema` | `src/models/update-inbound-plan-name-request.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### updateItemComplianceDetails

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateItemComplianceDetails(request: WfsInbound.UpdateItemComplianceDetailsRequestParams, options?: RequestOptions): ApiPromise<UpdateItemComplianceDetailsResponse, WfsInbound.UpdateItemComplianceDetailsError>`
- **Wire**: `PUT /v4/fulfillment/inbound/items/compliance`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateItemComplianceDetailsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.UpdateItemComplianceDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.UpdateItemComplianceDetailsRequestParams` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `marketplaceId` | `query` | `string` | yes |
| `body` | `body` | `UpdateItemComplianceDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateItemComplianceDetailsRequest` | `updateItemComplianceDetailsRequestSchema` | `src/models/update-item-compliance-details-request.ts` |
| `UpdateItemComplianceDetailsResponse` | `updateItemComplianceDetailsResponseSchema` | `src/models/update-item-compliance-details-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### updateShipmentName

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateShipmentName(request: WfsInbound.UpdateShipmentNameRequestParams, options?: RequestOptions): ApiPromise<undefined, WfsInbound.UpdateShipmentNameError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/name`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.UpdateShipmentNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.UpdateShipmentNameRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `UpdateShipmentNameRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateShipmentNameRequest` | `updateShipmentNameRequestSchema` | `src/models/update-shipment-name-request.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### updateShipmentSourceAddress

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateShipmentSourceAddress(request: WfsInbound.UpdateShipmentSourceAddressRequestParams, options?: RequestOptions): ApiPromise<UpdateShipmentSourceAddressResponse, WfsInbound.UpdateShipmentSourceAddressError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/source-address`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateShipmentSourceAddressResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.UpdateShipmentSourceAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.UpdateShipmentSourceAddressRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `UpdateShipmentSourceAddressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateShipmentSourceAddressRequest` | `updateShipmentSourceAddressRequestSchema` | `src/models/update-shipment-source-address-request.ts` |
| `UpdateShipmentSourceAddressResponse` | `updateShipmentSourceAddressResponseSchema` | `src/models/update-shipment-source-address-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

### updateShipmentTrackingDetails

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateShipmentTrackingDetails(request: WfsInbound.UpdateShipmentTrackingDetailsRequestParams, options?: RequestOptions): ApiPromise<UpdateShipmentTrackingDetailsResponse, WfsInbound.UpdateShipmentTrackingDetailsError>`
- **Wire**: `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateShipmentTrackingDetailsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `WfsInbound.UpdateShipmentTrackingDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"commonErrorListFulfillmentInboundPlans"` [400] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans2"` [403] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans3"` [404] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans4"` [429] `CommonErrorListFulfillmentInboundPlans` · `"commonErrorListFulfillmentInboundPlans5"` [500] `CommonErrorListFulfillmentInboundPlans` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WfsInbound.UpdateShipmentTrackingDetailsRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `planId` | `path` | `plan-id` | `string` | yes |
| `shipmentId` | `path` | `shipment-id` | `string` | yes |
| `body` | `body` | — | `UpdateShipmentTrackingDetailsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateShipmentTrackingDetailsRequest` | `updateShipmentTrackingDetailsRequestSchema` | `src/models/update-shipment-tracking-details-request.ts` |
| `UpdateShipmentTrackingDetailsResponse` | `updateShipmentTrackingDetailsResponseSchema` | `src/models/update-shipment-tracking-details-response.ts` |
| `CommonErrorListFulfillmentInboundPlans` | `commonErrorListFulfillmentInboundPlansSchema` | `src/models/common-error-list-fulfillment-inbound-plans.ts` |

