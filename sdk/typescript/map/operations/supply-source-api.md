<!-- Generated file — do not edit; regenerated with the SDK. -->

# SupplySourceApi — operations

Accessor: `client.supplySourceApi` · Source: `src/resources/supply-source-api.ts` · 5 operations · Request and error types: namespace `SupplySourceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSupplySource

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSupplySource(request: SupplySourceApi.CreateSupplySourceRequestParams, options?: RequestOptions): ApiPromise<CreateSupplySourceResponse, SupplySourceApi.CreateSupplySourceError>`
- **Wire**: `POST /v4/fulfillment/shipping-configuration/supply-sources`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSupplySourceResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `SupplySourceApi.CreateSupplySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplySourceApi.CreateSupplySourceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateSupplySourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSupplySourceRequest` | `createSupplySourceRequestSchema` | `src/models/create-supply-source-request.ts` |
| `CreateSupplySourceResponse` | `createSupplySourceResponseSchema` | `src/models/create-supply-source-response.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### getSupplySource

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSupplySource(request: SupplySourceApi.GetSupplySourceRequest, options?: RequestOptions): ApiPromise<SupplySource, SupplySourceApi.GetSupplySourceError>`
- **Wire**: `GET /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SupplySource`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `SupplySourceApi.GetSupplySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplySourceApi.GetSupplySourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `supplySourceId` | `path` | `supply-source-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SupplySource` | `supplySourceSchema` | `src/models/supply-source.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### listSupplySources

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSupplySources(options?: RequestOptions): ApiPromise<SupplySource[], SupplySourceApi.ListSupplySourcesError>`
- **Wire**: `GET /v4/fulfillment/shipping-configuration/supply-sources`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SupplySource[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `SupplySourceApi.ListSupplySourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SupplySource` | `supplySourceSchema` | `src/models/supply-source.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### updateSupplySource

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSupplySource(request: SupplySourceApi.UpdateSupplySourceRequestParams, options?: RequestOptions): ApiPromise<undefined, SupplySourceApi.UpdateSupplySourceError>`
- **Wire**: `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `SupplySourceApi.UpdateSupplySourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplySourceApi.UpdateSupplySourceRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `supplySourceId` | `path` | `supply-source-id` | `string` | yes |
| `body` | `body` | — | `UpdateSupplySourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSupplySourceRequest` | `updateSupplySourceRequestSchema` | `src/models/update-supply-source-request.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### updateSupplySourceStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSupplySourceStatus(request: SupplySourceApi.UpdateSupplySourceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, SupplySourceApi.UpdateSupplySourceStatusError>`
- **Wire**: `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}/status`
- **Auth**: `sellerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `SupplySourceApi.UpdateSupplySourceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplySourceApi.UpdateSupplySourceStatusRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `supplySourceId` | `path` | `supply-source-id` | `string` | yes |
| `body` | `body` | — | `UpdateSupplySourceStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSupplySourceStatusRequest` | `updateSupplySourceStatusRequestSchema` | `src/models/update-supply-source-status-request.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

