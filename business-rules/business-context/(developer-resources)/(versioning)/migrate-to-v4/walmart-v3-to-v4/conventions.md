---
title: "Walmart V3 → V4: Cross-cutting changes"
---

# Cross-cutting changes (read first)

These changes apply to **every** call. Do them once, in the HTTP/client layer. Then migrate the domains one at a time using the domain chapters.

Source of truth: the V4 OpenAPI specs (`spec-export/*.yaml`). The V4 SDK is generated from those specs, so V4 operation IDs below match its methods.

---

## 1. Hosts and paths

| | V3 | V4 |
|---|---|---|
| Hosts | `https://marketplace.walmartapis.com` (sandbox `https://sandbox.walmartapis.com`) | Chosen by the SDK: the client's server groups (`default` production, `secondary` sandbox, `authServer` for OAuth consent, `defaultCatalogItems` / `secondaryCatalogItems` for catalog items under `/seller/v1`, and `accessTokenServer` for the token endpoint) |
| Path style | `/v3/<resource>`, camelCase path params (`{purchaseOrderId}`) | `/v4/<service>/<resource>` (a few services: `/listings/v4/…`, `/definitions/v4/…`, `/products/fees/v4/…`, `/uploads/v4/…`), kebab-case path params (`{purchase-order-id}`) |
| Sandbox switch | `WM_SANDBOX` header or sandbox host | The SDK's sandbox server group (`serverOptions`) |

Rules:
- **Let the SDK build URLs.** Never hard-code a V4 base URL or path. Delete V3 base-URL constants only when nothing calls V3 any more.
- Several identifiers move from the **query string** into the **path** (inventory `sku`, fulfillment-order and shipment ids, report and document ids). The domain pages flag each one. Pass them as the SDK request field; the SDK encodes them (SKUs can contain `/`, spaces, `#`).

## 2. Authentication

