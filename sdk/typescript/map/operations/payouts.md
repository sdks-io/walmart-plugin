<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payouts — operations

Accessor: `client.payouts` · Source: `src/resources/payouts.ts` · 5 operations · Request and error types: namespace `Payouts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### configureAutoPayout

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `configureAutoPayout(request: Payouts.ConfigureAutoPayoutRequestParams, options?: RequestOptions): ApiPromise<PayoutStatusResponse, Payouts.ConfigureAutoPayoutError>`
- **Wire**: `PUT /v4/payments/payout-settings`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PayoutStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Payouts.ConfigureAutoPayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [500] `ErrorList` · `"errorList4"` [501] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payouts.ConfigureAutoPayoutRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigureAutoPayoutRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigureAutoPayoutRequest` | `configureAutoPayoutRequestSchema` | `src/models/configure-auto-payout-request.ts` |
| `PayoutStatusResponse` | `payoutStatusResponseSchema` | `src/models/payout-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getAnnualStatementOpts

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAnnualStatementOpts(options?: RequestOptions): ApiPromise<AnnualStatementOptsResponse, Payouts.GetAnnualStatementOptsError>`
- **Wire**: `GET /v4/payments/annual-statement-opts`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AnnualStatementOptsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Payouts.GetAnnualStatementOptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AnnualStatementOptsResponse` | `annualStatementOptsResponseSchema` | `src/models/annual-statement-opts-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getFasterPayoutEligibility

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFasterPayoutEligibility(options?: RequestOptions): ApiPromise<FasterPayoutEligibilityResponse, Payouts.GetFasterPayoutEligibilityError>`
- **Wire**: `GET /v4/payments/payouts/eligibility`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FasterPayoutEligibilityResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Payouts.GetFasterPayoutEligibilityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `FasterPayoutEligibilityResponse` | `fasterPayoutEligibilityResponseSchema` | `src/models/faster-payout-eligibility-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getPaymentStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPaymentStatus(options?: RequestOptions): ApiPromise<PayoutStatusResponse, Payouts.GetPaymentStatusError>`
- **Wire**: `GET /v4/payments/status`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PayoutStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Payouts.GetPaymentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `PayoutStatusResponse` | `payoutStatusResponseSchema` | `src/models/payout-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### initiateFasterPayout

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `initiateFasterPayout(options?: RequestOptions): ApiPromise<InitiatePayoutResponse, Payouts.InitiateFasterPayoutError>`
- **Wire**: `POST /v4/payments/payouts`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:write`)
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `InitiatePayoutResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Payouts.InitiateFasterPayoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [409] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"errorList5"` [501] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InitiatePayoutResponse` | `initiatePayoutResponseSchema` | `src/models/initiate-payout-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

