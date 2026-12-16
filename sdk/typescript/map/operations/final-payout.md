<!-- Generated file — do not edit; regenerated with the SDK. -->

# FinalPayout — operations

Accessor: `client.finalPayout` · Source: `src/resources/final-payout.ts` · 2 operations · Request and error types: namespace `FinalPayout`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFinalPayoutCaseStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFinalPayoutCaseStatus(options?: RequestOptions): ApiPromise<FinalPayoutCaseStatusResponse, FinalPayout.GetFinalPayoutCaseStatusError>`
- **Wire**: `GET /v4/payments/final-payout-cases/status`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:read`)
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FinalPayoutCaseStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `FinalPayout.GetFinalPayoutCaseStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"errorList5"` [501] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `FinalPayoutCaseStatusResponse` | `finalPayoutCaseStatusResponseSchema` | `src/models/final-payout-case-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### updateFinalPayoutCaseStatus

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateFinalPayoutCaseStatus(request: FinalPayout.UpdateFinalPayoutCaseStatusRequestParams, options?: RequestOptions): ApiPromise<FinalPayoutCaseStatusResponse, FinalPayout.UpdateFinalPayoutCaseStatusError>`
- **Wire**: `PUT /v4/payments/final-payout-cases/status`
- **Auth**: `sellerAuth` (scopes: `seller-api:disbursements:write`)
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FinalPayoutCaseStatusResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `FinalPayout.UpdateFinalPayoutCaseStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [401] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"errorList5"` [501] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FinalPayout.UpdateFinalPayoutCaseStatusRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateFinalPayoutCaseStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateFinalPayoutCaseStatusRequest` | `updateFinalPayoutCaseStatusRequestSchema` | `src/models/update-final-payout-case-status-request.ts` |
| `FinalPayoutCaseStatusResponse` | `finalPayoutCaseStatusResponseSchema` | `src/models/final-payout-case-status-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