| | V3 | V4 |
|---|---|---|
| Token endpoint | `POST /v3/token` | `POST /v4/auth/token` (`createToken`) |
| Client auth | HTTP Basic `clientId:clientSecret` | HTTP Basic **or** `client_id` + `client_secret` form fields |
| Grants | `client_credentials`, `authorization_code`, `refresh_token` | same three; **public clients using `authorization_code` must use PKCE (`code_verifier`, S256)** |
| Scopes | fixed by app registration; readable via `GET /v3/token/detail` | `scope` form field (space-separated); returned in the token response's `scope` |
| Market | `WM_MARKET` header per call (global) / implicit (US) | **`x-o-tenant` header on the token request.** One market per token. A comma-separated value is rejected. |
| Token response | `access_token`, `token_type`, `expires_in`, optional `refresh_token` (XML variant uses `accessToken`, …) | `access_token`, `token_type` (always `Bearer`), `expires_in`, optional `refresh_token`, optional `scope`. JSON only. Absent optional fields are omitted, never `null`. |
| Sending the token | `WM_SEC.ACCESS_TOKEN: <token>` | `Authorization: Bearer <token>` — **never** send `WM_SEC.ACCESS_TOKEN` to V4 |
| Token errors | Walmart error list | OAuth `error` codes: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`, `MARKETPLACE_AMBIGUOUS`, `server_error`, `temporarily_unavailable` |

Migration steps:
0. **Keep the V3 token flow for anything that stays on V3** ([no-v4-equivalent.md](no-v4-equivalent.md)). V3 and V4 run side by side; V3 calls stay on raw HTTP with the V3 token, because the V4 SDK has no V3 operations. Delete V3 auth code only when nothing calls V3 any more.
1. Replace the V3 token code with SDK client configuration (§12). **The SDK fetches, caches and refreshes OAuth tokens itself**: per scope set, refreshed 30 s before expiry, and re-authenticated once on a 401. Delete the codebase's own V4-side token cache and refresh logic rather than porting it. Keep one client per market (tenant).
2. Don't hard-code token lifetimes; the SDK uses `expires_in`.
3. `MARKETPLACE_AMBIGUOUS` means the client can act in several markets and no `x-o-tenant` was sent. Send one.
4. Remove all callers of `GET /v3/token/detail` (no V4 equivalent). If code branched on `is_valid`, `is_channel_match` or `scopes.*`, replace that with handling `401`/`403` from the actual call.
5. Don't log `access_token`, `refresh_token`, `client_secret` or any pre-signed URL. The V4 spec explicitly marks these sensitive.

### Scopes
The SDK requests the scopes each operation declares. Most V4 operations declare none, so configure a scope set on the client-credentials options (`scope`) that covers what the codebase calls. V4 uses two naming styles (`seller-api:<area>:<read|write>` and short `<area>:<read|write>`); use the `seller-api:` form:

| Area you migrate | Request |
|---|---|
| Orders | `seller-api:orders:read`, `seller-api:orders:write` |
| Listings / items | `seller-api:listings:read`, `seller-api:listings:write`, `seller-api:catalog:read` |
| Inventory | `seller-api:inventory:read`, `seller-api:inventory:write` |
| Feeds | `seller-api:feeds:read`, `seller-api:feeds:write` (+ `seller-api:uploads:write` if you use upload destinations) |
| Reports | `seller-api:reports:read` |
| Payments / settlement | `seller-api:finances:read`, `seller-api:disbursements:read` |
| Notifications | `seller-api:notifications:read`, `seller-api:notifications:write` |
| WFS inbound/outbound, shipping settings | `seller-api:fulfillment:read`, `seller-api:fulfillment:write` |
| Label purchase (`shipping.*`) | `shipping:read`, `shipping:write` (these operations declare the short form) |
| Seller account | `seller-api:sellers:read` |

If a call returns `403` with a scope-related error, add the scope rather than changing the call.

## 3. Request headers

Remove these V3 headers from V4 calls:

| V3 header | V4 |
|---|---|
| `WM_SEC.ACCESS_TOKEN` | replaced by `Authorization: Bearer` |
| `WM_SVC.NAME` | removed |
| `WM_QOS.CORRELATION_ID` | removed (V4 defines no request correlation header). Log the response header `x-walmart-request-id` where present. |
| `WM_CONSUMER.CHANNEL.TYPE` | removed |
| `WM_MARKET`, `WM_GLOBAL_VERSION` (global) | removed. Market comes from the token (`x-o-tenant`) and, where present, a `marketplaceIds` query param. See [global-marketplace.md](global-marketplace.md) |
| `WM_PARTNER_ID` / `WM_PARTNER.ID` / `WM.TENANT_ID` | removed |
| `WM_SANDBOX` | removed; use the sandbox host |
| `Accept: application/xml` | **XML is gone.** V4 is JSON only (plus `application/octet-stream` for downloads). Remove XML parsing paths. |

**Headers Walmart documents that the V4 specs don't define:** Walmart's V4 overview page lists `X-Wmt-Seller-Id` (seller account), `X-Request-Id` (tracing) and `Idempotency-Key` (safe retries of writes). The V4 specs (and therefore the SDK) don't define them, and Walmart marks `Idempotency-Key` and `x-o-tenant` "to be confirmed". Send them only if the SDK exposes them. If V3 code relied on `WM_QOS.CORRELATION_ID` for tracing or support tickets, record that tracing changes (no request id is sent) and log `x-walmart-request-id` from responses where present.

Keep `Content-Type: application/json` on JSON bodies. Token requests are `application/x-www-form-urlencoded`. `createFeed` takes `multipart/form-data` (the SDK exposes no JSON variant).

### `marketplaceIds`
These operations require or accept a `marketplaceIds` query parameter. Send the same market as the token's tenant (for the US: `WALMART_US`, the only value the spec documents):
`listings-items.*` (required), `catalog-items.*`, `fulfillment-inbound.getItemEligibilityPreview`, `uploads.*`, and `product-fees.*` (as `MarketplaceId`: in the request body, and as a query parameter on one operation).

## 4. Response envelopes

V3 used a different envelope per API (`list.elements.order[]`, `{ "order": {…} }`, `ItemResponse[]`, `payload`, bare objects). V4 uses:
- `payload` wrapper: orders, shipping-management, shipping (rates/shipments), some inbound responses.
- Top-level fields, no wrapper: feeds, reports, inventory, listings, catalog, payments, sellers.

The domain chapters give the exact V4 path for every field. Don't assume a wrapper.

## 5. Pagination

V3 mixes `limit`/`offset`, `nextCursor` (often a ready-made query string to append) and `hasMoreElements`/`soIndex`/`poIndex`. V4 uses a page-size parameter plus an opaque token, but the **names vary by operation**:

| V4 operation(s) | Page size | Request token param | Response token path |
|---|---|---|---|
| `orders.getOrders` | `pageSize` | `nextToken` | `payload.nextToken` |
| `listings-items.searchListingsItems`, `catalog-items.searchCatalogItems` | `pageSize` | `pageToken` | `pagination.nextToken` |
| `inventory.getInventorySummaries`, `inventory.getWfsInventoryItems` | `pageSize` | `nextToken` | `pagination.nextToken` |
| `feeds.getFeeds`, `reports.getReports` | `pageSize` | `nextToken` | `nextToken` |
| `shipping-management.listShippingTemplates` | `pageSize` | `nextToken` | `payload.nextToken` |
| `fulfillment-outbound.listAllFulfillmentOrders` | — | `nextToken` | `nextToken` |
| `outbound-payments.listSettlementPeriods`, `listSettlementDetails` | `pageSize` | `nextToken` | `nextToken` |
| all `fulfillment-inbound*` list operations | `pageSize` | `paginationToken` | `pagination.nextToken` |
| `fulfillment-inbound-shipments.getShipments` | — | `paginationToken` (with `queryType=NEXT_TOKEN`, resending the original filters) | `pagination.nextToken` |
| `fulfillment-inbound-shipments.getLabels` | `pageSize` (default 100, max 1000) | `pageStartIndex` (offset, not a token) | — |
| `shipping-management.listSupplySources` | none (returns everything) | — | — |

The SDK does **not** page these operations for you: loop yourself, passing the response token back in the request token field.

Rules:
- Treat tokens as opaque. Never build or edit them, and never carry V3 cursors or offsets over.
- Stop when the response token is absent or empty. V4 has no `totalCount` or `hasMoreElements`. If code shows "N of M", remove the M or compute it by paging.
- `getWfsInventoryItems` allows at most 300 items per page.

## 6. Errors

| | V3 | V4 |
|---|---|---|
| Shape | Varies: `{ "errors": [ { code, field, description, info, severity, category, causes[] } ] }`, XML `<ns2:errors>`, or bare strings | RFC 9457 problem details: `{ type, title, status, detail, instance, errors: [ { code, message, details?, pointer? } ] }` |
| Field pointer | `field` (free text) | `pointer` — RFC 6901 JSON Pointer into the request body, as a URI fragment (`#/orderLines/0/quantity`) |
| Partial success | Often `200` with per-item errors in the body | Batch operations return `200` with per-item results: `bulkUpdateInventory` → `succeeded[]` + `errors[]`; pricing batch operations → a per-entry HTTP status. Listings writes → `status: ACCEPTED\|INVALID` + `issues[]`. |
| Status codes | mostly `200`/`400`/`401`/`404`/`500` | adds `202` (async accepted: feeds, inbound plan operations), `204` (no body: supply-source update, template delete), `409`, `501`, `503` |

