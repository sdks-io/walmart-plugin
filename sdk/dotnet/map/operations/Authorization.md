<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authorization — operations

Accessor: `client.Authorization` · Source: `src/WalmartApIs/Api/Authorization.cs` · 1 operation

**Type sources**: the file declaring each type an operation names (`RawError` excluded — see sdk-map.md).

### CreateToken

- **Auth**: `options.BasicClientAuth` OR anonymous
- **Signature**: `CreateToken(CreateTokenRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
  - required: `GrantType`
- **Returns**: `TokenResponse`
- **Result**: `Task<ApiResult<TokenResponse, CreateTokenError>> CreateTokenAsResult(CreateTokenRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default)`
- **Error**: `ApiException<CreateTokenError>` — **Case A (typed)**
- **Error accessors**: `TryGetOAuthError([NotNullWhen(true)] out OAuthError? value)` [400, 401, 429, 500, 502] · `TryGetRawError([NotNullWhen(true)] out RawError? error)` [fallback]

| Type | Source |
| --- | --- |
| `CreateTokenRequest` | `src/WalmartApIs/Requests/Authorization/CreateTokenRequest.cs` |
| `GrantType` | `src/WalmartApIs/Models/Enums/GrantType.cs` |
| `TokenResponse` | `src/WalmartApIs/Models/TokenResponse.cs` |
| `CreateTokenError` | `src/WalmartApIs/Errors/CreateTokenError.cs` |
| `OAuthError` | `src/WalmartApIs/Models/OAuthError.cs` |

