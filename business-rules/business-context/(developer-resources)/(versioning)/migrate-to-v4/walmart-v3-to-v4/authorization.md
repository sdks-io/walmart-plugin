---
title: "Walmart V3 → V4: Authorization (tokens)"
---

# Authorization (tokens): V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Token acquisition. The full auth migration (headers, scopes, market selection, PKCE, token caching) is in
[conventions.md §2](conventions.md#2-authentication).

**Keep the V3 token flow while any V3 call remains.** Walmart runs V3 and V4 side by side. Operations that stay on V3
(see [no-v4-equivalent.md](no-v4-equivalent.md)) still need a V3 token (`POST /v3/token`) in `WM_SEC.ACCESS_TOKEN` and
the V3 host. The V4 SDK has no V3 operations, so those calls stay on raw HTTP.
Remove V3 auth code only when nothing in the codebase calls V3 any more.

Solution providers that connected sellers with V3 **Delegated Access** keys must move those sellers to OAuth
(`authorization_code` grant). Walmart says Delegated Access keys will be retired. This is a seller-facing re-consent
flow; raise it (BC-AUTH-01).

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/token` <br>`tokenAPI` | `POST /v4/auth/token` (`createToken`) | direct | high | [BC-AUTH-01](#bc-auth-01) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/token/detail` <br>`getTokenDetail` | No token introspection in V4; scopes are fixed at grant time and returned in the token response. | — |

## `tokenAPI`: `POST /v3/token`

- **V4:** `POST /v4/auth/token`, operation `createToken` (authorization). SDK: TS `client.authorization.createToken` · Py `client.authorization.create_token` · C# `client.Authorization.CreateToken`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-AUTH-01](#bc-auth-01)

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `grant_type` | `grant_type` |  |
| `code` | `code` |  |
| `redirect_uri` | `redirect_uri` |  |
| `refresh_token` | `refresh_token` |  |
| *(new)* | `code_verifier` | PKCE (S256), required for public clients. |
| *(new)* | `scope` | See the scope table in conventions. |
| *(new)* | `client_id` | Or HTTP Basic. |
| *(new)* | `client_secret` | Or HTTP Basic. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `access_token` | `access_token` |  |
| `token_type` | `token_type` |  |
| `expires_in` | `expires_in` |  |
| `refresh_token` | `refresh_token` |  |
| *(new)* | `scope` |  |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-AUTH-01

**Delegated Access sellers must re-authorize with OAuth** — ℹ️ changed

- **V3:** Solution providers act for sellers with Delegated Access keys (or V3 OAuth grants).
- **V4:** OAuth authorization_code (+ PKCE for public clients) and refresh tokens; Walmart hasn't published whether V3 OAuth grants carry over.
- **Impact:** Sellers may need to go through consent again; the app needs a redirect/consent flow.
- **Agent action:** Raise it for solution-provider codebases.