**With the SDK**, an error status becomes the SDK's API error (TypeScript: `WalmartApIsError` with `kind: "api"`; Python and C#: see their `sdk-map.md`, "Error-handling model"). Its payload carries the RFC 9457 body above, typed per operation. Missing credentials raise an auth error before anything is sent. Map the codebase's V3 error handling onto that model once, in the client layer.

Rules:
- Decide on `errors[].code`, never on `detail`/`title` text. The spec says `detail` is for humans.
- Ignore unknown members (RFC 9457 §3.2).
- Map old error-code checks one by one. **V3 error codes don't carry over.** Where code compared a V3 code string, replace it with a status-code check plus a `TODO(v4-migration)` comment naming the V3 code.

## 7. Rate limits and retries

- **The SDK retries for you**: by default 3 retries with exponential backoff and jitter on 408, 429, 500, 502, 503, 504 (C# also 425), for GET, HEAD, PUT and OPTIONS. It doesn't retry POST by default. **Remove the codebase's own V3 retry/backoff wrappers** around V4 calls instead of stacking them on the SDK's.
- **The SDK sends a fresh `Idempotency-Key` on every non-GET call.** Walmart lists idempotency support as "to be confirmed", so don't enable POST retries without the user's approval. Where V3 code retried a POST (label purchase, refund, shipment confirmation), keep that behaviour and record it as a behaviour change in the report.
- `429` responses may carry `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`, and `503` responses `Retry-After`. Use them for scheduling decisions (e.g. job pacing); per-request backoff is the SDK's job.

## 8. Data types: the silent breakers

These compile fine and fail at runtime. Check every field you touch.

| Concept | V3 | V4 | Action |
|---|---|---|---|
| Timestamps | epoch **milliseconds** (`integer int64`), e.g. `orderDate`, `estimatedShipDate`, `shipDateTime` | ISO-8601 `date-time` **strings** (`purchaseDate`, `shippedDate`) | Convert at the boundary; keep the internal type. Send UTC with `Z`. |
| Dates | `YYYY-MM-DD` strings, some epoch | `date` or `date-time` per field | Follow each field's `format`. |
| Money | `{ currencyAmount: number, currencyUnit }` or `{ amount: number, currency }` | `Money { amount: **string**, currencyCode }` (string to preserve precision; currency defaults to `USD`) | Serialize decimals as strings and parse with a decimal type. Never use float. |
| Quantity | `{ unitOfMeasurement: "EACH"\|"EA", amount: **string** }` (orders); `{ unit: "EACH", amount: number }` (inventory) | `{ amount: number, unit: EA\|EACH\|CASE\|CARTON }` (orders); plain `integer` (inventory) | Watch the string↔number switch. |
| Enum casing | mixed: `Refund`, `EACH`, `IN`, `LB` | some values renamed: `Refunded`, `inches`, `lb` | Use the domain tables. Don't title-case or upper-case values generically. |
| Nulls | sometimes `null` | optional fields omitted | Read optional fields with presence checks. |

**Names in the tables are wire names.** Through the SDK, path, query and body fields use the SDK's own spelling: `purchase-order-id` is `purchaseOrderId` (TS), `purchase_order_id` (Python), `PurchaseOrderId` (C#). Take field names from the SDK map. Date-time fields are typed by the SDK (e.g. TypeScript `Date`), so "epoch ms → ISO-8601" means "convert to the SDK's date type" (TS: `new Date(ms)`), not "build a string".

## 9. Asynchronous patterns

V4 makes several V3 synchronous calls asynchronous:

| Pattern | Where | How |
|---|---|---|
| `202` + `operationId` → poll `getInboundOperationStatus` until `SUCCESS`/`FAILED` | every WFS inbound write (generate, create, confirm, set, update, cancel) except `createMarketplaceItemLabels` and `scheduleSelfShipAppointment` | See [wfs-inbound.md](wfs-inbound.md) |
| `202` + `feedId` → poll `getFeed` until `processingStatus` is `DONE`/`ERROR` | all V4 feed submissions (price and promotion feeds stay on V3) | See [feeds.md](feeds.md) |
| create report → poll `getReport` → `getReportDocument` → pre-signed URL → download | reports, WFS inventory log | See [reports.md](reports.md) |

Write polling with backoff and a time budget. Where V3 returned the result inline, callers now get it later, so check whether the caller needs the result synchronously. If it does, stop and flag it.

## 10. Operations the guide never targets

These exist in the V4 specs, but **don't migrate code to them**:

| Operation(s) | Why |
|---|---|
| `outbound-payments.initiateFasterPayout`, `configureAutoPayout`, `checkDisputeEligibility`, `getFinalPayoutCaseStatus`, `updateFinalPayoutCaseStatus`, `listFinancialEventGroups`, `listFinancialEventsByGroupId`, `searchTransactions` | spec: "not supported", returns `501` |
| `outbound-payments.listFinancialEvents`, `listFinancialEventsByOrderId` | spec: "best-effort"; listFinancialEventsByOrderId returns commissions only, and listFinancialEvents ignores the PostedAfter/PostedBefore date filters |
| `pricing.getCompetitiveSummary`, `pricing.getBuyboxOfferExpectedPriceBatch` | spec: "Planned — not yet available in production" |
| `feeds.cancelFeed` | spec: "not offered to sellers on this contract" |
| `merchant-fulfillment.*` (`/mfn/v4/…`) | `deprecated: true`; use `shipping.*` |
| `data-kiosk.*`, `seller-communications-messaging.*`, `seller-communications-solicitations.*`, `sales.getOrderMetrics`, `listings-restrictions.getListingsRestrictions` | not part of any V3 workflow; out of scope for this migration |

## 11. Sensitive data

V4 marks these operations as returning PII or restricted data: `sellers.getAccount`, `sellers.getMarketplaceParticipations`, `outbound-payments.listSettlementDetails`, every `shipping.*` label/tracking operation, `fulfillment-inbound.createInboundPlan`, and the inbound transportation operations. Make sure nothing logs or caches their responses beyond what V3 code already did.

## 12. Using the V4 SDK

Use the V4 SDK for every V4 call. It's generated from the V4 specs; every V4 operation in this guide has an SDK method, shown on its domain page as `TS … · Py … · C# …`. **For signatures, request fields, models and error types, read the SDK's own `sdk-map.md` and `map/operations/*.md`.** They are authoritative and this guide doesn't repeat them.

| | TypeScript | Python | C# |
|---|---|---|---|
| Package | `walmart-apis` (ESM + CJS, Node ≥ 20.3) | `walmart_apis` (sync `WalmartApisClient`, async `AsyncWalmartApisClient`) | `WalmartApIs` (`WalmartApIsClient`, DI `AddWalmartApIsClient`) |
| Client-credentials auth | `sellerAuthClientCredentials: { clientId, clientSecret, scope? }` | `seller_auth_client_credentials=ClientCredentials(...)` | `SellerAuthClientCredentials` |
| Authorization-code auth (solution providers) | `sellerAuthAuthorizationCode: { clientId, redirectUri, pkce, promptForAuthorizationCode, … }` | `seller_auth_authorization_code=AuthorizationCodeCredentials(...)` | `SellerAuthAuthorizationCode` |
| Method naming | `client.orders.getOrders(request)` | `client.orders.get_orders(...)` | `client.Orders.GetOrders(request)` |

Rules:
- Method names usually follow the V4 operation id, but not always (e.g. `shipping.cancelShipment2`, `merchantFulfillment.getShipment2`, `productFees.getMyFeesEstimateForSku`). Always take the name from the domain page or the SDK map.
- Create one client per process and market (tenant) and reuse it. Python: close it (`with` / `close()`; async `async with` / `aclose()`).
- Configure only the auth flow the codebase uses: client credentials for sellers, authorization code (+ refresh, handled by the SDK) for solution providers.
- Credentials: wire them from the codebase's existing secret source. The SDK can also read `WALMART_AP_IS_*` environment variables (see the SDK map). Don't introduce those variables unless the codebase already configures through the environment.
- **No V3 operations in the SDK.** The SDK covers V4 only. Every call that stays on V3 ([no-v4-equivalent.md](no-v4-equivalent.md)) keeps its raw-HTTP code, V3 token and V3 headers.
