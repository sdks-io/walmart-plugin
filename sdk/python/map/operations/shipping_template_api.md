<!-- Generated file — do not edit; regenerated with the SDK. -->

# ShippingTemplateApi — operations

Accessor: `client.shipping_template_api` · Source: `walmart_apis/apis/shipping_template_api.py` · 5 operations

Each `###` block is one operation and assumes `sdk-map.md` is loaded: blocks omit what its invariants table covers and are otherwise self-contained, so chunk at block level. Signatures are the sync parsed spelling; the async and raw spellings take the same parameter names, the async ones typing `request_options` as `AsyncRequestOptionsOrDict` (see sdk-map.md). **Type sources** names the module declaring each type an operation mentions, so resolving a body, return or error payload is a lookup rather than a search; the runtime types `RawError` and `ApiResult` are excluded.

### client.shipping_template_api.create_shipping_template

- **Route**: `POST /v4/fulfillment/shipping-configuration/shipping-templates`
- **Auth**: `seller_auth` (scopes: `seller-api:fulfillment:write`)
- **Server**: `default_catalog_items`
- **Signature**: `def create_shipping_template(body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict, *, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `body`
- **Params**: `body` — JSON body
- **Returns (parsed)**: `ShippingTemplate`
- **Returns (raw)**: `ApiResult[ShippingTemplate, CreateShippingTemplateErrorBody]`
- **Error**: `CreateShippingTemplateErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorListShippingManagement` [400, 401, 403, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `CreateShippingTemplateRequest` | `walmart_apis/models/create_shipping_template_request.py` |
| `CreateShippingTemplateRequestDict` | `walmart_apis/models/create_shipping_template_request.py` |
| `ShippingTemplate` | `walmart_apis/models/shipping_template.py` |
| `CreateShippingTemplateErrorBody` | `walmart_apis/errors/create_shipping_template_error.py` |
| `ErrorListShippingManagement` | `walmart_apis/models/error_list_shipping_management.py` |

### client.shipping_template_api.delete_shipping_template

- **Route**: `DELETE /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `seller_auth` (scopes: `seller-api:fulfillment:write`)
- **Server**: `default_catalog_items`
- **Signature**: `def delete_shipping_template(shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `shipping_template_id`
- **Params**: `shipping_template_id` — path `shipping-template-id`
- **Returns (parsed)**: `None`
- **Returns (raw)**: `ApiResult[None, DeleteShippingTemplateErrorBody]`
- **Error**: `DeleteShippingTemplateErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorListShippingManagement` [400, 401, 403, 404, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `DeleteShippingTemplateErrorBody` | `walmart_apis/errors/delete_shipping_template_error.py` |
| `ErrorListShippingManagement` | `walmart_apis/models/error_list_shipping_management.py` |

### client.shipping_template_api.get_shipping_template_by_id

- **Route**: `GET /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `seller_auth` (scopes: `seller-api:fulfillment:read`)
- **Server**: `default_catalog_items`
- **Signature**: `def get_shipping_template_by_id(shipping_template_id: str, *, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `shipping_template_id`
- **Params**: `shipping_template_id` — path `shipping-template-id`
- **Returns (parsed)**: `ShippingTemplate`
- **Returns (raw)**: `ApiResult[ShippingTemplate, GetShippingTemplateByIdErrorBody]`
- **Error**: `GetShippingTemplateByIdErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorListShippingManagement` [400, 401, 403, 404, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `ShippingTemplate` | `walmart_apis/models/shipping_template.py` |
| `GetShippingTemplateByIdErrorBody` | `walmart_apis/errors/get_shipping_template_by_id_error.py` |
| `ErrorListShippingManagement` | `walmart_apis/models/error_list_shipping_management.py` |

### client.shipping_template_api.list_shipping_templates

- **Route**: `GET /v4/fulfillment/shipping-configuration/shipping-templates`
- **Auth**: `seller_auth` (scopes: `seller-api:fulfillment:read`)
- **Server**: `default_catalog_items`
- **Signature**: `def list_shipping_templates(*, page_size: int | None = 100, next_token: str | None = None, request_options: RequestOptionsOrDict | None = None)`
- **Params**: `page_size` — query `pageSize` · `next_token` — query `nextToken`
- **Returns (parsed)**: `ListShippingTemplatesResponse`
- **Returns (raw)**: `ApiResult[ListShippingTemplatesResponse, ListShippingTemplatesErrorBody]`
- **Error**: `ListShippingTemplatesErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorListShippingManagement` [400, 401, 403, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `ListShippingTemplatesResponse` | `walmart_apis/models/list_shipping_templates_response.py` |
| `ListShippingTemplatesErrorBody` | `walmart_apis/errors/list_shipping_templates_error.py` |
| `ErrorListShippingManagement` | `walmart_apis/models/error_list_shipping_management.py` |

### client.shipping_template_api.update_shipping_template

- **Route**: `PUT /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`
- **Auth**: `seller_auth` (scopes: `seller-api:fulfillment:write`)
- **Server**: `default_catalog_items`
- **Signature**: `def update_shipping_template(shipping_template_id: str, body: CreateShippingTemplateRequest | CreateShippingTemplateRequestDict, *, request_options: RequestOptionsOrDict | None = None)`
  - required, positional: `shipping_template_id`, `body`
- **Params**: `shipping_template_id` — path `shipping-template-id` · `body` — JSON body
- **Returns (parsed)**: `None`
- **Returns (raw)**: `ApiResult[None, UpdateShippingTemplateErrorBody]`
- **Error**: `UpdateShippingTemplateErrorBody` — **Case A (typed)**
- **Error arms**: `ErrorListShippingManagement` [400, 401, 403, 404, 429, 500] · `RawError` [anything unmapped]

| Type | Source |
| --- | --- |
| `CreateShippingTemplateRequest` | `walmart_apis/models/create_shipping_template_request.py` |
| `CreateShippingTemplateRequestDict` | `walmart_apis/models/create_shipping_template_request.py` |
| `UpdateShippingTemplateErrorBody` | `walmart_apis/errors/update_shipping_template_error.py` |
| `ErrorListShippingManagement` | `walmart_apis/models/error_list_shipping_management.py` |

