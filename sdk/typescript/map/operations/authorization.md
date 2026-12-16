<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorization — operations

Accessor: `client.authorization` · Source: `src/resources/authorization.ts` · 1 operation · Request and error types: namespace `Authorization`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createToken

- **Signature**: `createToken(request: Authorization.CreateTokenRequest, options?: RequestOptions): ApiPromise<TokenResponse, Authorization.CreateTokenError>`
- **Wire**: `POST /v4/auth/token`
- **Auth**: `basicClientAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TokenResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Authorization.CreateTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"oAuthError"` [400] `OAuthError` · `"oAuthError2"` [401] `OAuthError` · `"oAuthError3"` [429] `OAuthError` · `"oAuthError4"` [500] `OAuthError` · `"oAuthError5"` [502] `OAuthError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authorization.CreateTokenRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xoTenant` | `header` | `x-o-tenant` | `string` | no |
| `grantType` | `form` | `grant_type` | `GrantType` | yes |
| `clientId` | `form` | `client_id` | `string` | no |
| `clientSecret` | `form` | `client_secret` | `string` | no |
| `code` | `form` | — | `string` | no |
| `codeVerifier` | `form` | `code_verifier` | `string` | no |
| `refreshToken` | `form` | `refresh_token` | `string` | no |
| `redirectUri` | `form` | `redirect_uri` | `string` | no |
| `scope` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GrantType` | `grantTypeSchema` | `src/models/grant-type.ts` |
| `TokenResponse` | `tokenResponseSchema` | `src/models/token-response.ts` |
| `OAuthError` | `oAuthErrorSchema` | `src/models/oauth-error.ts` |

