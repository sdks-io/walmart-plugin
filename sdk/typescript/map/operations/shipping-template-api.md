<!-- Generated file — do not edit; regenerated with the SDK. -->

# ShippingTemplateApi — operations

Accessor: `client.shippingTemplateApi` · Source: `src/resources/shipping-template-api.ts` · 5 operations · Request and error types: namespace `ShippingTemplateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createShippingTemplate

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createShippingTemplate(request: ShippingTemplateApi.CreateShippingTemplateRequestParams, options?: RequestOptions): ApiPromise<ShippingTemplate, ShippingTemplateApi.CreateShippingTemplateError>`
- **Wire**: `POST /v4/fulfillment/shipping-configuration/shipping-templates`
- **Auth**: `sellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ShippingTemplate`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ShippingTemplateApi.CreateShippingTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ShippingTemplateApi.CreateShippingTemplateRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateShippingTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateShippingTemplateRequest` | `createShippingTemplateRequestSchema` | `src/models/create-shipping-template-request.ts` |
| `ShippingTemplate` | `shippingTemplateSchema` | `src/models/shipping-template.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### deleteShippingTemplate

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteShippingTemplate(request: ShippingTemplateApi.DeleteShippingTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ShippingTemplateApi.DeleteShippingTemplateError>`
- **Wire**: `DELETE /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `sellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ShippingTemplateApi.DeleteShippingTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ShippingTemplateApi.DeleteShippingTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shippingTemplateId` | `path` | `shipping-template-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### getShippingTemplateById

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getShippingTemplateById(request: ShippingTemplateApi.GetShippingTemplateByIdRequest, options?: RequestOptions): ApiPromise<ShippingTemplate, ShippingTemplateApi.GetShippingTemplateByIdError>`
- **Wire**: `GET /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `sellerAuth` (scopes: `seller-api:fulfillment:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ShippingTemplate`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ShippingTemplateApi.GetShippingTemplateByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ShippingTemplateApi.GetShippingTemplateByIdRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shippingTemplateId` | `path` | `shipping-template-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShippingTemplate` | `shippingTemplateSchema` | `src/models/shipping-template.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### listShippingTemplates

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listShippingTemplates(request?: ShippingTemplateApi.ListShippingTemplatesRequest, options?: RequestOptions): ApiPromise<ListShippingTemplatesResponse, ShippingTemplateApi.ListShippingTemplatesError>`
- **Wire**: `GET /v4/fulfillment/shipping-configuration/shipping-templates`
- **Auth**: `sellerAuth` (scopes: `seller-api:fulfillment:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListShippingTemplatesResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ShippingTemplateApi.ListShippingTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ShippingTemplateApi.ListShippingTemplatesRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no | `100` |
| `nextToken` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListShippingTemplatesResponse` | `listShippingTemplatesResponseSchema` | `src/models/list-shipping-templates-response.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

### updateShippingTemplate

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateShippingTemplate(request: ShippingTemplateApi.UpdateShippingTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ShippingTemplateApi.UpdateShippingTemplateError>`
- **Wire**: `PUT /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `sellerAuth` (scopes: `seller-api:fulfillment:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `ShippingTemplateApi.UpdateShippingTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorListShippingManagement"` [400] `ErrorListShippingManagement` · `"errorListShippingManagement2"` [401] `ErrorListShippingManagement` · `"errorListShippingManagement3"` [403] `ErrorListShippingManagement` · `"errorListShippingManagement4"` [404] `ErrorListShippingManagement` · `"errorListShippingManagement5"` [429] `ErrorListShippingManagement` · `"errorListShippingManagement6"` [500] `ErrorListShippingManagement` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ShippingTemplateApi.UpdateShippingTemplateRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `shippingTemplateId` | `path` | `shipping-template-id` | `string` | yes |
| `body` | `body` | — | `CreateShippingTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateShippingTemplateRequest` | `createShippingTemplateRequestSchema` | `src/models/create-shipping-template-request.ts` |
| `ErrorListShippingManagement` | `errorListShippingManagementSchema` | `src/models/error-list-shipping-management.ts` |

