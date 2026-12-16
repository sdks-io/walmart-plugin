# Reference

Every operation below is shown in its throwing form. On an error status it throws `ApiException<TError>` — the status code, headers, content type and the operation's error type, `RawError` (the raw body) when the spec declares none — and every operation's `…AsResult` sibling returns `ApiResult<TResponse, TError>` instead. A request that produces no usable response surfaces as `SdkConnectionException` or `SdkTimeoutException`, a body that does not match the documented response type as `ResponseDeserializationException`, and a required credential that is not configured, or one that cannot be applied, as `AuthSchemeException`; all of them derive from `SdkException` and name the failed call. See [README → Error Handling](README.md#error-handling).

Every operation also takes an optional `RequestOptions`, after its request record when it has one. It changes the timeout, the number of retries, the headers, the log level or the hooks for that one call. See [README → Per-request options](README.md#per-request-options).

> Source: [WalmartApIsClient](src/WalmartApIs/WalmartApIsClient.cs)

## Authorization

> Source: [Authorization](src/WalmartApIs/Api/Authorization.cs)

<details>
<summary><code>Task&lt;TokenResponse&gt; CreateToken(CreateTokenRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The Authorization API exchanges an OAuth grant for an access token. It supports the `client_credentials`, `authorization_code`, and `refresh_token` grant types.

| `grant_type` | Authorization flow | Additional requirements |
|--------------|--------------------|-------------------------|
| `client_credentials` | Seller-direct | Client authentication |
| `authorization_code` | Delegated | `code` and PKCE, or confidential-client authentication and `redirect_uri` |
| `refresh_token` | Delegated | `refresh_token`; public clients also send `client_id` |

**Client authentication:** Confidential clients can authenticate by sending
`client_id` and `client_secret` in the form body (`client_secret_post`) or
by using HTTP Basic authentication. Use only one authentication method.
When using HTTP Basic authentication, omit `client_id` and `client_secret`
from the request body. A request that combines HTTP Basic authentication
with body credentials returns `400` with `invalid_request`.

Public clients send no client secret. Public clients using the
`authorization_code` grant must use PKCE.

**`client_credentials`:** Returns an access token without a refresh token.
To obtain another access token after expiration, submit another
`client_credentials` request. The optional `scope` value is accepted but
does not reduce the access provisioned for the client, and the response
does not echo `scope`.

**`authorization_code`:** Public clients must send a PKCE `code_verifier`.
PKCE uses the `S256` challenge method; `plain` is not accepted.
Confidential clients can omit `code_verifier` when they authenticate at
the token operation and send `redirect_uri`.

**`refresh_token`:** Submit a previously issued `refresh_token` to request
another access token. Public clients also send `client_id`. If `scope` is
provided, it must not exceed the scope originally granted.

Send the returned access token with Marketplace V4 API requests as
`Authorization: Bearer <token>`. Do not use `WM_SEC.ACCESS_TOKEN`.

`x-o-tenant` selects one market when supplied. A direct client active in multiple
markets must supply it; a delegated token's IAM market must match it. Without it,
a direct client with exactly one active market uses that market, and a delegated
token uses its IAM market. Supported values are `WALMART_US`, `WALMART_CA`,
`WALMART_MX`, and `WALMART_CL`.

Treat access tokens, refresh tokens, and client secrets as sensitive values
and do not log them.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Authorization.CreateToken(new CreateTokenRequest
    {
        GrantType = GrantType.ClientCredentials,
    });
    // TODO: Handle 'response' of type TokenResponse
}
catch (ApiException<CreateTokenError> ex)
{
    if (ex.Error.TryGetOAuthError(out var error))
    {
        // TODO: Handle 'error' of type OAuthError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Authorization.CreateTokenAsResult(new CreateTokenRequest
{
    GrantType = GrantType.ClientCredentials,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type TokenResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetOAuthError(out var payload))
    {
        // TODO: Handle 'payload' of type OAuthError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateTokenRequest](src/WalmartApIs/Requests/Authorization/CreateTokenRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[TokenResponse](src/WalmartApIs/Models/TokenResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateTokenError](src/WalmartApIs/Errors/CreateTokenError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;TokenResponse, CreateTokenError&gt;&gt; CreateTokenAsResult(CreateTokenRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Catalog

> Source: [Catalog](src/WalmartApIs/Api/Catalog.cs)

<details>
<summary><code>Task&lt;Item&gt; GetCatalogItem(GetCatalogItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an item in the Walmart Marketplace
catalog using its Walmart Item ID. Returns available product
information for the specified marketplace. Use `includedData`
to select specific data sections, such as attributes, identifiers,
images, and product types.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Catalog.GetCatalogItem(new GetCatalogItemRequest
    {
        Gtin = "00000000000000",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type Item
}
catch (ApiException<GetCatalogItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Catalog.GetCatalogItemAsResult(new GetCatalogItemRequest
{
    Gtin = "00000000000000",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Item
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetCatalogItemRequest](src/WalmartApIs/Requests/Catalog/GetCatalogItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Item](src/WalmartApIs/Models/Item.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetCatalogItemError](src/WalmartApIs/Errors/GetCatalogItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Item, GetCatalogItemError&gt;&gt; GetCatalogItemAsResult(GetCatalogItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ItemSearchResults&gt; SearchCatalogItems(SearchCatalogItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches the Walmart Marketplace catalog using keywords or item identifiers, including Walmart Item IDs, Global Trade Item Numbers (GTINs),
Universal Product Codes (UPCs), and seller SKUs. Returns matching catalog items and requested product information for the specified marketplace.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Catalog.SearchCatalogItems(new SearchCatalogItemsRequest
    {
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type ItemSearchResults
}
catch (ApiException<SearchCatalogItemsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Catalog.SearchCatalogItemsAsResult(new SearchCatalogItemsRequest
{
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ItemSearchResults
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SearchCatalogItemsRequest](src/WalmartApIs/Requests/Catalog/SearchCatalogItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ItemSearchResults](src/WalmartApIs/Models/ItemSearchResults.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SearchCatalogItemsError](src/WalmartApIs/Errors/SearchCatalogItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ItemSearchResults, SearchCatalogItemsError&gt;&gt; SearchCatalogItemsAsResult(SearchCatalogItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## DataKiosk

> Source: [DataKiosk](src/WalmartApIs/Api/DataKiosk.cs)

<details>
<summary><code>Task&lt;CancelQueryResponse&gt; CancelQuery(CancelQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.DataKiosk.CancelQuery(new CancelQueryRequest { QueryId = "some example string" });
    // TODO: Handle 'response' of type CancelQueryResponse
}
catch (ApiException<CancelQueryError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.DataKiosk.CancelQueryAsResult(new CancelQueryRequest { QueryId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelQueryResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelQueryRequest](src/WalmartApIs/Requests/DataKiosk/CancelQueryRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelQueryResponse](src/WalmartApIs/Models/CancelQueryResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelQueryError](src/WalmartApIs/Errors/CancelQueryError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelQueryResponse, CancelQueryError&gt;&gt; CancelQueryAsResult(CancelQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateQueryResponse&gt; CreateQuery(CreateQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a structured query for async processing.
Query language is not yet finalized pending ADR (GraphQL vs
REST hybrid — Pod 4).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.DataKiosk.CreateQuery(new CreateQueryRequest
    {
        Body = new CreateQuerySpecification { Query = "some example string" },
    });
    // TODO: Handle 'response' of type CreateQueryResponse
}
catch (ApiException<CreateQueryError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.DataKiosk.CreateQueryAsResult(new CreateQueryRequest
{
    Body = new CreateQuerySpecification { Query = "some example string" },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateQueryResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateQueryRequest](src/WalmartApIs/Requests/DataKiosk/CreateQueryRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateQueryResponse](src/WalmartApIs/Models/CreateQueryResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateQueryError](src/WalmartApIs/Errors/CreateQueryError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateQueryResponse, CreateQueryError&gt;&gt; CreateQueryAsResult(CreateQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Document&gt; GetDocument(GetDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a pre-signed URL for downloading query result data.
Do not log the pre-signed URL.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.DataKiosk.GetDocument(new GetDocumentRequest { DocumentId = "some example string" });
    // TODO: Handle 'response' of type Document
}
catch (ApiException<GetDocumentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.DataKiosk.GetDocumentAsResult(new GetDocumentRequest { DocumentId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Document
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetDocumentRequest](src/WalmartApIs/Requests/DataKiosk/GetDocumentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Document](src/WalmartApIs/Models/Document.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetDocumentError](src/WalmartApIs/Errors/GetDocumentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Document, GetDocumentError&gt;&gt; GetDocumentAsResult(GetDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetQueriesResponse&gt; GetQueries(GetQueriesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of Data Kiosk queries submitted by the seller,
optionally filtered by processing status and creation date range.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.DataKiosk.GetQueries(new GetQueriesRequest());
    // TODO: Handle 'response' of type GetQueriesResponse
}
catch (ApiException<GetQueriesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.DataKiosk.GetQueriesAsResult(new GetQueriesRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetQueriesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetQueriesRequest](src/WalmartApIs/Requests/DataKiosk/GetQueriesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetQueriesResponse](src/WalmartApIs/Models/GetQueriesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetQueriesError](src/WalmartApIs/Errors/GetQueriesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetQueriesResponse, GetQueriesError&gt;&gt; GetQueriesAsResult(GetQueriesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Query&gt; GetQuery(GetQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.DataKiosk.GetQuery(new GetQueryRequest { QueryId = "some example string" });
    // TODO: Handle 'response' of type Query
}
catch (ApiException<GetQueryError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.DataKiosk.GetQueryAsResult(new GetQueryRequest { QueryId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Query
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetQueryRequest](src/WalmartApIs/Requests/DataKiosk/GetQueryRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Query](src/WalmartApIs/Models/Query.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetQueryError](src/WalmartApIs/Errors/GetQueryError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Query, GetQueryError&gt;&gt; GetQueryAsResult(GetQueryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Disputes

> Source: [Disputes](src/WalmartApIs/Api/Disputes.cs)

<details>
<summary><code>Task&lt;DisputeEligibilityResponse&gt; CheckDisputeEligibility(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns whether the authenticated seller is eligible to raise a payment
dispute and, if not, the reason for ineligibility.

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for
dispute eligibility checks. Kept in the spec for SDK/client parity and
contract completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Disputes.CheckDisputeEligibility();
    // TODO: Handle 'response' of type DisputeEligibilityResponse
}
catch (ApiException<CheckDisputeEligibilityError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Disputes.CheckDisputeEligibilityAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type DisputeEligibilityResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[DisputeEligibilityResponse](src/WalmartApIs/Models/DisputeEligibilityResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CheckDisputeEligibilityError](src/WalmartApIs/Errors/CheckDisputeEligibilityError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;DisputeEligibilityResponse, CheckDisputeEligibilityError&gt;&gt; CheckDisputeEligibilityAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Feeds

> Source: [Feeds](src/WalmartApIs/Api/Feeds.cs)

<details>
<summary><code>Task&lt;CancelFeedResponse&gt; CancelFeed(CancelFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the feed identified by feedId if it is still queued or in
progress. Mirrors Amazon SP-API `cancelFeed`
(DELETE /feeds/2021-06-30/feeds/{feedId}) for contract-shape parity
only; not offered to sellers on this contract. A feed that has already reached DONE or ERROR cannot be
cancelled.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Feeds.CancelFeed(new CancelFeedRequest { FeedId = "some example string" });
    // TODO: Handle 'response' of type CancelFeedResponse
}
catch (ApiException<CancelFeedError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Feeds.CancelFeedAsResult(new CancelFeedRequest { FeedId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelFeedResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelFeedRequest](src/WalmartApIs/Requests/Feeds/CancelFeedRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelFeedResponse](src/WalmartApIs/Models/CancelFeedResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelFeedError](src/WalmartApIs/Errors/CancelFeedError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelFeedResponse, CancelFeedError&gt;&gt; CancelFeedAsResult(CancelFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateFeedResponse&gt; CreateFeed(CreateFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Upload a feed file and submit it for asynchronous processing in a single call.
The server handles document storage internally. Use the returned feedId to poll
processing status via GET /v4/feeds/{feed-id}.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Feeds.CreateFeed(new CreateFeedRequest
    {
        FeedType = FeedTypeCreateFeed.ListingsFeed,
        File = Array.Empty<byte>(),
    });
    // TODO: Handle 'response' of type CreateFeedResponse
}
catch (ApiException<CreateFeedError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Feeds.CreateFeedAsResult(new CreateFeedRequest
{
    FeedType = FeedTypeCreateFeed.ListingsFeed,
    File = Array.Empty<byte>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateFeedResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateFeedRequest](src/WalmartApIs/Requests/Feeds/CreateFeedRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateFeedResponse](src/WalmartApIs/Models/CreateFeedResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateFeedError](src/WalmartApIs/Errors/CreateFeedError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateFeedResponse, CreateFeedError&gt;&gt; CreateFeedAsResult(CreateFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Feed&gt; GetFeed(GetFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Feeds.GetFeed(new GetFeedRequest { FeedId = "some example string" });
    // TODO: Handle 'response' of type Feed
}
catch (ApiException<GetFeedError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Feeds.GetFeedAsResult(new GetFeedRequest { FeedId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Feed
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFeedRequest](src/WalmartApIs/Requests/Feeds/GetFeedRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Feed](src/WalmartApIs/Models/Feed.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFeedError](src/WalmartApIs/Errors/GetFeedError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Feed, GetFeedError&gt;&gt; GetFeedAsResult(GetFeedRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;BinaryContent&gt; GetFeedDocument(GetFeedDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the raw feed document file. The response is a binary stream
(application/octet-stream). The Content-Disposition header contains the
original filename when available. Content-Length header is always set
to enable download progress tracking.

An IDOR check is performed before the download — the authenticated
seller must own the feed referenced by feedId.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Feeds.GetFeedDocument(new GetFeedDocumentRequest { FeedId = "some example string" });
    // TODO: Handle 'response' of type BinaryContent
}
catch (ApiException<GetFeedDocumentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Feeds.GetFeedDocumentAsResult(new GetFeedDocumentRequest { FeedId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type BinaryContent
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFeedDocumentRequest](src/WalmartApIs/Requests/Feeds/GetFeedDocumentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>BinaryContent</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFeedDocumentError](src/WalmartApIs/Errors/GetFeedDocumentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;BinaryContent, GetFeedDocumentError&gt;&gt; GetFeedDocumentAsResult(GetFeedDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetFeedsResponse&gt; GetFeeds(GetFeedsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Feeds.GetFeeds(new GetFeedsRequest());
    // TODO: Handle 'response' of type GetFeedsResponse
}
catch (ApiException<GetFeedsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Feeds.GetFeedsAsResult(new GetFeedsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetFeedsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFeedsRequest](src/WalmartApIs/Requests/Feeds/GetFeedsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetFeedsResponse](src/WalmartApIs/Models/GetFeedsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFeedsError](src/WalmartApIs/Errors/GetFeedsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetFeedsResponse, GetFeedsError&gt;&gt; GetFeedsAsResult(GetFeedsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## FinalPayout

> Source: [FinalPayout](src/WalmartApIs/Api/FinalPayout.cs)

<details>
<summary><code>Task&lt;FinalPayoutCaseStatusResponse&gt; GetFinalPayoutCaseStatus(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current state, case ID, and payable amount for the authenticated
seller's final payout case (used when a seller account is being offboarded).

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for final
payout case tracking. Kept in the spec for SDK/client parity and contract
completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FinalPayout.GetFinalPayoutCaseStatus();
    // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
}
catch (ApiException<GetFinalPayoutCaseStatusError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FinalPayout.GetFinalPayoutCaseStatusAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[FinalPayoutCaseStatusResponse](src/WalmartApIs/Models/FinalPayoutCaseStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFinalPayoutCaseStatusError](src/WalmartApIs/Errors/GetFinalPayoutCaseStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;FinalPayoutCaseStatusResponse, GetFinalPayoutCaseStatusError&gt;&gt; GetFinalPayoutCaseStatusAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;FinalPayoutCaseStatusResponse&gt; UpdateFinalPayoutCaseStatus(UpdateFinalPayoutCaseStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Transitions the authenticated seller's final payout case to Resolved or
Closed, optionally including resolution notes. Requires disbursements:write
scope.

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for final
payout case status writes. Kept in the spec for SDK/client parity and
contract completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FinalPayout.UpdateFinalPayoutCaseStatus(new UpdateFinalPayoutCaseStatusOperationRequest
    {
        Body = new UpdateFinalPayoutCaseStatusRequest { Status = StatusUpdateFinalPayoutCaseStatusRequest.Resolved },
    });
    // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
}
catch (ApiException<UpdateFinalPayoutCaseStatusError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FinalPayout.UpdateFinalPayoutCaseStatusAsResult(
    new UpdateFinalPayoutCaseStatusOperationRequest
    {
        Body = new UpdateFinalPayoutCaseStatusRequest { Status = StatusUpdateFinalPayoutCaseStatusRequest.Resolved },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateFinalPayoutCaseStatusOperationRequest](src/WalmartApIs/Requests/FinalPayout/UpdateFinalPayoutCaseStatusOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[FinalPayoutCaseStatusResponse](src/WalmartApIs/Models/FinalPayoutCaseStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateFinalPayoutCaseStatusError](src/WalmartApIs/Errors/UpdateFinalPayoutCaseStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;FinalPayoutCaseStatusResponse, UpdateFinalPayoutCaseStatusError&gt;&gt; UpdateFinalPayoutCaseStatusAsResult(UpdateFinalPayoutCaseStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Finances

> Source: [Finances](src/WalmartApIs/Api/Finances.cs)

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; ListFinancialEventGroups(ListFinancialEventGroupsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns financial event groups for the seller.

**Status: not supported** — no upstream endpoint found that models the SP-API
FinancialEventGroup (requires eventGroupId keying, date-range filter, and
cursor pagination). Kept in the spec for SDK/client parity and contract
completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Finances.ListFinancialEventGroups(new ListFinancialEventGroupsRequest());
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<ListFinancialEventGroupsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Finances.ListFinancialEventGroupsAsResult(new ListFinancialEventGroupsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListFinancialEventGroupsRequest](src/WalmartApIs/Requests/Finances/ListFinancialEventGroupsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListFinancialEventGroupsError](src/WalmartApIs/Errors/ListFinancialEventGroupsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, ListFinancialEventGroupsError&gt;&gt; ListFinancialEventGroupsAsResult(ListFinancialEventGroupsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; ListFinancialEvents(ListFinancialEventsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns financial events for the authenticated seller via GMP partnerTxnSearch.

**Best-effort implementation** — backed by GMP partnerTxnSearch.
Returns transaction records for the seller keyed by partnerId.

**Unsupported parameters:** PostedAfter, PostedBefore, and NextToken are not
supported by the upstream. Supplying any of these parameters returns 400 Bad Request.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Finances.ListFinancialEvents(new ListFinancialEventsRequest());
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<ListFinancialEventsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Finances.ListFinancialEventsAsResult(new ListFinancialEventsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListFinancialEventsRequest](src/WalmartApIs/Requests/Finances/ListFinancialEventsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListFinancialEventsError](src/WalmartApIs/Errors/ListFinancialEventsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, ListFinancialEventsError&gt;&gt; ListFinancialEventsAsResult(ListFinancialEventsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; ListFinancialEventsByGroupId(ListFinancialEventsByGroupIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns financial events for a specific financial event group.

**Status: not supported** — no upstream maps eventGroupId to a financial
event set. Kept in the spec for SDK/client parity and contract completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Finances.ListFinancialEventsByGroupId(new ListFinancialEventsByGroupIdRequest
    {
        EventGroupId = "some example string",
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<ListFinancialEventsByGroupIdError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Finances.ListFinancialEventsByGroupIdAsResult(new ListFinancialEventsByGroupIdRequest
{
    EventGroupId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListFinancialEventsByGroupIdRequest](src/WalmartApIs/Requests/Finances/ListFinancialEventsByGroupIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListFinancialEventsByGroupIdError](src/WalmartApIs/Errors/ListFinancialEventsByGroupIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, ListFinancialEventsByGroupIdError&gt;&gt; ListFinancialEventsByGroupIdAsResult(ListFinancialEventsByGroupIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; ListFinancialEventsByOrderId(ListFinancialEventsByOrderIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns financial events for a specific order via GMP commission endpoint.

**Best-effort implementation** — returns commission charges only;
refunds, fees, and adjustments are absent. IDOR ownership gate enforced.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Finances.ListFinancialEventsByOrderId(new ListFinancialEventsByOrderIdRequest
    {
        OrderId = "some example string",
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<ListFinancialEventsByOrderIdError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Finances.ListFinancialEventsByOrderIdAsResult(new ListFinancialEventsByOrderIdRequest
{
    OrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListFinancialEventsByOrderIdRequest](src/WalmartApIs/Requests/Finances/ListFinancialEventsByOrderIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListFinancialEventsByOrderIdError](src/WalmartApIs/Errors/ListFinancialEventsByOrderIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, ListFinancialEventsByOrderIdError&gt;&gt; ListFinancialEventsByOrderIdAsResult(ListFinancialEventsByOrderIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## FulfillmentOutbound

> Source: [FulfillmentOutbound](src/WalmartApIs/Api/FulfillmentOutbound.cs)

<details>
<summary><code>Task&lt;CancelFulfillmentOrderResponse&gt; CancelFulfillmentOrder(CancelFulfillmentOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.CancelFulfillmentOrder(new CancelFulfillmentOrderRequest
    {
        SellerFulfillmentOrderId = "some example string",
    });
    // TODO: Handle 'response' of type CancelFulfillmentOrderResponse
}
catch (ApiException<CancelFulfillmentOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.CancelFulfillmentOrderAsResult(new CancelFulfillmentOrderRequest
{
    SellerFulfillmentOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelFulfillmentOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelFulfillmentOrderRequest](src/WalmartApIs/Requests/FulfillmentOutbound/CancelFulfillmentOrderRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelFulfillmentOrderResponse](src/WalmartApIs/Models/CancelFulfillmentOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelFulfillmentOrderError](src/WalmartApIs/Errors/CancelFulfillmentOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelFulfillmentOrderResponse, CancelFulfillmentOrderError&gt;&gt; CancelFulfillmentOrderAsResult(CancelFulfillmentOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateFulfillmentOrderResponse&gt; CreateFulfillmentOrder(CreateFulfillmentOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.CreateFulfillmentOrder(new CreateFulfillmentOrderOperationRequest
    {
        Body = new CreateFulfillmentOrderRequest
        {
            SellerFulfillmentOrderId = "some example string",
            DisplayableOrderId = "some example string",
            DisplayableOrderDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
            ShippingSpeedCategory = ShippingSpeedCategory.Standard,
            DestinationAddress = new AddressFulfillmentOutboundWfs
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            Items = [
                new CreateFulfillmentOrderItem
                {
                    SellerSku = "some example string",
                    SellerFulfillmentOrderItemId = "some example string",
                    Quantity = 1,
                },
            ],
        },
    });
    // TODO: Handle 'response' of type CreateFulfillmentOrderResponse
}
catch (ApiException<CreateFulfillmentOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.CreateFulfillmentOrderAsResult(new CreateFulfillmentOrderOperationRequest
{
    Body = new CreateFulfillmentOrderRequest
    {
        SellerFulfillmentOrderId = "some example string",
        DisplayableOrderId = "some example string",
        DisplayableOrderDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
        ShippingSpeedCategory = ShippingSpeedCategory.Standard,
        DestinationAddress = new AddressFulfillmentOutboundWfs
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        Items = [
            new CreateFulfillmentOrderItem
            {
                SellerSku = "some example string",
                SellerFulfillmentOrderItemId = "some example string",
                Quantity = 1,
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateFulfillmentOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateFulfillmentOrderOperationRequest](src/WalmartApIs/Requests/FulfillmentOutbound/CreateFulfillmentOrderOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateFulfillmentOrderResponse](src/WalmartApIs/Models/CreateFulfillmentOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateFulfillmentOrderError](src/WalmartApIs/Errors/CreateFulfillmentOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateFulfillmentOrderResponse, CreateFulfillmentOrderError&gt;&gt; CreateFulfillmentOrderAsResult(CreateFulfillmentOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetFulfillmentOrderResponse&gt; GetFulfillmentOrder(GetFulfillmentOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.GetFulfillmentOrder(new GetFulfillmentOrderRequest
    {
        SellerFulfillmentOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetFulfillmentOrderResponse
}
catch (ApiException<GetFulfillmentOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.GetFulfillmentOrderAsResult(new GetFulfillmentOrderRequest
{
    SellerFulfillmentOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetFulfillmentOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFulfillmentOrderRequest](src/WalmartApIs/Requests/FulfillmentOutbound/GetFulfillmentOrderRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetFulfillmentOrderResponse](src/WalmartApIs/Models/GetFulfillmentOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFulfillmentOrderError](src/WalmartApIs/Errors/GetFulfillmentOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetFulfillmentOrderResponse, GetFulfillmentOrderError&gt;&gt; GetFulfillmentOrderAsResult(GetFulfillmentOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetFulfillmentOrderShipmentsResponse&gt; GetFulfillmentOrderShipments(GetFulfillmentOrderShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.GetFulfillmentOrderShipments(new GetFulfillmentOrderShipmentsRequest
    {
        SellerFulfillmentOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetFulfillmentOrderShipmentsResponse
}
catch (ApiException<GetFulfillmentOrderShipmentsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.GetFulfillmentOrderShipmentsAsResult(
    new GetFulfillmentOrderShipmentsRequest { SellerFulfillmentOrderId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetFulfillmentOrderShipmentsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFulfillmentOrderShipmentsRequest](src/WalmartApIs/Requests/FulfillmentOutbound/GetFulfillmentOrderShipmentsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetFulfillmentOrderShipmentsResponse](src/WalmartApIs/Models/GetFulfillmentOrderShipmentsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFulfillmentOrderShipmentsError](src/WalmartApIs/Errors/GetFulfillmentOrderShipmentsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetFulfillmentOrderShipmentsResponse, GetFulfillmentOrderShipmentsError&gt;&gt; GetFulfillmentOrderShipmentsAsResult(GetFulfillmentOrderShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetFulfillmentPreviewResponse&gt; GetFulfillmentPreview(GetFulfillmentPreviewOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns estimated delivery dates, shipping costs, and available ship nodes
for a prospective fulfillment order. Use before creating the order.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.GetFulfillmentPreview(new GetFulfillmentPreviewOperationRequest
    {
        Body = new GetFulfillmentPreviewRequest
        {
            Address = new AddressFulfillmentOutboundWfs
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            Items = [
                new GetFulfillmentPreviewItem
                {
                    SellerSku = "some example string",
                    Quantity = 1,
                    SellerFulfillmentOrderItemId = "some example string",
                },
            ],
        },
    });
    // TODO: Handle 'response' of type GetFulfillmentPreviewResponse
}
catch (ApiException<GetFulfillmentPreviewError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.GetFulfillmentPreviewAsResult(new GetFulfillmentPreviewOperationRequest
{
    Body = new GetFulfillmentPreviewRequest
    {
        Address = new AddressFulfillmentOutboundWfs
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        Items = [
            new GetFulfillmentPreviewItem
            {
                SellerSku = "some example string",
                Quantity = 1,
                SellerFulfillmentOrderItemId = "some example string",
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetFulfillmentPreviewResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetFulfillmentPreviewOperationRequest](src/WalmartApIs/Requests/FulfillmentOutbound/GetFulfillmentPreviewOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetFulfillmentPreviewResponse](src/WalmartApIs/Models/GetFulfillmentPreviewResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFulfillmentPreviewError](src/WalmartApIs/Errors/GetFulfillmentPreviewError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetFulfillmentPreviewResponse, GetFulfillmentPreviewError&gt;&gt; GetFulfillmentPreviewAsResult(GetFulfillmentPreviewOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListAllFulfillmentOrdersResponse&gt; ListAllFulfillmentOrders(ListAllFulfillmentOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.ListAllFulfillmentOrders(new ListAllFulfillmentOrdersRequest());
    // TODO: Handle 'response' of type ListAllFulfillmentOrdersResponse
}
catch (ApiException<ListAllFulfillmentOrdersError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.ListAllFulfillmentOrdersAsResult(new ListAllFulfillmentOrdersRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListAllFulfillmentOrdersResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListAllFulfillmentOrdersRequest](src/WalmartApIs/Requests/FulfillmentOutbound/ListAllFulfillmentOrdersRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListAllFulfillmentOrdersResponse](src/WalmartApIs/Models/ListAllFulfillmentOrdersResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListAllFulfillmentOrdersError](src/WalmartApIs/Errors/ListAllFulfillmentOrdersError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListAllFulfillmentOrdersResponse, ListAllFulfillmentOrdersError&gt;&gt; ListAllFulfillmentOrdersAsResult(ListAllFulfillmentOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateFulfillmentOrderResponse&gt; UpdateFulfillmentOrder(UpdateFulfillmentOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.FulfillmentOutbound.UpdateFulfillmentOrder(new UpdateFulfillmentOrderOperationRequest
    {
        SellerFulfillmentOrderId = "some example string",
        Body = new UpdateFulfillmentOrderRequest(),
    });
    // TODO: Handle 'response' of type UpdateFulfillmentOrderResponse
}
catch (ApiException<UpdateFulfillmentOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.FulfillmentOutbound.UpdateFulfillmentOrderAsResult(new UpdateFulfillmentOrderOperationRequest
{
    SellerFulfillmentOrderId = "some example string",
    Body = new UpdateFulfillmentOrderRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateFulfillmentOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateFulfillmentOrderOperationRequest](src/WalmartApIs/Requests/FulfillmentOutbound/UpdateFulfillmentOrderOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateFulfillmentOrderResponse](src/WalmartApIs/Models/UpdateFulfillmentOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateFulfillmentOrderError](src/WalmartApIs/Errors/UpdateFulfillmentOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateFulfillmentOrderResponse, UpdateFulfillmentOrderError&gt;&gt; UpdateFulfillmentOrderAsResult(UpdateFulfillmentOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Inventory

> Source: [Inventory](src/WalmartApIs/Api/Inventory.cs)

<details>
<summary><code>Task&lt;BulkUpdateInventoryResponse&gt; BulkUpdateInventory(BulkUpdateInventoryOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Bulk inventory update. Max 10 items per request. Exceeding 10 items
returns 400 before this service would otherwise forward the request upstream.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Inventory.BulkUpdateInventory(new BulkUpdateInventoryOperationRequest
    {
        Body = new BulkUpdateInventoryRequest
        {
            Items = [new BulkInventoryItem { SellerSku = "some example string", Quantity = 1 }],
        },
    });
    // TODO: Handle 'response' of type BulkUpdateInventoryResponse
}
catch (ApiException<BulkUpdateInventoryError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Inventory.BulkUpdateInventoryAsResult(new BulkUpdateInventoryOperationRequest
{
    Body = new BulkUpdateInventoryRequest
    {
        Items = [new BulkInventoryItem { SellerSku = "some example string", Quantity = 1 }],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type BulkUpdateInventoryResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[BulkUpdateInventoryOperationRequest](src/WalmartApIs/Requests/Inventory/BulkUpdateInventoryOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[BulkUpdateInventoryResponse](src/WalmartApIs/Models/BulkUpdateInventoryResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[BulkUpdateInventoryError](src/WalmartApIs/Errors/BulkUpdateInventoryError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;BulkUpdateInventoryResponse, BulkUpdateInventoryError&gt;&gt; BulkUpdateInventoryAsResult(BulkUpdateInventoryOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;InventorySummary&gt; GetInventoryForSku(GetInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Inventory.GetInventoryForSku(new GetInventoryForSkuRequest
    {
        Sku = "some example string",
    });
    // TODO: Handle 'response' of type InventorySummary
}
catch (ApiException<GetInventoryForSkuError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Inventory.GetInventoryForSkuAsResult(new GetInventoryForSkuRequest
{
    Sku = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type InventorySummary
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetInventoryForSkuRequest](src/WalmartApIs/Requests/Inventory/GetInventoryForSkuRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[InventorySummary](src/WalmartApIs/Models/InventorySummary.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetInventoryForSkuError](src/WalmartApIs/Errors/GetInventoryForSkuError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;InventorySummary, GetInventoryForSkuError&gt;&gt; GetInventoryForSkuAsResult(GetInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetInventorySummariesResponse&gt; GetInventorySummaries(GetInventorySummariesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Inventory.GetInventorySummaries(new GetInventorySummariesRequest());
    // TODO: Handle 'response' of type GetInventorySummariesResponse
}
catch (ApiException<GetInventorySummariesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Inventory.GetInventorySummariesAsResult(new GetInventorySummariesRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetInventorySummariesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetInventorySummariesRequest](src/WalmartApIs/Requests/Inventory/GetInventorySummariesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetInventorySummariesResponse](src/WalmartApIs/Models/GetInventorySummariesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetInventorySummariesError](src/WalmartApIs/Errors/GetInventorySummariesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetInventorySummariesResponse, GetInventorySummariesError&gt;&gt; GetInventorySummariesAsResult(GetInventorySummariesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateInventoryResponse&gt; UpdateInventoryForSku(UpdateInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Inventory.UpdateInventoryForSku(new UpdateInventoryForSkuRequest
    {
        Sku = "some example string",
        Body = new UpdateInventoryRequest { Quantity = 1 },
    });
    // TODO: Handle 'response' of type UpdateInventoryResponse
}
catch (ApiException<UpdateInventoryForSkuError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Inventory.UpdateInventoryForSkuAsResult(new UpdateInventoryForSkuRequest
{
    Sku = "some example string",
    Body = new UpdateInventoryRequest { Quantity = 1 },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateInventoryResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateInventoryForSkuRequest](src/WalmartApIs/Requests/Inventory/UpdateInventoryForSkuRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateInventoryResponse](src/WalmartApIs/Models/UpdateInventoryResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateInventoryForSkuError](src/WalmartApIs/Errors/UpdateInventoryForSkuError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateInventoryResponse, UpdateInventoryForSkuError&gt;&gt; UpdateInventoryForSkuAsResult(UpdateInventoryForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ListingsItems

> Source: [ListingsItems](src/WalmartApIs/Api/ListingsItems.cs)

<details>
<summary><code>Task&lt;ListingsItemSubmissionResponse&gt; DeleteListingsItem(DeleteListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to delete a seller's listing, identified
by the seller ID and seller SKU, for the specified marketplaces.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsItems.DeleteListingsItem(new DeleteListingsItemRequest
    {
        SellerId = "some example string",
        Sku = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
catch (ApiException<DeleteListingsItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsItems.DeleteListingsItemAsResult(new DeleteListingsItemRequest
{
    SellerId = "some example string",
    Sku = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DeleteListingsItemRequest](src/WalmartApIs/Requests/ListingsItems/DeleteListingsItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListingsItemSubmissionResponse](src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DeleteListingsItemError](src/WalmartApIs/Errors/DeleteListingsItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListingsItemSubmissionResponse, DeleteListingsItemError&gt;&gt; DeleteListingsItemAsResult(DeleteListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ItemListingsItems&gt; GetListingsItem(GetListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the specified marketplaces.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsItems.GetListingsItem(new GetListingsItemRequest
    {
        SellerId = "some example string",
        Sku = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type ItemListingsItems
}
catch (ApiException<GetListingsItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsItems.GetListingsItemAsResult(new GetListingsItemRequest
{
    SellerId = "some example string",
    Sku = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ItemListingsItems
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetListingsItemRequest](src/WalmartApIs/Requests/ListingsItems/GetListingsItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ItemListingsItems](src/WalmartApIs/Models/ItemListingsItems.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetListingsItemError](src/WalmartApIs/Errors/GetListingsItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ItemListingsItems, GetListingsItemError&gt;&gt; GetListingsItemAsResult(GetListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListingsItemSubmissionResponse&gt; PatchListingsItem(PatchListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to partially update an existing seller's listing,
identified by the seller ID and seller SKU, for the specified marketplaces.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsItems.PatchListingsItem(new PatchListingsItemRequest
    {
        SellerId = "some example string",
        Sku = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new ListingsItemPatchRequest
        {
            ProductType = "some example string",
            Patches = [new PatchOperation { Op = Op.Add, Path = "some example string" }],
        },
    });
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
catch (ApiException<PatchListingsItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsItems.PatchListingsItemAsResult(new PatchListingsItemRequest
{
    SellerId = "some example string",
    Sku = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new ListingsItemPatchRequest
    {
        ProductType = "some example string",
        Patches = [new PatchOperation { Op = Op.Add, Path = "some example string" }],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[PatchListingsItemRequest](src/WalmartApIs/Requests/ListingsItems/PatchListingsItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListingsItemSubmissionResponse](src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[PatchListingsItemError](src/WalmartApIs/Errors/PatchListingsItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListingsItemSubmissionResponse, PatchListingsItemError&gt;&gt; PatchListingsItemAsResult(PatchListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListingsItemSubmissionResponse&gt; PutListingsItem(PutListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to create or fully update the listing identified
by the seller ID and seller SKU for the specified marketplaces.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsItems.PutListingsItem(new PutListingsItemRequest
    {
        SellerId = "some example string",
        Sku = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new ListingsItemPutRequest
        {
            ProductType = "some example string",
            Attributes = new Dictionary<string, JsonElement>(),
        },
    });
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
catch (ApiException<PutListingsItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsItems.PutListingsItemAsResult(new PutListingsItemRequest
{
    SellerId = "some example string",
    Sku = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new ListingsItemPutRequest
    {
        ProductType = "some example string",
        Attributes = new Dictionary<string, JsonElement>(),
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListingsItemSubmissionResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[PutListingsItemRequest](src/WalmartApIs/Requests/ListingsItems/PutListingsItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListingsItemSubmissionResponse](src/WalmartApIs/Models/ListingsItemSubmissionResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[PutListingsItemError](src/WalmartApIs/Errors/PutListingsItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListingsItemSubmissionResponse, PutListingsItemError&gt;&gt; PutListingsItemAsResult(PutListingsItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ItemSearchResultsListingsItems&gt; SearchListingsItems(SearchListingsItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of a seller's listings items for the
specified marketplaces. Supports filtering and sorting to
narrow and organize search results.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsItems.SearchListingsItems(new SearchListingsItemsRequest
    {
        SellerId = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type ItemSearchResultsListingsItems
}
catch (ApiException<SearchListingsItemsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsItems.SearchListingsItemsAsResult(new SearchListingsItemsRequest
{
    SellerId = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ItemSearchResultsListingsItems
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SearchListingsItemsRequest](src/WalmartApIs/Requests/ListingsItems/SearchListingsItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ItemSearchResultsListingsItems](src/WalmartApIs/Models/ItemSearchResultsListingsItems.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SearchListingsItemsError](src/WalmartApIs/Errors/SearchListingsItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ItemSearchResultsListingsItems, SearchListingsItemsError&gt;&gt; SearchListingsItemsAsResult(SearchListingsItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ListingsRestrictions

> Source: [ListingsRestrictions](src/WalmartApIs/Api/ListingsRestrictions.cs)

<details>
<summary><code>Task&lt;RestrictionList&gt; GetListingsRestrictions(GetListingsRestrictionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns restrictions on listing an item for a given ASIN and seller.
A successful response does not guarantee the seller can list — check
the restrictions array.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ListingsRestrictions.GetListingsRestrictions(new GetListingsRestrictionsRequest
    {
        Asin = "some example string",
        ConditionType = ConditionTypeListingsRestrictions.NewNew,
        SellerId = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type RestrictionList
}
catch (ApiException<GetListingsRestrictionsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ListingsRestrictions.GetListingsRestrictionsAsResult(new GetListingsRestrictionsRequest
{
    Asin = "some example string",
    ConditionType = ConditionTypeListingsRestrictions.NewNew,
    SellerId = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type RestrictionList
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetListingsRestrictionsRequest](src/WalmartApIs/Requests/ListingsRestrictions/GetListingsRestrictionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[RestrictionList](src/WalmartApIs/Models/RestrictionList.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetListingsRestrictionsError](src/WalmartApIs/Errors/GetListingsRestrictionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;RestrictionList, GetListingsRestrictionsError&gt;&gt; GetListingsRestrictionsAsResult(GetListingsRestrictionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## MerchantFulfillment

> Source: [MerchantFulfillment](src/WalmartApIs/Api/MerchantFulfillment.cs)

<details>
<summary><code>Task&lt;CancelShipmentResponse&gt; CancelShipment(CancelShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.MerchantFulfillment.CancelShipment(new CancelShipmentRequest
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type CancelShipmentResponse
}
catch (ApiException<CancelShipmentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.MerchantFulfillment.CancelShipmentAsResult(new CancelShipmentRequest
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelShipmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelShipmentRequest](src/WalmartApIs/Requests/MerchantFulfillment/CancelShipmentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelShipmentResponse](src/WalmartApIs/Models/CancelShipmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelShipmentError](src/WalmartApIs/Errors/CancelShipmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelShipmentResponse, CancelShipmentError&gt;&gt; CancelShipmentAsResult(CancelShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateShipmentResponse&gt; CreateShipment(CreateShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a shipment for an order, purchases a shipping label from the
selected carrier, and returns the label for printing.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.MerchantFulfillment.CreateShipment(new CreateShipmentOperationRequest
    {
        Body = new CreateShipmentRequest
        {
            ShipmentRequestDetails = new ShipmentRequestDetails
            {
                PurchaseOrderId = "some example string",
                ShipFromAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                {
                    Name = "some example string",
                    AddressLine1 = "some example string",
                    City = "some example string",
                    StateOrRegion = "some example string",
                    PostalCode = "some example string",
                    CountryCode = "US",
                },
                ShipToAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                {
                    Name = "some example string",
                    AddressLine1 = "some example string",
                    City = "some example string",
                    StateOrRegion = "some example string",
                    PostalCode = "some example string",
                    CountryCode = "US",
                },
                PackageDimensions = new PackageDimensions
                {
                    Length = 1.5d,
                    Width = 1.5d,
                    Height = 1.5d,
                    Unit = Unit.Inches,
                },
                Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                ShipDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                ShippingServiceOptions = new ShippingServiceOptions(),
            },
            ShippingServiceId = "some example string",
        },
    });
    // TODO: Handle 'response' of type CreateShipmentResponse
}
catch (ApiException<CreateShipmentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.MerchantFulfillment.CreateShipmentAsResult(new CreateShipmentOperationRequest
{
    Body = new CreateShipmentRequest
    {
        ShipmentRequestDetails = new ShipmentRequestDetails
        {
            PurchaseOrderId = "some example string",
            ShipFromAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            ShipToAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            PackageDimensions = new PackageDimensions
            {
                Length = 1.5d,
                Width = 1.5d,
                Height = 1.5d,
                Unit = Unit.Inches,
            },
            Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
            ShipDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
            ShippingServiceOptions = new ShippingServiceOptions(),
        },
        ShippingServiceId = "some example string",
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateShipmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateShipmentOperationRequest](src/WalmartApIs/Requests/MerchantFulfillment/CreateShipmentOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateShipmentResponse](src/WalmartApIs/Models/CreateShipmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateShipmentError](src/WalmartApIs/Errors/CreateShipmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateShipmentResponse, CreateShipmentError&gt;&gt; CreateShipmentAsResult(CreateShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetEligibleShippingServicesResponse&gt; GetEligibleShippingServices(GetEligibleShippingServicesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns available carriers and rates for a shipment based on package
dimensions, weight, and destination address.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.MerchantFulfillment.GetEligibleShippingServices(
        new GetEligibleShippingServicesOperationRequest
        {
            Body = new GetEligibleShippingServicesRequest
            {
                ShipmentRequestDetails = new ShipmentRequestDetails
                {
                    PurchaseOrderId = "some example string",
                    ShipFromAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                    {
                        Name = "some example string",
                        AddressLine1 = "some example string",
                        City = "some example string",
                        StateOrRegion = "some example string",
                        PostalCode = "some example string",
                        CountryCode = "US",
                    },
                    ShipToAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                    {
                        Name = "some example string",
                        AddressLine1 = "some example string",
                        City = "some example string",
                        StateOrRegion = "some example string",
                        PostalCode = "some example string",
                        CountryCode = "US",
                    },
                    PackageDimensions = new PackageDimensions
                    {
                        Length = 1.5d,
                        Width = 1.5d,
                        Height = 1.5d,
                        Unit = Unit.Inches,
                    },
                    Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                    ShipDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                    ShippingServiceOptions = new ShippingServiceOptions(),
                },
            },
        });
    // TODO: Handle 'response' of type GetEligibleShippingServicesResponse
}
catch (ApiException<GetEligibleShippingServicesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.MerchantFulfillment.GetEligibleShippingServicesAsResult(
    new GetEligibleShippingServicesOperationRequest
    {
        Body = new GetEligibleShippingServicesRequest
        {
            ShipmentRequestDetails = new ShipmentRequestDetails
            {
                PurchaseOrderId = "some example string",
                ShipFromAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                {
                    Name = "some example string",
                    AddressLine1 = "some example string",
                    City = "some example string",
                    StateOrRegion = "some example string",
                    PostalCode = "some example string",
                    CountryCode = "US",
                },
                ShipToAddress = new AddressMerchantFulfillmentSellerFulfilledLabels
                {
                    Name = "some example string",
                    AddressLine1 = "some example string",
                    City = "some example string",
                    StateOrRegion = "some example string",
                    PostalCode = "some example string",
                    CountryCode = "US",
                },
                PackageDimensions = new PackageDimensions
                {
                    Length = 1.5d,
                    Width = 1.5d,
                    Height = 1.5d,
                    Unit = Unit.Inches,
                },
                Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                ShipDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                ShippingServiceOptions = new ShippingServiceOptions(),
            },
        },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetEligibleShippingServicesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetEligibleShippingServicesOperationRequest](src/WalmartApIs/Requests/MerchantFulfillment/GetEligibleShippingServicesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetEligibleShippingServicesResponse](src/WalmartApIs/Models/GetEligibleShippingServicesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetEligibleShippingServicesError](src/WalmartApIs/Errors/GetEligibleShippingServicesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetEligibleShippingServicesResponse, GetEligibleShippingServicesError&gt;&gt; GetEligibleShippingServicesAsResult(GetEligibleShippingServicesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Label&gt; GetLabel(GetLabelRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the purchased shipping label for a shipment in the requested
file format for printing.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.MerchantFulfillment.GetLabel(new GetLabelRequest
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type Label
}
catch (ApiException<GetLabelError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.MerchantFulfillment.GetLabelAsResult(new GetLabelRequest
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Label
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetLabelRequest](src/WalmartApIs/Requests/MerchantFulfillment/GetLabelRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Label](src/WalmartApIs/Models/Label.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetLabelError](src/WalmartApIs/Errors/GetLabelError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Label, GetLabelError&gt;&gt; GetLabelAsResult(GetLabelRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetShipmentResponse&gt; GetShipment2(GetShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.MerchantFulfillment.GetShipment2(new GetShipment2Request
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetShipmentResponse
}
catch (ApiException<GetShipment2Error> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.MerchantFulfillment.GetShipment2AsResult(new GetShipment2Request
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetShipmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipment2Request](src/WalmartApIs/Requests/MerchantFulfillment/GetShipment2Request.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetShipmentResponse](src/WalmartApIs/Models/GetShipmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipment2Error](src/WalmartApIs/Errors/GetShipment2Error.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetShipmentResponse, GetShipment2Error&gt;&gt; GetShipment2AsResult(GetShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Orders

> Source: [Orders](src/WalmartApIs/Api/Orders.cs)

<details>
<summary><code>Task&lt;AcknowledgeOrderResponse&gt; AcknowledgeOrder(AcknowledgeOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Acknowledges receipt of the specified order lines in a Walmart Marketplace order. Returns the purchase order ID and the timestamp when the acknowledgment was recorded.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.AcknowledgeOrder(new AcknowledgeOrderOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new AcknowledgeOrderRequest
        {
            OrderLines = [new AcknowledgeOrderLine { LineNumber = "some example string" }],
        },
    });
    // TODO: Handle 'response' of type AcknowledgeOrderResponse
}
catch (ApiException<AcknowledgeOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.AcknowledgeOrderAsResult(new AcknowledgeOrderOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new AcknowledgeOrderRequest
    {
        OrderLines = [new AcknowledgeOrderLine { LineNumber = "some example string" }],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type AcknowledgeOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[AcknowledgeOrderOperationRequest](src/WalmartApIs/Requests/Orders/AcknowledgeOrderOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[AcknowledgeOrderResponse](src/WalmartApIs/Models/AcknowledgeOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[AcknowledgeOrderError](src/WalmartApIs/Errors/AcknowledgeOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;AcknowledgeOrderResponse, AcknowledgeOrderError&gt;&gt; AcknowledgeOrderAsResult(AcknowledgeOrderOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CancelOrderLinesResponse&gt; CancelOrderLines(CancelOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified order lines in a Walmart Marketplace order and records the cancellation reason for each line. You can specify the quantity to cancel for each order line. Returns the purchase order ID and the cancellation timestamp.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.CancelOrderLines(new CancelOrderLinesOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new CancelOrderLinesRequest
        {
            OrderLines = [
                new CancelOrderLine
                {
                    LineNumber = "some example string",
                    CancellationReason = CancellationReason.CustomerRequested,
                },
            ],
        },
    });
    // TODO: Handle 'response' of type CancelOrderLinesResponse
}
catch (ApiException<CancelOrderLinesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.CancelOrderLinesAsResult(new CancelOrderLinesOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new CancelOrderLinesRequest
    {
        OrderLines = [
            new CancelOrderLine
            {
                LineNumber = "some example string",
                CancellationReason = CancellationReason.CustomerRequested,
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelOrderLinesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelOrderLinesOperationRequest](src/WalmartApIs/Requests/Orders/CancelOrderLinesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelOrderLinesResponse](src/WalmartApIs/Models/CancelOrderLinesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelOrderLinesError](src/WalmartApIs/Errors/CancelOrderLinesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelOrderLinesResponse, CancelOrderLinesError&gt;&gt; CancelOrderLinesAsResult(CancelOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;DeliverOrderLinesResponse&gt; DeliverOrderLines(DeliverOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Records delivery of the specified order lines. For each line, you can provide the delivered quantity,
tracking number, package number, and delivery timestamp. Recording delivery begins the associated invoicing
and return windows.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.DeliverOrderLines(new DeliverOrderLinesOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new DeliverOrderLinesRequest
        {
            OrderLines = [new DeliverOrderLine { LineNumber = "some example string" }],
        },
    });
    // TODO: Handle 'response' of type DeliverOrderLinesResponse
}
catch (ApiException<DeliverOrderLinesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.DeliverOrderLinesAsResult(new DeliverOrderLinesOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new DeliverOrderLinesRequest { OrderLines = [new DeliverOrderLine { LineNumber = "some example string" }] },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type DeliverOrderLinesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DeliverOrderLinesOperationRequest](src/WalmartApIs/Requests/Orders/DeliverOrderLinesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[DeliverOrderLinesResponse](src/WalmartApIs/Models/DeliverOrderLinesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DeliverOrderLinesError](src/WalmartApIs/Errors/DeliverOrderLinesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;DeliverOrderLinesResponse, DeliverOrderLinesError&gt;&gt; DeliverOrderLinesAsResult(DeliverOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrderResponse&gt; GetOrder(GetOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Walmart Marketplace order, including order status, fulfillment information, and order line details.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrder(new GetOrderRequest { PurchaseOrderId = "some example string" });
    // TODO: Handle 'response' of type GetOrderResponse
}
catch (ApiException<GetOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrderAsResult(new GetOrderRequest { PurchaseOrderId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrderResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderRequest](src/WalmartApIs/Requests/Orders/GetOrderRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrderResponse](src/WalmartApIs/Models/GetOrderResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderError](src/WalmartApIs/Errors/GetOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrderResponse, GetOrderError&gt;&gt; GetOrderAsResult(GetOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrderAddressResponse&gt; GetOrderAddress(GetOrderAddressRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the shipping address associated with a Walmart Marketplace order,
including the recipient's name and postal address.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrderAddress(new GetOrderAddressRequest
    {
        PurchaseOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetOrderAddressResponse
}
catch (ApiException<GetOrderAddressError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrderAddressAsResult(new GetOrderAddressRequest
{
    PurchaseOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrderAddressResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderAddressRequest](src/WalmartApIs/Requests/Orders/GetOrderAddressRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrderAddressResponse](src/WalmartApIs/Models/GetOrderAddressResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderAddressError](src/WalmartApIs/Errors/GetOrderAddressError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrderAddressResponse, GetOrderAddressError&gt;&gt; GetOrderAddressAsResult(GetOrderAddressRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrderBuyerInfoResponse&gt; GetOrderBuyerInfo(GetOrderBuyerInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves buyer contact information for a Walmart Marketplace order,
including the buyer's name, email address, and a masked phone number
showing only the last four digits.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrderBuyerInfo(new GetOrderBuyerInfoRequest
    {
        PurchaseOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetOrderBuyerInfoResponse
}
catch (ApiException<GetOrderBuyerInfoError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrderBuyerInfoAsResult(new GetOrderBuyerInfoRequest
{
    PurchaseOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrderBuyerInfoResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderBuyerInfoRequest](src/WalmartApIs/Requests/Orders/GetOrderBuyerInfoRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrderBuyerInfoResponse](src/WalmartApIs/Models/GetOrderBuyerInfoResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderBuyerInfoError](src/WalmartApIs/Errors/GetOrderBuyerInfoError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrderBuyerInfoResponse, GetOrderBuyerInfoError&gt;&gt; GetOrderBuyerInfoAsResult(GetOrderBuyerInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrderItemsResponse&gt; GetOrderItems(GetOrderItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the order lines for a Walmart Marketplace order, including
item identifiers, quantities, prices, order line statuses, and
fulfillment information.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrderItems(new GetOrderItemsRequest
    {
        PurchaseOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetOrderItemsResponse
}
catch (ApiException<GetOrderItemsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrderItemsAsResult(new GetOrderItemsRequest
{
    PurchaseOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrderItemsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderItemsRequest](src/WalmartApIs/Requests/Orders/GetOrderItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrderItemsResponse](src/WalmartApIs/Models/GetOrderItemsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderItemsError](src/WalmartApIs/Errors/GetOrderItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrderItemsResponse, GetOrderItemsError&gt;&gt; GetOrderItemsAsResult(GetOrderItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrderRegulatedInfoResponse&gt; GetOrderRegulatedInfo(GetOrderRegulatedInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves regulated-item verification information for a Walmart Marketplace order,
including applicable age and identity verification requirements.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrderRegulatedInfo(new GetOrderRegulatedInfoRequest
    {
        PurchaseOrderId = "some example string",
    });
    // TODO: Handle 'response' of type GetOrderRegulatedInfoResponse
}
catch (ApiException<GetOrderRegulatedInfoError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrderRegulatedInfoAsResult(new GetOrderRegulatedInfoRequest
{
    PurchaseOrderId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrderRegulatedInfoResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderRegulatedInfoRequest](src/WalmartApIs/Requests/Orders/GetOrderRegulatedInfoRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrderRegulatedInfoResponse](src/WalmartApIs/Models/GetOrderRegulatedInfoResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderRegulatedInfoError](src/WalmartApIs/Errors/GetOrderRegulatedInfoError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrderRegulatedInfoResponse, GetOrderRegulatedInfoError&gt;&gt; GetOrderRegulatedInfoAsResult(GetOrderRegulatedInfoRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOrdersResponse&gt; GetOrders(GetOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves Walmart Marketplace orders, including order status,
fulfillment information, and order line details. You can filter
results by a single order status and use pagination to retrieve
additional orders. Use `pageSize` to control the number of orders
returned per page and `nextToken` to retrieve subsequent pages.

## Current limitations (roadmap)
## The underlying the Orders service backend does not yet support
## every filter declared below. Calls using any of the following will
## return `400 Bad Request` with `code=FILTER_NOT_SUPPORTED` and a
## human-readable `message` explaining the specific rejection. Phase
## 2 will lift these one-by-one as the underlying service adds capability.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.GetOrders(new GetOrdersRequest());
    // TODO: Handle 'response' of type GetOrdersResponse
}
catch (ApiException<GetOrdersError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.GetOrdersAsResult(new GetOrdersRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOrdersResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrdersRequest](src/WalmartApIs/Requests/Orders/GetOrdersRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOrdersResponse](src/WalmartApIs/Models/GetOrdersResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrdersError](src/WalmartApIs/Errors/GetOrdersError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOrdersResponse, GetOrdersError&gt;&gt; GetOrdersAsResult(GetOrdersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;RefundOrderLinesResponse&gt; RefundOrderLines(RefundOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Issues a seller-initiated refund for one or more order lines. Provide `refundAmount` and `refundType`
for each line, and optionally include `reason`.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.RefundOrderLines(new RefundOrderLinesOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new RefundOrderLinesRequest
        {
            OrderLines = [
                new RefundOrderLine
                {
                    LineNumber = "some example string",
                    RefundAmount = new Money(),
                    RefundType = RefundType.Return,
                },
            ],
        },
    });
    // TODO: Handle 'response' of type RefundOrderLinesResponse
}
catch (ApiException<RefundOrderLinesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.RefundOrderLinesAsResult(new RefundOrderLinesOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new RefundOrderLinesRequest
    {
        OrderLines = [
            new RefundOrderLine
            {
                LineNumber = "some example string",
                RefundAmount = new Money(),
                RefundType = RefundType.Return,
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type RefundOrderLinesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[RefundOrderLinesOperationRequest](src/WalmartApIs/Requests/Orders/RefundOrderLinesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[RefundOrderLinesResponse](src/WalmartApIs/Models/RefundOrderLinesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[RefundOrderLinesError](src/WalmartApIs/Errors/RefundOrderLinesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;RefundOrderLinesResponse, RefundOrderLinesError&gt;&gt; RefundOrderLinesAsResult(RefundOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ShipOrderLinesResponse&gt; ShipOrderLines(ShipOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms shipment of the specified order lines in a Walmart Marketplace order, including carrier, tracking number, and shipment date. Returns the purchase order ID and the timestamp when the shipment was recorded.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.ShipOrderLines(new ShipOrderLinesOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new ShipOrderLinesRequest
        {
            OrderLines = [
                new ShipOrderLine
                {
                    LineNumber = "some example string",
                    TrackingInfo = new TrackingInfo
                    {
                        Carrier = Carrier.Ups,
                        TrackingNumber = "some example string",
                        ShippedDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                    },
                },
            ],
        },
    });
    // TODO: Handle 'response' of type ShipOrderLinesResponse
}
catch (ApiException<ShipOrderLinesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.ShipOrderLinesAsResult(new ShipOrderLinesOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new ShipOrderLinesRequest
    {
        OrderLines = [
            new ShipOrderLine
            {
                LineNumber = "some example string",
                TrackingInfo = new TrackingInfo
                {
                    Carrier = Carrier.Ups,
                    TrackingNumber = "some example string",
                    ShippedDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                },
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ShipOrderLinesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ShipOrderLinesOperationRequest](src/WalmartApIs/Requests/Orders/ShipOrderLinesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ShipOrderLinesResponse](src/WalmartApIs/Models/ShipOrderLinesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ShipOrderLinesError](src/WalmartApIs/Errors/ShipOrderLinesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ShipOrderLinesResponse, ShipOrderLinesError&gt;&gt; ShipOrderLinesAsResult(ShipOrderLinesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;MultiPackageShipResponse&gt; ShipOrderMultiPackage(ShipOrderMultiPackageRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms shipment of a Walmart Marketplace order across multiple
packages and returns the shipment confirmation, including the
number of packages accepted.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.ShipOrderMultiPackage(new ShipOrderMultiPackageRequest
    {
        PurchaseOrderId = "some example string",
        Body = new MultiPackageShipRequest
        {
            Packages = [
                new ShipPackage
                {
                    TrackingInfo = new TrackingInfo
                    {
                        Carrier = Carrier.Ups,
                        TrackingNumber = "some example string",
                        ShippedDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                    },
                    Lines = [new ShipPackageLine { LineNumber = "some example string" }],
                },
            ],
        },
    });
    // TODO: Handle 'response' of type MultiPackageShipResponse
}
catch (ApiException<ShipOrderMultiPackageError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.ShipOrderMultiPackageAsResult(new ShipOrderMultiPackageRequest
{
    PurchaseOrderId = "some example string",
    Body = new MultiPackageShipRequest
    {
        Packages = [
            new ShipPackage
            {
                TrackingInfo = new TrackingInfo
                {
                    Carrier = Carrier.Ups,
                    TrackingNumber = "some example string",
                    ShippedDate = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                },
                Lines = [new ShipPackageLine { LineNumber = "some example string" }],
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type MultiPackageShipResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ShipOrderMultiPackageRequest](src/WalmartApIs/Requests/Orders/ShipOrderMultiPackageRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[MultiPackageShipResponse](src/WalmartApIs/Models/MultiPackageShipResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ShipOrderMultiPackageError](src/WalmartApIs/Errors/ShipOrderMultiPackageError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;MultiPackageShipResponse, ShipOrderMultiPackageError&gt;&gt; ShipOrderMultiPackageAsResult(ShipOrderMultiPackageRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateShipmentStatusResponse&gt; UpdateShipmentStatus(UpdateShipmentStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the shipment status of specified order lines in a Walmart
  Marketplace order, including pickup and in-transit milestones.
  Use the delivery operation to record completed deliveries.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.UpdateShipmentStatus(new UpdateShipmentStatusOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new UpdateShipmentStatusRequest
        {
            ShipmentStatus = ShipmentStatusOrders.ReadyForPickup,
            OrderLines = [new UpdateShipmentStatusLine { LineNumber = "some example string" }],
        },
    });
    // TODO: Handle 'response' of type UpdateShipmentStatusResponse
}
catch (ApiException<UpdateShipmentStatusError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.UpdateShipmentStatusAsResult(new UpdateShipmentStatusOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new UpdateShipmentStatusRequest
    {
        ShipmentStatus = ShipmentStatusOrders.ReadyForPickup,
        OrderLines = [new UpdateShipmentStatusLine { LineNumber = "some example string" }],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateShipmentStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateShipmentStatusOperationRequest](src/WalmartApIs/Requests/Orders/UpdateShipmentStatusOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateShipmentStatusResponse](src/WalmartApIs/Models/UpdateShipmentStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateShipmentStatusError](src/WalmartApIs/Errors/UpdateShipmentStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateShipmentStatusResponse, UpdateShipmentStatusError&gt;&gt; UpdateShipmentStatusAsResult(UpdateShipmentStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateVerificationStatusResponse&gt; UpdateVerificationStatus(UpdateVerificationStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Records the outcome of buyer identity or age verification at delivery
for a regulated Walmart Marketplace order. The verification status
indicates whether the buyer's identity was successfully verified or rejected.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Orders.UpdateVerificationStatus(new UpdateVerificationStatusOperationRequest
    {
        PurchaseOrderId = "some example string",
        Body = new UpdateVerificationStatusRequest { VerificationStatus = VerificationStatus.Approved },
    });
    // TODO: Handle 'response' of type UpdateVerificationStatusResponse
}
catch (ApiException<UpdateVerificationStatusError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Orders.UpdateVerificationStatusAsResult(new UpdateVerificationStatusOperationRequest
{
    PurchaseOrderId = "some example string",
    Body = new UpdateVerificationStatusRequest { VerificationStatus = VerificationStatus.Approved },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateVerificationStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateVerificationStatusOperationRequest](src/WalmartApIs/Requests/Orders/UpdateVerificationStatusOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateVerificationStatusResponse](src/WalmartApIs/Models/UpdateVerificationStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateVerificationStatusError](src/WalmartApIs/Errors/UpdateVerificationStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateVerificationStatusResponse, UpdateVerificationStatusError&gt;&gt; UpdateVerificationStatusAsResult(UpdateVerificationStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Payouts

> Source: [Payouts](src/WalmartApIs/Api/Payouts.cs)

<details>
<summary><code>Task&lt;PayoutStatusResponse&gt; ConfigureAutoPayout(ConfigureAutoPayoutOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables or disables automatic scheduled payouts for the authenticated seller.
When enabled, payouts are triggered automatically on the standard settlement
cadence. Returns updated payout status. Requires disbursements:write scope.

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for
writing auto-payout configuration. Kept in the spec for SDK/client parity
and contract completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Payouts.ConfigureAutoPayout(new ConfigureAutoPayoutOperationRequest
    {
        Body = new ConfigureAutoPayoutRequest { Enabled = true },
    });
    // TODO: Handle 'response' of type PayoutStatusResponse
}
catch (ApiException<ConfigureAutoPayoutError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Payouts.ConfigureAutoPayoutAsResult(new ConfigureAutoPayoutOperationRequest
{
    Body = new ConfigureAutoPayoutRequest { Enabled = true },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type PayoutStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfigureAutoPayoutOperationRequest](src/WalmartApIs/Requests/Payouts/ConfigureAutoPayoutOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[PayoutStatusResponse](src/WalmartApIs/Models/PayoutStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfigureAutoPayoutError](src/WalmartApIs/Errors/ConfigureAutoPayoutError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;PayoutStatusResponse, ConfigureAutoPayoutError&gt;&gt; ConfigureAutoPayoutAsResult(ConfigureAutoPayoutOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;AnnualStatementOptsResponse&gt; GetAnnualStatementOpts(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns whether the authenticated seller is opted in to annual statement
generation and the current statement year. Delegates to GMPPaymentsPlatform
GET /annualStatementOpts/{partnerId}.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Payouts.GetAnnualStatementOpts();
    // TODO: Handle 'response' of type AnnualStatementOptsResponse
}
catch (ApiException<GetAnnualStatementOptsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Payouts.GetAnnualStatementOptsAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type AnnualStatementOptsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[AnnualStatementOptsResponse](src/WalmartApIs/Models/AnnualStatementOptsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetAnnualStatementOptsError](src/WalmartApIs/Errors/GetAnnualStatementOptsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;AnnualStatementOptsResponse, GetAnnualStatementOptsError&gt;&gt; GetAnnualStatementOptsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;FasterPayoutEligibilityResponse&gt; GetFasterPayoutEligibility(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns whether the authenticated seller is eligible for an on-demand
faster payout, along with the approved amount and any ineligibility reason.
Delegates to GMPPaymentsPlatform GET /fasterPayout/eligibility/{partnerId}.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Payouts.GetFasterPayoutEligibility();
    // TODO: Handle 'response' of type FasterPayoutEligibilityResponse
}
catch (ApiException<GetFasterPayoutEligibilityError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Payouts.GetFasterPayoutEligibilityAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type FasterPayoutEligibilityResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[FasterPayoutEligibilityResponse](src/WalmartApIs/Models/FasterPayoutEligibilityResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetFasterPayoutEligibilityError](src/WalmartApIs/Errors/GetFasterPayoutEligibilityError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;FasterPayoutEligibilityResponse, GetFasterPayoutEligibilityError&gt;&gt; GetFasterPayoutEligibilityAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;PayoutStatusResponse&gt; GetPaymentStatus(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current payout status for the authenticated seller, including
scheduled payout date, amount, and lifecycle state (Pending, Processing,
Completed, Failed, OnHold). Delegates to GMPPaymentsPlatform.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Payouts.GetPaymentStatus();
    // TODO: Handle 'response' of type PayoutStatusResponse
}
catch (ApiException<GetPaymentStatusError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Payouts.GetPaymentStatusAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type PayoutStatusResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[PayoutStatusResponse](src/WalmartApIs/Models/PayoutStatusResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetPaymentStatusError](src/WalmartApIs/Errors/GetPaymentStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;PayoutStatusResponse, GetPaymentStatusError&gt;&gt; GetPaymentStatusAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;InitiatePayoutResponse&gt; InitiateFasterPayout(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Triggers an immediate on-demand payout for the authenticated seller,
bypassing the standard settlement schedule. Returns the payout ID and
initial status. Requires disbursements:write scope.

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for
initiating a payout on demand. Kept in the spec for SDK/client parity
and contract completeness; always returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Payouts.InitiateFasterPayout();
    // TODO: Handle 'response' of type InitiatePayoutResponse
}
catch (ApiException<InitiateFasterPayoutError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Payouts.InitiateFasterPayoutAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type InitiatePayoutResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[InitiatePayoutResponse](src/WalmartApIs/Models/InitiatePayoutResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[InitiateFasterPayoutError](src/WalmartApIs/Errors/InitiateFasterPayoutError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;InitiatePayoutResponse, InitiateFasterPayoutError&gt;&gt; InitiateFasterPayoutAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ProductTypeDefinitions

> Source: [ProductTypeDefinitions](src/WalmartApIs/Api/ProductTypeDefinitions.cs)

<details>
<summary><code>Task&lt;ProductTypeDefinition&gt; GetDefinitionsProductType(GetDefinitionsProductTypeRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the attribute JSON Schema for one product type. Validates the product type exists against the live taxonomy (404 otherwise).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductTypeDefinitions.GetDefinitionsProductType(new GetDefinitionsProductTypeRequest
    {
        ProductType = "some example string",
    });
    // TODO: Handle 'response' of type ProductTypeDefinition
}
catch (ApiException<GetDefinitionsProductTypeError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductTypeDefinitions.GetDefinitionsProductTypeAsResult(new GetDefinitionsProductTypeRequest
{
    ProductType = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ProductTypeDefinition
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetDefinitionsProductTypeRequest](src/WalmartApIs/Requests/ProductTypeDefinitions/GetDefinitionsProductTypeRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ProductTypeDefinition](src/WalmartApIs/Models/ProductTypeDefinition.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetDefinitionsProductTypeError](src/WalmartApIs/Errors/GetDefinitionsProductTypeError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ProductTypeDefinition, GetDefinitionsProductTypeError&gt;&gt; GetDefinitionsProductTypeAsResult(GetDefinitionsProductTypeRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Taxonomy&gt; GetTaxonomy(GetTaxonomyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the category -> product-type-group -> product-type hierarchy, or the subset under one category when `category` is supplied.

**Consolidation.** Replaces four V3 operations with one V4 endpoint: `items.getTaxonomyResponse`, `utilities.getTaxonomyResponse` (duplicate full-tree reads), `utilities.getDepartmentList` (call this with no `category`), and `utilities.getCategories` (call this with `category` set to the department/category name — the taxonomy has no separate numeric department id, so the name is the identifier).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductTypeDefinitions.GetTaxonomy(new GetTaxonomyRequest());
    // TODO: Handle 'response' of type Taxonomy
}
catch (ApiException<GetTaxonomyError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductTypeDefinitions.GetTaxonomyAsResult(new GetTaxonomyRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Taxonomy
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetTaxonomyRequest](src/WalmartApIs/Requests/ProductTypeDefinitions/GetTaxonomyRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Taxonomy](src/WalmartApIs/Models/Taxonomy.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetTaxonomyError](src/WalmartApIs/Errors/GetTaxonomyError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Taxonomy, GetTaxonomyError&gt;&gt; GetTaxonomyAsResult(GetTaxonomyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ProductTypeList&gt; SearchDefinitionsProductTypes(SearchDefinitionsProductTypesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists product types from the Walmart Item Classification taxonomy, optionally narrowed by `keywords` (substring search) or `itemName` (model-backed product-type recommendation for a free-text title).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductTypeDefinitions.SearchDefinitionsProductTypes(
        new SearchDefinitionsProductTypesRequest());
    // TODO: Handle 'response' of type ProductTypeList
}
catch (ApiException<SearchDefinitionsProductTypesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductTypeDefinitions.SearchDefinitionsProductTypesAsResult(
    new SearchDefinitionsProductTypesRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ProductTypeList
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SearchDefinitionsProductTypesRequest](src/WalmartApIs/Requests/ProductTypeDefinitions/SearchDefinitionsProductTypesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ProductTypeList](src/WalmartApIs/Models/ProductTypeList.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SearchDefinitionsProductTypesError](src/WalmartApIs/Errors/SearchDefinitionsProductTypesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ProductTypeList, SearchDefinitionsProductTypesError&gt;&gt; SearchDefinitionsProductTypesAsResult(SearchDefinitionsProductTypesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Reconciliation

> Source: [Reconciliation](src/WalmartApIs/Api/Reconciliation.cs)

<details>
<summary><code>Task&lt;ReportAvailabilityResponse&gt; CheckDownloadReportByPeriod(CheckDownloadReportByPeriodRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks which reconciliation report versions (legacy, v1/WFS) are available
for a given partner and date. Delegates to mp-payment-reporting
GET /v3/report/reconreport/reconReportAvailability.
Note: the upstream date param is named `date` (not `reportDate`).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reconciliation.CheckDownloadReportByPeriod(new CheckDownloadReportByPeriodRequest
    {
        PartnerId = "some example string",
        Date = DateTimeOffset.Parse("2024-01-15T00:00:00Z"),
    });
    // TODO: Handle 'response' of type ReportAvailabilityResponse
}
catch (ApiException<CheckDownloadReportByPeriodError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reconciliation.CheckDownloadReportByPeriodAsResult(new CheckDownloadReportByPeriodRequest
{
    PartnerId = "some example string",
    Date = DateTimeOffset.Parse("2024-01-15T00:00:00Z"),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ReportAvailabilityResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CheckDownloadReportByPeriodRequest](src/WalmartApIs/Requests/Reconciliation/CheckDownloadReportByPeriodRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ReportAvailabilityResponse](src/WalmartApIs/Models/ReportAvailabilityResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CheckDownloadReportByPeriodError](src/WalmartApIs/Errors/CheckDownloadReportByPeriodError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ReportAvailabilityResponse, CheckDownloadReportByPeriodError&gt;&gt; CheckDownloadReportByPeriodAsResult(CheckDownloadReportByPeriodRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;BinaryContent&gt; DownloadReconciliationReport(DownloadReconciliationReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads a reconciliation report ZIP for the given partner and date.
Delegates to mp-payment-reporting GET /v1/mt/report/reconreport/reconFile (Azure MT storage).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reconciliation.DownloadReconciliationReport(new DownloadReconciliationReportRequest
    {
        ReconciliationReportId = "some example string",
        PartnerId = "some example string",
    });
    // TODO: Handle 'response' of type BinaryContent
}
catch (ApiException<DownloadReconciliationReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reconciliation.DownloadReconciliationReportAsResult(new DownloadReconciliationReportRequest
{
    ReconciliationReportId = "some example string",
    PartnerId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type BinaryContent
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DownloadReconciliationReportRequest](src/WalmartApIs/Requests/Reconciliation/DownloadReconciliationReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>BinaryContent</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DownloadReconciliationReportError](src/WalmartApIs/Errors/DownloadReconciliationReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;BinaryContent, DownloadReconciliationReportError&gt;&gt; DownloadReconciliationReportAsResult(DownloadReconciliationReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ReportAvailabilityResponse&gt; ListReconciliationDates(ListReconciliationDatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the set of available reconciliation report dates for a partner.
Delegates to mp-payment-reporting GET /v3/report/reconreport/availableReconFiles.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reconciliation.ListReconciliationDates(new ListReconciliationDatesRequest
    {
        PartnerId = "some example string",
    });
    // TODO: Handle 'response' of type ReportAvailabilityResponse
}
catch (ApiException<ListReconciliationDatesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reconciliation.ListReconciliationDatesAsResult(new ListReconciliationDatesRequest
{
    PartnerId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ReportAvailabilityResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListReconciliationDatesRequest](src/WalmartApIs/Requests/Reconciliation/ListReconciliationDatesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ReportAvailabilityResponse](src/WalmartApIs/Models/ReportAvailabilityResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListReconciliationDatesError](src/WalmartApIs/Errors/ListReconciliationDatesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ReportAvailabilityResponse, ListReconciliationDatesError&gt;&gt; ListReconciliationDatesAsResult(ListReconciliationDatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ReportSchedules

> Source: [ReportSchedules](src/WalmartApIs/Api/ReportSchedules.cs)

<details>
<summary><code>Task&lt;CancelReportScheduleResponse&gt; CancelReportSchedule(CancelReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ReportSchedules.CancelReportSchedule(new CancelReportScheduleRequest
    {
        ScheduleId = "some example string",
    });
    // TODO: Handle 'response' of type CancelReportScheduleResponse
}
catch (ApiException<CancelReportScheduleError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ReportSchedules.CancelReportScheduleAsResult(new CancelReportScheduleRequest
{
    ScheduleId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelReportScheduleResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelReportScheduleRequest](src/WalmartApIs/Requests/ReportSchedules/CancelReportScheduleRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelReportScheduleResponse](src/WalmartApIs/Models/CancelReportScheduleResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelReportScheduleError](src/WalmartApIs/Errors/CancelReportScheduleError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelReportScheduleResponse, CancelReportScheduleError&gt;&gt; CancelReportScheduleAsResult(CancelReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateReportScheduleResponse&gt; CreateReportSchedule(CreateReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ReportSchedules.CreateReportSchedule(new CreateReportScheduleRequest
    {
        Body = new CreateReportScheduleSpecification
        {
            ReportType = "some example string",
            Period = PeriodCreateReportScheduleSpecification.Pt5M,
        },
    });
    // TODO: Handle 'response' of type CreateReportScheduleResponse
}
catch (ApiException<CreateReportScheduleError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ReportSchedules.CreateReportScheduleAsResult(new CreateReportScheduleRequest
{
    Body = new CreateReportScheduleSpecification
    {
        ReportType = "some example string",
        Period = PeriodCreateReportScheduleSpecification.Pt5M,
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateReportScheduleResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateReportScheduleRequest](src/WalmartApIs/Requests/ReportSchedules/CreateReportScheduleRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateReportScheduleResponse](src/WalmartApIs/Models/CreateReportScheduleResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateReportScheduleError](src/WalmartApIs/Errors/CreateReportScheduleError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateReportScheduleResponse, CreateReportScheduleError&gt;&gt; CreateReportScheduleAsResult(CreateReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ReportSchedule&gt; GetReportSchedule(GetReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ReportSchedules.GetReportSchedule(new GetReportScheduleRequest
    {
        ScheduleId = "some example string",
    });
    // TODO: Handle 'response' of type ReportSchedule
}
catch (ApiException<GetReportScheduleError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ReportSchedules.GetReportScheduleAsResult(new GetReportScheduleRequest
{
    ScheduleId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ReportSchedule
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetReportScheduleRequest](src/WalmartApIs/Requests/ReportSchedules/GetReportScheduleRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ReportSchedule](src/WalmartApIs/Models/ReportSchedule.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetReportScheduleError](src/WalmartApIs/Errors/GetReportScheduleError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ReportSchedule, GetReportScheduleError&gt;&gt; GetReportScheduleAsResult(GetReportScheduleRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetReportSchedulesResponse&gt; GetReportSchedules(GetReportSchedulesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ReportSchedules.GetReportSchedules(new GetReportSchedulesRequest());
    // TODO: Handle 'response' of type GetReportSchedulesResponse
}
catch (ApiException<GetReportSchedulesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ReportSchedules.GetReportSchedulesAsResult(new GetReportSchedulesRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetReportSchedulesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetReportSchedulesRequest](src/WalmartApIs/Requests/ReportSchedules/GetReportSchedulesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetReportSchedulesResponse](src/WalmartApIs/Models/GetReportSchedulesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetReportSchedulesError](src/WalmartApIs/Errors/GetReportSchedulesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetReportSchedulesResponse, GetReportSchedulesError&gt;&gt; GetReportSchedulesAsResult(GetReportSchedulesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Reports

> Source: [Reports](src/WalmartApIs/Api/Reports.cs)

<details>
<summary><code>Task&lt;CancelReportResponse&gt; CancelReport(CancelReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.CancelReport(new CancelReportRequest { ReportId = "some example string" });
    // TODO: Handle 'response' of type CancelReportResponse
}
catch (ApiException<CancelReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.CancelReportAsResult(new CancelReportRequest { ReportId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelReportResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelReportRequest](src/WalmartApIs/Requests/Reports/CancelReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelReportResponse](src/WalmartApIs/Models/CancelReportResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelReportError](src/WalmartApIs/Errors/CancelReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelReportResponse, CancelReportError&gt;&gt; CancelReportAsResult(CancelReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateReportResponse&gt; CreateReport(CreateReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a report request. Poll `GET /v4/reports/{report-id}` for status.
The report type taxonomy for financial reports is not yet finalized.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.CreateReport(new CreateReportRequest
    {
        Body = new CreateReportSpecification { ReportType = ReportType.Item },
    });
    // TODO: Handle 'response' of type CreateReportResponse
}
catch (ApiException<CreateReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.CreateReportAsResult(new CreateReportRequest
{
    Body = new CreateReportSpecification { ReportType = ReportType.Item },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateReportResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateReportRequest](src/WalmartApIs/Requests/Reports/CreateReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateReportResponse](src/WalmartApIs/Models/CreateReportResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateReportError](src/WalmartApIs/Errors/CreateReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateReportResponse, CreateReportError&gt;&gt; CreateReportAsResult(CreateReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;BinaryContent&gt; DownloadNewReport(DownloadNewReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the current-format settlement summary report ZIP.
Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/reconFile (Swift v1 storage).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.DownloadNewReport(new DownloadNewReportRequest
    {
        SummaryReportId = "some example string",
        PartnerId = "some example string",
    });
    // TODO: Handle 'response' of type BinaryContent
}
catch (ApiException<DownloadNewReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.DownloadNewReportAsResult(new DownloadNewReportRequest
{
    SummaryReportId = "some example string",
    PartnerId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type BinaryContent
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DownloadNewReportRequest](src/WalmartApIs/Requests/Reports/DownloadNewReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>BinaryContent</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DownloadNewReportError](src/WalmartApIs/Errors/DownloadNewReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;BinaryContent, DownloadNewReportError&gt;&gt; DownloadNewReportAsResult(DownloadNewReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;BinaryContent&gt; DownloadOldReport(DownloadOldReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the legacy-format settlement summary report ZIP.
Delegates to mp-payment-reporting GET /v3/report/reconreport/reconFile (legacy Swift storage).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.DownloadOldReport(new DownloadOldReportRequest
    {
        SummaryReportId = "some example string",
        PartnerId = "some example string",
    });
    // TODO: Handle 'response' of type BinaryContent
}
catch (ApiException<DownloadOldReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.DownloadOldReportAsResult(new DownloadOldReportRequest
{
    SummaryReportId = "some example string",
    PartnerId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type BinaryContent
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DownloadOldReportRequest](src/WalmartApIs/Requests/Reports/DownloadOldReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>BinaryContent</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DownloadOldReportError](src/WalmartApIs/Errors/DownloadOldReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;BinaryContent, DownloadOldReportError&gt;&gt; DownloadOldReportAsResult(DownloadOldReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Report&gt; GetReport(GetReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.GetReport(new GetReportRequest { ReportId = "some example string" });
    // TODO: Handle 'response' of type Report
}
catch (ApiException<GetReportError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.GetReportAsResult(new GetReportRequest { ReportId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Report
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetReportRequest](src/WalmartApIs/Requests/Reports/GetReportRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Report](src/WalmartApIs/Models/Report.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetReportError](src/WalmartApIs/Errors/GetReportError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Report, GetReportError&gt;&gt; GetReportAsResult(GetReportRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ReportDocument&gt; GetReportDocument(GetReportDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a pre-signed URL for downloading the completed report.
Do not log the pre-signed URL.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.GetReportDocument(new GetReportDocumentRequest
    {
        DocumentId = "some example string",
    });
    // TODO: Handle 'response' of type ReportDocument
}
catch (ApiException<GetReportDocumentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.GetReportDocumentAsResult(new GetReportDocumentRequest
{
    DocumentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ReportDocument
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetReportDocumentRequest](src/WalmartApIs/Requests/Reports/GetReportDocumentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ReportDocument](src/WalmartApIs/Models/ReportDocument.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetReportDocumentError](src/WalmartApIs/Errors/GetReportDocumentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ReportDocument, GetReportDocumentError&gt;&gt; GetReportDocumentAsResult(GetReportDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetReportsResponse&gt; GetReports(GetReportsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Reports.GetReports(new GetReportsRequest());
    // TODO: Handle 'response' of type GetReportsResponse
}
catch (ApiException<GetReportsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Reports.GetReportsAsResult(new GetReportsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetReportsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetReportsRequest](src/WalmartApIs/Requests/Reports/GetReportsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetReportsResponse](src/WalmartApIs/Models/GetReportsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetReportsError](src/WalmartApIs/Errors/GetReportsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetReportsResponse, GetReportsError&gt;&gt; GetReportsAsResult(GetReportsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Sellers

> Source: [Sellers](src/WalmartApIs/Api/Sellers.cs)

<details>
<summary><code>Task&lt;SellerAccount&gt; GetAccount(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the authenticated seller's account information including
business name, email, account status, and seller type.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Sellers.GetAccount();
    // TODO: Handle 'response' of type SellerAccount
}
catch (ApiException<GetAccountError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Sellers.GetAccountAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SellerAccount
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SellerAccount](src/WalmartApIs/Models/SellerAccount.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetAccountError](src/WalmartApIs/Errors/GetAccountError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SellerAccount, GetAccountError&gt;&gt; GetAccountAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetMarketplaceParticipationsResponse&gt; GetMarketplaceParticipations(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of marketplaces the authenticated seller participates in
(e.g. Walmart US, Walmart Canada, Walmart Mexico).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Sellers.GetMarketplaceParticipations();
    // TODO: Handle 'response' of type GetMarketplaceParticipationsResponse
}
catch (ApiException<GetMarketplaceParticipationsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Sellers.GetMarketplaceParticipationsAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetMarketplaceParticipationsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetMarketplaceParticipationsResponse](src/WalmartApIs/Models/GetMarketplaceParticipationsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetMarketplaceParticipationsError](src/WalmartApIs/Errors/GetMarketplaceParticipationsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetMarketplaceParticipationsResponse, GetMarketplaceParticipationsError&gt;&gt; GetMarketplaceParticipationsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Settlement

> Source: [Settlement](src/WalmartApIs/Api/Settlement.cs)

<details>
<summary><code>Task&lt;SettlementDetailsResponse&gt; ListSettlementDetails(ListSettlementDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns paginated settlement transaction detail for the given partner and report date.
Contains PII (purchase order IDs). Delegates to mp-payment-reporting
GET /v3/report/reconreport/v1/getJson with offset-based pagination.
nextToken is a Base64-encoded offset into the report file.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Settlement.ListSettlementDetails(new ListSettlementDetailsRequest
    {
        PartnerId = "some example string",
        ReportDate = "some example string",
    });
    // TODO: Handle 'response' of type SettlementDetailsResponse
}
catch (ApiException<ListSettlementDetailsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Settlement.ListSettlementDetailsAsResult(new ListSettlementDetailsRequest
{
    PartnerId = "some example string",
    ReportDate = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SettlementDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListSettlementDetailsRequest](src/WalmartApIs/Requests/Settlement/ListSettlementDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SettlementDetailsResponse](src/WalmartApIs/Models/SettlementDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListSettlementDetailsError](src/WalmartApIs/Errors/ListSettlementDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SettlementDetailsResponse, ListSettlementDetailsError&gt;&gt; ListSettlementDetailsAsResult(ListSettlementDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;SettlementPeriodsResponse&gt; ListSettlementPeriods(ListSettlementPeriodsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns available settlement period dates for the authenticated seller.
Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/availableReconFiles.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Settlement.ListSettlementPeriods(new ListSettlementPeriodsRequest());
    // TODO: Handle 'response' of type SettlementPeriodsResponse
}
catch (ApiException<ListSettlementPeriodsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Settlement.ListSettlementPeriodsAsResult(new ListSettlementPeriodsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SettlementPeriodsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListSettlementPeriodsRequest](src/WalmartApIs/Requests/Settlement/ListSettlementPeriodsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SettlementPeriodsResponse](src/WalmartApIs/Models/SettlementPeriodsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListSettlementPeriodsError](src/WalmartApIs/Errors/ListSettlementPeriodsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SettlementPeriodsResponse, ListSettlementPeriodsError&gt;&gt; ListSettlementPeriodsAsResult(ListSettlementPeriodsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;TransactionSearchResponse&gt; SearchTransactions(SearchTransactionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of payment transactions for the authenticated seller
filtered by optional date range. Contains PII (purchase order IDs).

**Status: not supported** — no GMPPaymentsPlatform endpoint exists for a
general date-ranged transaction search across all transaction types.
Kept in the spec for SDK/client parity and contract completeness, including the SP-API `listTransactions` alias above; always
returns 501.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Settlement.SearchTransactions(new SearchTransactionsRequest());
    // TODO: Handle 'response' of type TransactionSearchResponse
}
catch (ApiException<SearchTransactionsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Settlement.SearchTransactionsAsResult(new SearchTransactionsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type TransactionSearchResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SearchTransactionsRequest](src/WalmartApIs/Requests/Settlement/SearchTransactionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[TransactionSearchResponse](src/WalmartApIs/Models/TransactionSearchResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SearchTransactionsError](src/WalmartApIs/Errors/SearchTransactionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;TransactionSearchResponse, SearchTransactionsError&gt;&gt; SearchTransactionsAsResult(SearchTransactionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ShippingTemplateApi

> Source: [ShippingTemplateApi](src/WalmartApIs/Api/ShippingTemplateApi.cs)

<details>
<summary><code>Task&lt;ShippingTemplate&gt; CreateShippingTemplate(CreateShippingTemplateOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new shipping template for the seller and returns the
created template, including its generated `shippingTemplateId`.
`type: DEFAULT` is rejected with 400 -- DEFAULT templates are
system-created, not seller-created.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ShippingTemplateApi.CreateShippingTemplate(new CreateShippingTemplateOperationRequest
    {
        Body = new CreateShippingTemplateRequest
        {
            Name = "Template trial 23234",
            Type = "CUSTOM",
            RateModelType = "PER_SHIPMENT_PRICING",
            Status = "ACTIVE",
            ShippingMethods = [
                new ShippingMethodRequest
                {
                    ShipMethod = "VALUE",
                    Status = "ACTIVE",
                    Configurations = [
                        new ShippingConfigurationRequest
                        {
                            Regions = [new RegionRequest { RegionCode = "C", RegionName = "48 State" }],
                            AddressTypes = ["STREET"],
                            TransitTime = 6,
                            PerShippingCharge = new PerShippingChargeRequest
                            {
                                UnitOfMeasure = "LB",
                                ShippingAndHandling = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                                ChargePerWeight = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                            },
                        },
                        new ShippingConfigurationRequest
                        {
                            Regions = [new RegionRequest { RegionCode = "H", RegionName = "AK and HI" }],
                            AddressTypes = ["STREET"],
                            TransitTime = 6,
                            PerShippingCharge = new PerShippingChargeRequest
                            {
                                UnitOfMeasure = "LB",
                                ShippingAndHandling = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                                ChargePerWeight = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                            },
                        },
                    ],
                },
            ],
        },
    });
    // TODO: Handle 'response' of type ShippingTemplate
}
catch (ApiException<CreateShippingTemplateError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ShippingTemplateApi.CreateShippingTemplateAsResult(new CreateShippingTemplateOperationRequest
{
    Body = new CreateShippingTemplateRequest
    {
        Name = "Template trial 23234",
        Type = "CUSTOM",
        RateModelType = "PER_SHIPMENT_PRICING",
        Status = "ACTIVE",
        ShippingMethods = [
            new ShippingMethodRequest
            {
                ShipMethod = "VALUE",
                Status = "ACTIVE",
                Configurations = [
                    new ShippingConfigurationRequest
                    {
                        Regions = [new RegionRequest { RegionCode = "C", RegionName = "48 State" }],
                        AddressTypes = ["STREET"],
                        TransitTime = 6,
                        PerShippingCharge = new PerShippingChargeRequest
                        {
                            UnitOfMeasure = "LB",
                            ShippingAndHandling = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                            ChargePerWeight = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                        },
                    },
                    new ShippingConfigurationRequest
                    {
                        Regions = [new RegionRequest { RegionCode = "H", RegionName = "AK and HI" }],
                        AddressTypes = ["STREET"],
                        TransitTime = 6,
                        PerShippingCharge = new PerShippingChargeRequest
                        {
                            UnitOfMeasure = "LB",
                            ShippingAndHandling = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                            ChargePerWeight = new MoneyRequest { Amount = "0", CurrencyCode = "USD" },
                        },
                    },
                ],
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ShippingTemplate
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateShippingTemplateOperationRequest](src/WalmartApIs/Requests/ShippingTemplateApi/CreateShippingTemplateOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ShippingTemplate](src/WalmartApIs/Models/ShippingTemplate.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateShippingTemplateError](src/WalmartApIs/Errors/CreateShippingTemplateError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ShippingTemplate, CreateShippingTemplateError&gt;&gt; CreateShippingTemplateAsResult(CreateShippingTemplateOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task DeleteShippingTemplate(DeleteShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the shipping template identified by `shipping-template-id`.
Returns 204 on success with no body. AFS echoes the deleted `id`;
the facade drops it. On error, returns the standard error envelope.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.ShippingTemplateApi.DeleteShippingTemplate(new DeleteShippingTemplateRequest
    {
        ShippingTemplateId = "428871066991362049",
    });
}
catch (ApiException<DeleteShippingTemplateError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ShippingTemplateApi.DeleteShippingTemplateAsResult(new DeleteShippingTemplateRequest
{
    ShippingTemplateId = "428871066991362049",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DeleteShippingTemplateRequest](src/WalmartApIs/Requests/ShippingTemplateApi/DeleteShippingTemplateRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DeleteShippingTemplateError](src/WalmartApIs/Errors/DeleteShippingTemplateError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, DeleteShippingTemplateError&gt;&gt; DeleteShippingTemplateAsResult(DeleteShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ShippingTemplate&gt; GetShippingTemplateById(GetShippingTemplateByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the shipping template identified by `shipping-template-id`.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ShippingTemplateApi.GetShippingTemplateById(new GetShippingTemplateByIdRequest
    {
        ShippingTemplateId = "2024061999000006586",
    });
    // TODO: Handle 'response' of type ShippingTemplate
}
catch (ApiException<GetShippingTemplateByIdError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ShippingTemplateApi.GetShippingTemplateByIdAsResult(new GetShippingTemplateByIdRequest
{
    ShippingTemplateId = "2024061999000006586",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ShippingTemplate
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShippingTemplateByIdRequest](src/WalmartApIs/Requests/ShippingTemplateApi/GetShippingTemplateByIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ShippingTemplate](src/WalmartApIs/Models/ShippingTemplate.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShippingTemplateByIdError](src/WalmartApIs/Errors/GetShippingTemplateByIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ShippingTemplate, GetShippingTemplateByIdError&gt;&gt; GetShippingTemplateByIdAsResult(GetShippingTemplateByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListShippingTemplatesResponse&gt; ListShippingTemplates(ListShippingTemplatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the shipping templates registered to the seller, one page at
a time (V3 parity: `getAllShippingTemplates`).

Results use cursor pagination. Pass `payload.nextToken` from a
response as the `nextToken` query parameter on the next request to
fetch the following page. When `payload.nextToken` is absent, there
are no more pages. Tokens are opaque to clients.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ShippingTemplateApi.ListShippingTemplates(new ListShippingTemplatesRequest());
    // TODO: Handle 'response' of type ListShippingTemplatesResponse
}
catch (ApiException<ListShippingTemplatesError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ShippingTemplateApi.ListShippingTemplatesAsResult(new ListShippingTemplatesRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListShippingTemplatesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListShippingTemplatesRequest](src/WalmartApIs/Requests/ShippingTemplateApi/ListShippingTemplatesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListShippingTemplatesResponse](src/WalmartApIs/Models/ListShippingTemplatesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListShippingTemplatesError](src/WalmartApIs/Errors/ListShippingTemplatesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListShippingTemplatesResponse, ListShippingTemplatesError&gt;&gt; ListShippingTemplatesAsResult(ListShippingTemplatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task UpdateShippingTemplate(UpdateShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the shipping template identified by `shipping-template-id`.
Unlike create, this also accepts a DEFAULT template: sellers may modify
a system-created DEFAULT template.
The request body replaces the template: send the complete template,
including every ship method and configuration to keep. The template
ID is taken from the path; AFS carries it in the mutation input, and
the facade sets it. Returns 204 on success with no body. On error,
returns the standard error envelope.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.ShippingTemplateApi.UpdateShippingTemplate(new UpdateShippingTemplateRequest
    {
        ShippingTemplateId = "334225920760668161",
        Body = new CreateShippingTemplateRequest
        {
            Name = "some example string",
            Type = "some example string",
            RateModelType = "some example string",
            Status = "some example string",
            ShippingMethods = [
                new ShippingMethodRequest
                {
                    ShipMethod = "some example string",
                    Status = "some example string",
                    Configurations = [
                        new ShippingConfigurationRequest
                        {
                            Regions = [new RegionRequest { RegionCode = "some example string" }],
                            AddressTypes = ["some example string"],
                            TransitTime = 1,
                        },
                    ],
                },
            ],
        },
    });
}
catch (ApiException<UpdateShippingTemplateError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ShippingTemplateApi.UpdateShippingTemplateAsResult(new UpdateShippingTemplateRequest
{
    ShippingTemplateId = "334225920760668161",
    Body = new CreateShippingTemplateRequest
    {
        Name = "some example string",
        Type = "some example string",
        RateModelType = "some example string",
        Status = "some example string",
        ShippingMethods = [
            new ShippingMethodRequest
            {
                ShipMethod = "some example string",
                Status = "some example string",
                Configurations = [
                    new ShippingConfigurationRequest
                    {
                        Regions = [new RegionRequest { RegionCode = "some example string" }],
                        AddressTypes = ["some example string"],
                        TransitTime = 1,
                    },
                ],
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateShippingTemplateRequest](src/WalmartApIs/Requests/ShippingTemplateApi/UpdateShippingTemplateRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateShippingTemplateError](src/WalmartApIs/Errors/UpdateShippingTemplateError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, UpdateShippingTemplateError&gt;&gt; UpdateShippingTemplateAsResult(UpdateShippingTemplateRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## SupplySourceApi

> Source: [SupplySourceApi](src/WalmartApIs/Api/SupplySourceApi.cs)

<details>
<summary><code>Task&lt;CreateSupplySourceResponse&gt; CreateSupplySource(CreateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new supply source (fulfillment center). Returns only the
`supplySourceId` and `supplySourceCode` of the newly created resource.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.SupplySourceApi.CreateSupplySource(new CreateSupplySourceOperationRequest
    {
        Body = new CreateSupplySourceRequest
        {
            SupplySourceCode = "some example string",
            Address = new AddressShippingManagement(),
        },
    });
    // TODO: Handle 'response' of type CreateSupplySourceResponse
}
catch (ApiException<CreateSupplySourceError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.SupplySourceApi.CreateSupplySourceAsResult(new CreateSupplySourceOperationRequest
{
    Body = new CreateSupplySourceRequest
    {
        SupplySourceCode = "some example string",
        Address = new AddressShippingManagement(),
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateSupplySourceResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateSupplySourceOperationRequest](src/WalmartApIs/Requests/SupplySourceApi/CreateSupplySourceOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateSupplySourceResponse](src/WalmartApIs/Models/CreateSupplySourceResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateSupplySourceError](src/WalmartApIs/Errors/CreateSupplySourceError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateSupplySourceResponse, CreateSupplySourceError&gt;&gt; CreateSupplySourceAsResult(CreateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;SupplySource&gt; GetSupplySource(GetSupplySourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the supply source (fulfillment center) identified by
`supplySourceId`.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.SupplySourceApi.GetSupplySource(new GetSupplySourceRequest
    {
        SupplySourceId = "some example string",
    });
    // TODO: Handle 'response' of type SupplySource
}
catch (ApiException<GetSupplySourceError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.SupplySourceApi.GetSupplySourceAsResult(new GetSupplySourceRequest
{
    SupplySourceId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SupplySource
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetSupplySourceRequest](src/WalmartApIs/Requests/SupplySourceApi/GetSupplySourceRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SupplySource](src/WalmartApIs/Models/SupplySource.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetSupplySourceError](src/WalmartApIs/Errors/GetSupplySourceError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SupplySource, GetSupplySourceError&gt;&gt; GetSupplySourceAsResult(GetSupplySourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyList&lt;SupplySource&gt;&gt; ListSupplySources(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns every supply source (fulfillment center) registered to the
seller (the V4 equivalent of V3's `getAllFulfillmentCenters`).

No pagination today. Planned enhancements for this operation,
including pagination, are tracked and documented in the
[Shipping Settings APIs - V4 Integration](https://confluence.walmart.com/spaces/MTMKTP/pages/3700253502/Shipping+Settings+APIs+-+V4+Integration)
reference doc.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.SupplySourceApi.ListSupplySources();
    // TODO: Handle 'response' of type IReadOnlyList<SupplySource>
}
catch (ApiException<ListSupplySourcesError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.SupplySourceApi.ListSupplySourcesAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyList<SupplySource>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyList&lt;[SupplySource](src/WalmartApIs/Models/SupplySource.cs)&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListSupplySourcesError](src/WalmartApIs/Errors/ListSupplySourcesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyList&lt;SupplySource&gt;, ListSupplySourcesError&gt;&gt; ListSupplySourcesAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task UpdateSupplySource(UpdateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the supply source (fulfillment center) identified by
`supplySourceId`. Returns 204 on success with no body. On error,
returns the standard error envelope.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.SupplySourceApi.UpdateSupplySource(new UpdateSupplySourceOperationRequest
    {
        SupplySourceId = "some example string",
        Body = new UpdateSupplySourceRequest(),
    });
}
catch (ApiException<UpdateSupplySourceError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.SupplySourceApi.UpdateSupplySourceAsResult(new UpdateSupplySourceOperationRequest
{
    SupplySourceId = "some example string",
    Body = new UpdateSupplySourceRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateSupplySourceOperationRequest](src/WalmartApIs/Requests/SupplySourceApi/UpdateSupplySourceOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateSupplySourceError](src/WalmartApIs/Errors/UpdateSupplySourceError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, UpdateSupplySourceError&gt;&gt; UpdateSupplySourceAsResult(UpdateSupplySourceOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task UpdateSupplySourceStatus(UpdateSupplySourceStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the status of the supply source (fulfillment center) identified by
`supply-source-id` without the caller resubmitting its other settings.
Returns 204 on success with no body.

The seller is the authenticated one; a supply source that does not
belong to it is reported as 404, and nothing is written.

The upstream has no status-only write and no conditional write: the
current supply source is read and written back with only its status
changed, so an update made to it between the two can be overwritten.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.SupplySourceApi.UpdateSupplySourceStatus(new UpdateSupplySourceStatusOperationRequest
    {
        SupplySourceId = "some example string",
        Body = new UpdateSupplySourceStatusRequest { Status = StatusShippingManagement.Active },
    });
}
catch (ApiException<UpdateSupplySourceStatusError> ex)
{
    if (ex.Error.TryGetErrorListShippingManagement(out var error))
    {
        // TODO: Handle 'error' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.SupplySourceApi.UpdateSupplySourceStatusAsResult(new UpdateSupplySourceStatusOperationRequest
{
    SupplySourceId = "some example string",
    Body = new UpdateSupplySourceStatusRequest { Status = StatusShippingManagement.Active },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetErrorListShippingManagement(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorListShippingManagement
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateSupplySourceStatusOperationRequest](src/WalmartApIs/Requests/SupplySourceApi/UpdateSupplySourceStatusOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateSupplySourceStatusError](src/WalmartApIs/Errors/UpdateSupplySourceStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, UpdateSupplySourceStatusError&gt;&gt; UpdateSupplySourceStatusAsResult(UpdateSupplySourceStatusOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Uploads

> Source: [Uploads](src/WalmartApIs/Api/Uploads.cs)

<details>
<summary><code>Task&lt;CreateUploadDestinationResponse&gt; CreateUploadDestinationForResource(CreateUploadDestinationForResourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a pre-signed URL and upload destination ID for uploading
a document for the given resource (e.g. feeds, reports).
**Do not log the pre-signed URL — it contains temporary credentials.**

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Uploads.CreateUploadDestinationForResource(new CreateUploadDestinationForResourceRequest
    {
        Resource = Resource.Feeds,
        ContentType = ContentTypeUploadsFeedDocuments.TextXmlCharsetUtf8,
        MarketplaceIds = ["some example string"],
        ContentMd5 = "some example string",
    });
    // TODO: Handle 'response' of type CreateUploadDestinationResponse
}
catch (ApiException<CreateUploadDestinationForResourceError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Uploads.CreateUploadDestinationForResourceAsResult(
    new CreateUploadDestinationForResourceRequest
    {
        Resource = Resource.Feeds,
        ContentType = ContentTypeUploadsFeedDocuments.TextXmlCharsetUtf8,
        MarketplaceIds = ["some example string"],
        ContentMd5 = "some example string",
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateUploadDestinationResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateUploadDestinationForResourceRequest](src/WalmartApIs/Requests/Uploads/CreateUploadDestinationForResourceRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateUploadDestinationResponse](src/WalmartApIs/Models/CreateUploadDestinationResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateUploadDestinationForResourceError](src/WalmartApIs/Errors/CreateUploadDestinationForResourceError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateUploadDestinationResponse, CreateUploadDestinationForResourceError&gt;&gt; CreateUploadDestinationForResourceAsResult(CreateUploadDestinationForResourceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## WfsInventory

> Source: [WfsInventory](src/WalmartApIs/Api/WfsInventory.cs)

<details>
<summary><code>Task&lt;GetWfsInventoryResponse&gt; GetWfsInventoryItems(GetWfsInventoryItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns inventory for items managed by Walmart Fulfillment Services (WFS).
Includes stock health, age buckets, and demand-intelligence fields
not available on seller-fulfilled inventory.

**Rate limit:** 300 items per page maximum.
Requests retrieving more than 100 items per page will receive
`X-RateLimit-Limit` and `X-RateLimit-Remaining` headers in the response.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInventory.GetWfsInventoryItems(new GetWfsInventoryItemsRequest());
    // TODO: Handle 'response' of type GetWfsInventoryResponse
}
catch (ApiException<GetWfsInventoryItemsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInventory.GetWfsInventoryItemsAsResult(new GetWfsInventoryItemsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetWfsInventoryResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetWfsInventoryItemsRequest](src/WalmartApIs/Requests/WfsInventory/GetWfsInventoryItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetWfsInventoryResponse](src/WalmartApIs/Models/GetWfsInventoryResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetWfsInventoryItemsError](src/WalmartApIs/Errors/GetWfsInventoryItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetWfsInventoryResponse, GetWfsInventoryItemsError&gt;&gt; GetWfsInventoryItemsAsResult(GetWfsInventoryItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Messaging

> Source: [Messaging](src/WalmartApIs/Api/Messaging.cs)

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateWarranty(CreateWarrantyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateWarranty(new CreateWarrantyRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateWarrantyError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateWarrantyAsResult(new CreateWarrantyRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateWarrantyRequest](src/WalmartApIs/Requests/Messaging/CreateWarrantyRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateWarrantyError](src/WalmartApIs/Errors/CreateWarrantyError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateWarrantyError&gt;&gt; CreateWarrantyAsResult(CreateWarrantyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetAttributes(GetAttributesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.GetAttributes(new GetAttributesRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetAttributesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.GetAttributesAsResult(new GetAttributesRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetAttributesRequest](src/WalmartApIs/Requests/Messaging/GetAttributesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetAttributesError](src/WalmartApIs/Errors/GetAttributesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetAttributesError&gt;&gt; GetAttributesAsResult(GetAttributesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; ConfirmCustomizationDetails(ConfirmCustomizationDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.ConfirmCustomizationDetails(new ConfirmCustomizationDetailsRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<ConfirmCustomizationDetailsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.ConfirmCustomizationDetailsAsResult(new ConfirmCustomizationDetailsRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmCustomizationDetailsRequest](src/WalmartApIs/Requests/Messaging/ConfirmCustomizationDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmCustomizationDetailsError](src/WalmartApIs/Errors/ConfirmCustomizationDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, ConfirmCustomizationDetailsError&gt;&gt; ConfirmCustomizationDetailsAsResult(ConfirmCustomizationDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateConfirmDeliveryDetails(CreateConfirmDeliveryDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateConfirmDeliveryDetails(new CreateConfirmDeliveryDetailsRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateConfirmDeliveryDetailsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateConfirmDeliveryDetailsAsResult(new CreateConfirmDeliveryDetailsRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateConfirmDeliveryDetailsRequest](src/WalmartApIs/Requests/Messaging/CreateConfirmDeliveryDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateConfirmDeliveryDetailsError](src/WalmartApIs/Errors/CreateConfirmDeliveryDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateConfirmDeliveryDetailsError&gt;&gt; CreateConfirmDeliveryDetailsAsResult(CreateConfirmDeliveryDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateConfirmOrderDetails(CreateConfirmOrderDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateConfirmOrderDetails(new CreateConfirmOrderDetailsRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateConfirmOrderDetailsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateConfirmOrderDetailsAsResult(new CreateConfirmOrderDetailsRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateConfirmOrderDetailsRequest](src/WalmartApIs/Requests/Messaging/CreateConfirmOrderDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateConfirmOrderDetailsError](src/WalmartApIs/Errors/CreateConfirmOrderDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateConfirmOrderDetailsError&gt;&gt; CreateConfirmOrderDetailsAsResult(CreateConfirmOrderDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateConfirmServiceDetails(CreateConfirmServiceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateConfirmServiceDetails(new CreateConfirmServiceDetailsRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateConfirmServiceDetailsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateConfirmServiceDetailsAsResult(new CreateConfirmServiceDetailsRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateConfirmServiceDetailsRequest](src/WalmartApIs/Requests/Messaging/CreateConfirmServiceDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateConfirmServiceDetailsError](src/WalmartApIs/Errors/CreateConfirmServiceDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateConfirmServiceDetailsError&gt;&gt; CreateConfirmServiceDetailsAsResult(CreateConfirmServiceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateDigitalAccessKey(CreateDigitalAccessKeyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateDigitalAccessKey(new CreateDigitalAccessKeyRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateDigitalAccessKeyError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateDigitalAccessKeyAsResult(new CreateDigitalAccessKeyRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateDigitalAccessKeyRequest](src/WalmartApIs/Requests/Messaging/CreateDigitalAccessKeyRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateDigitalAccessKeyError](src/WalmartApIs/Errors/CreateDigitalAccessKeyError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateDigitalAccessKeyError&gt;&gt; CreateDigitalAccessKeyAsResult(CreateDigitalAccessKeyRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateLegalDisclosure(CreateLegalDisclosureRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateLegalDisclosure(new CreateLegalDisclosureRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateLegalDisclosureError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateLegalDisclosureAsResult(new CreateLegalDisclosureRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateLegalDisclosureRequest](src/WalmartApIs/Requests/Messaging/CreateLegalDisclosureRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateLegalDisclosureError](src/WalmartApIs/Errors/CreateLegalDisclosureError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateLegalDisclosureError&gt;&gt; CreateLegalDisclosureAsResult(CreateLegalDisclosureRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateUnexpectedProblem(CreateUnexpectedProblemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.CreateUnexpectedProblem(new CreateUnexpectedProblemRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateUnexpectedProblemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.CreateUnexpectedProblemAsResult(new CreateUnexpectedProblemRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateUnexpectedProblemRequest](src/WalmartApIs/Requests/Messaging/CreateUnexpectedProblemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateUnexpectedProblemError](src/WalmartApIs/Errors/CreateUnexpectedProblemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateUnexpectedProblemError&gt;&gt; CreateUnexpectedProblemAsResult(CreateUnexpectedProblemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetMessagingActionsForOrder(GetMessagingActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.GetMessagingActionsForOrder(new GetMessagingActionsForOrderRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetMessagingActionsForOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.GetMessagingActionsForOrderAsResult(new GetMessagingActionsForOrderRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetMessagingActionsForOrderRequest](src/WalmartApIs/Requests/Messaging/GetMessagingActionsForOrderRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetMessagingActionsForOrderError](src/WalmartApIs/Errors/GetMessagingActionsForOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetMessagingActionsForOrderError&gt;&gt; GetMessagingActionsForOrderAsResult(GetMessagingActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; SendInvoice(SendInvoiceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Messaging.SendInvoice(new SendInvoiceRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<SendInvoiceError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Messaging.SendInvoiceAsResult(new SendInvoiceRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SendInvoiceRequest](src/WalmartApIs/Requests/Messaging/SendInvoiceRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SendInvoiceError](src/WalmartApIs/Errors/SendInvoiceError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, SendInvoiceError&gt;&gt; SendInvoiceAsResult(SendInvoiceRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Notifications

> Source: [Notifications](src/WalmartApIs/Api/Notifications.cs)

<details>
<summary><code>Task&lt;Channel&gt; CreateDestination(CreateDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.CreateDestination(new CreateDestinationRequest
    {
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type Channel
}
catch (ApiException<CreateDestinationError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.CreateDestinationAsResult(new CreateDestinationRequest
{
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Channel
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateDestinationRequest](src/WalmartApIs/Requests/Notifications/CreateDestinationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Channel](src/WalmartApIs/Models/Channel.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateDestinationError](src/WalmartApIs/Errors/CreateDestinationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Channel, CreateDestinationError&gt;&gt; CreateDestinationAsResult(CreateDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateSubscription(CreateSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.CreateSubscription(new CreateSubscriptionRequest
    {
        NotificationType = "some example string",
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateSubscriptionError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.CreateSubscriptionAsResult(new CreateSubscriptionRequest
{
    NotificationType = "some example string",
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateSubscriptionRequest](src/WalmartApIs/Requests/Notifications/CreateSubscriptionRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateSubscriptionError](src/WalmartApIs/Errors/CreateSubscriptionError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateSubscriptionError&gt;&gt; CreateSubscriptionAsResult(CreateSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Channel&gt; DeleteDestination(DeleteDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.DeleteDestination(new DeleteDestinationRequest
    {
        DestinationId = "some example string",
    });
    // TODO: Handle 'response' of type Channel
}
catch (ApiException<DeleteDestinationError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.DeleteDestinationAsResult(new DeleteDestinationRequest
{
    DestinationId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Channel
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DeleteDestinationRequest](src/WalmartApIs/Requests/Notifications/DeleteDestinationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Channel](src/WalmartApIs/Models/Channel.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DeleteDestinationError](src/WalmartApIs/Errors/DeleteDestinationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Channel, DeleteDestinationError&gt;&gt; DeleteDestinationAsResult(DeleteDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; DeleteSubscriptionById(DeleteSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.DeleteSubscriptionById(new DeleteSubscriptionByIdRequest
    {
        SubscriptionId = "some example string",
        NotificationType = "some example string",
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<DeleteSubscriptionByIdError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.DeleteSubscriptionByIdAsResult(new DeleteSubscriptionByIdRequest
{
    SubscriptionId = "some example string",
    NotificationType = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[DeleteSubscriptionByIdRequest](src/WalmartApIs/Requests/Notifications/DeleteSubscriptionByIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[DeleteSubscriptionByIdError](src/WalmartApIs/Errors/DeleteSubscriptionByIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, DeleteSubscriptionByIdError&gt;&gt; DeleteSubscriptionByIdAsResult(DeleteSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;Channel&gt; GetDestination(GetDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.GetDestination(new GetDestinationRequest
    {
        DestinationId = "some example string",
    });
    // TODO: Handle 'response' of type Channel
}
catch (ApiException<GetDestinationError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.GetDestinationAsResult(new GetDestinationRequest
{
    DestinationId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type Channel
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetDestinationRequest](src/WalmartApIs/Requests/Notifications/GetDestinationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Channel](src/WalmartApIs/Models/Channel.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetDestinationError](src/WalmartApIs/Errors/GetDestinationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;Channel, GetDestinationError&gt;&gt; GetDestinationAsResult(GetDestinationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ChannelList&gt; GetDestinations(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.GetDestinations();
    // TODO: Handle 'response' of type ChannelList
}
catch (ApiException<GetDestinationsError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.GetDestinationsAsResult();
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ChannelList
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ChannelList](src/WalmartApIs/Models/ChannelList.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetDestinationsError](src/WalmartApIs/Errors/GetDestinationsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ChannelList, GetDestinationsError&gt;&gt; GetDestinationsAsResult(RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetSubscription(GetSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.GetSubscription(new GetSubscriptionRequest
    {
        NotificationType = "some example string",
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetSubscriptionError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.GetSubscriptionAsResult(new GetSubscriptionRequest
{
    NotificationType = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetSubscriptionRequest](src/WalmartApIs/Requests/Notifications/GetSubscriptionRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetSubscriptionError](src/WalmartApIs/Errors/GetSubscriptionError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetSubscriptionError&gt;&gt; GetSubscriptionAsResult(GetSubscriptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetSubscriptionById(GetSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.GetSubscriptionById(new GetSubscriptionByIdRequest
    {
        SubscriptionId = "some example string",
        NotificationType = "some example string",
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetSubscriptionByIdError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.GetSubscriptionByIdAsResult(new GetSubscriptionByIdRequest
{
    SubscriptionId = "some example string",
    NotificationType = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetSubscriptionByIdRequest](src/WalmartApIs/Requests/Notifications/GetSubscriptionByIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetSubscriptionByIdError](src/WalmartApIs/Errors/GetSubscriptionByIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetSubscriptionByIdError&gt;&gt; GetSubscriptionByIdAsResult(GetSubscriptionByIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; SendTestNotification(SendTestNotificationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Notifications.SendTestNotification(new SendTestNotificationRequest
    {
        NotificationType = "some example string",
        Body = new Dictionary<string, JsonElement>(),
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<SendTestNotificationError> ex)
{
    if (ex.Error.TryGetNoContent(out var error))
    {
        // TODO: Handle 'error' of type RawError
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Notifications.SendTestNotificationAsResult(new SendTestNotificationRequest
{
    NotificationType = "some example string",
    Body = new Dictionary<string, JsonElement>(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetNoContent(out var payload))
    {
        // TODO: Handle 'payload' of type RawError
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SendTestNotificationRequest](src/WalmartApIs/Requests/Notifications/SendTestNotificationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SendTestNotificationError](src/WalmartApIs/Errors/SendTestNotificationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, SendTestNotificationError&gt;&gt; SendTestNotificationAsResult(SendTestNotificationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ProductFees

> Source: [ProductFees](src/WalmartApIs/Api/ProductFees.cs)

<details>
<summary><code>Task&lt;GetMyFeesEstimateResponse&gt; GetMyFeesEstimateForItem(GetMyFeesEstimateForItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the estimated fees for an item identified by Walmart Item ID, based on the pricing and fulfillment information provided in the request.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductFees.GetMyFeesEstimateForItem(new GetMyFeesEstimateForItemRequest
    {
        WalmartItemId = "some example string",
        Body = new GetMyFeesEstimateRequest(),
    });
    // TODO: Handle 'response' of type GetMyFeesEstimateResponse
}
catch (ApiException<GetMyFeesEstimateForItemError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductFees.GetMyFeesEstimateForItemAsResult(new GetMyFeesEstimateForItemRequest
{
    WalmartItemId = "some example string",
    Body = new GetMyFeesEstimateRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetMyFeesEstimateResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetMyFeesEstimateForItemRequest](src/WalmartApIs/Requests/ProductFees/GetMyFeesEstimateForItemRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetMyFeesEstimateResponse](src/WalmartApIs/Models/GetMyFeesEstimateResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetMyFeesEstimateForItemError](src/WalmartApIs/Errors/GetMyFeesEstimateForItemError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetMyFeesEstimateResponse, GetMyFeesEstimateForItemError&gt;&gt; GetMyFeesEstimateForItemAsResult(GetMyFeesEstimateForItemRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetMyFeesEstimateResponse&gt; GetMyFeesEstimateForSku(GetMyFeesEstimateForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the estimated fees for a seller listing identified by seller SKU using the pricing and fulfillment information provided in the request.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductFees.GetMyFeesEstimateForSku(new GetMyFeesEstimateForSkuRequest
    {
        SellerSku = "some example string",
        MarketplaceId = "some example string",
        Body = new GetMyFeesEstimateRequest(),
    });
    // TODO: Handle 'response' of type GetMyFeesEstimateResponse
}
catch (ApiException<GetMyFeesEstimateForSkuError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductFees.GetMyFeesEstimateForSkuAsResult(new GetMyFeesEstimateForSkuRequest
{
    SellerSku = "some example string",
    MarketplaceId = "some example string",
    Body = new GetMyFeesEstimateRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetMyFeesEstimateResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetMyFeesEstimateForSkuRequest](src/WalmartApIs/Requests/ProductFees/GetMyFeesEstimateForSkuRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetMyFeesEstimateResponse](src/WalmartApIs/Models/GetMyFeesEstimateResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetMyFeesEstimateForSkuError](src/WalmartApIs/Errors/GetMyFeesEstimateForSkuError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetMyFeesEstimateResponse, GetMyFeesEstimateForSkuError&gt;&gt; GetMyFeesEstimateForSkuAsResult(GetMyFeesEstimateForSkuRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyList&lt;FeesEstimateResult&gt;&gt; GetMyFeesEstimates(GetMyFeesEstimatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns estimated Walmart fees for multiple items identified by Walmart Item ID or seller SKU.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductFees.GetMyFeesEstimates(new GetMyFeesEstimatesRequest
    {
        Body = [
            new FeesEstimateByIdRequest
            {
                IdType = IdType.WalmartItemId,
                IdValue = "some example string",
                FeesEstimateRequest = new FeesEstimateRequest
                {
                    MarketplaceId = "some example string",
                    IsWalmartFulfilled = true,
                    PriceToEstimateFees = new PriceToEstimateFees
                    {
                        ListingPrice = new MoneyTypeProductFees { CurrencyCode = "some example string", Amount = 1.5d },
                    },
                },
            },
        ],
    });
    // TODO: Handle 'response' of type IReadOnlyList<FeesEstimateResult>
}
catch (ApiException<GetMyFeesEstimatesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductFees.GetMyFeesEstimatesAsResult(new GetMyFeesEstimatesRequest
{
    Body = [
        new FeesEstimateByIdRequest
        {
            IdType = IdType.WalmartItemId,
            IdValue = "some example string",
            FeesEstimateRequest = new FeesEstimateRequest
            {
                MarketplaceId = "some example string",
                IsWalmartFulfilled = true,
                PriceToEstimateFees = new PriceToEstimateFees
                {
                    ListingPrice = new MoneyTypeProductFees { CurrencyCode = "some example string", Amount = 1.5d },
                },
            },
        },
    ],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyList<FeesEstimateResult>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetMyFeesEstimatesRequest](src/WalmartApIs/Requests/ProductFees/GetMyFeesEstimatesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyList&lt;[FeesEstimateResult](src/WalmartApIs/Models/FeesEstimateResult.cs)&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetMyFeesEstimatesError](src/WalmartApIs/Errors/GetMyFeesEstimatesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyList&lt;FeesEstimateResult&gt;, GetMyFeesEstimatesError&gt;&gt; GetMyFeesEstimatesAsResult(GetMyFeesEstimatesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## ProductPricing

> Source: [ProductPricing](src/WalmartApIs/Api/ProductPricing.cs)

<details>
<summary><code>Task&lt;GetBuyboxOfferExpectedPriceBatchResponse&gt; GetBuyboxOfferExpectedPriceBatch(GetBuyboxOfferExpectedPriceBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Planned — not yet available in production.** Returns the Buybox Offer Expected Price (BOEP) for a batch of seller SKUs.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetBuyboxOfferExpectedPriceBatch(
        new GetBuyboxOfferExpectedPriceBatchOperationRequest { Body = new GetBuyboxOfferExpectedPriceBatchRequest() });
    // TODO: Handle 'response' of type GetBuyboxOfferExpectedPriceBatchResponse
}
catch (ApiException<GetBuyboxOfferExpectedPriceBatchError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetBuyboxOfferExpectedPriceBatchAsResult(
    new GetBuyboxOfferExpectedPriceBatchOperationRequest { Body = new GetBuyboxOfferExpectedPriceBatchRequest() });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetBuyboxOfferExpectedPriceBatchResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetBuyboxOfferExpectedPriceBatchOperationRequest](src/WalmartApIs/Requests/ProductPricing/GetBuyboxOfferExpectedPriceBatchOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetBuyboxOfferExpectedPriceBatchResponse](src/WalmartApIs/Models/GetBuyboxOfferExpectedPriceBatchResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetBuyboxOfferExpectedPriceBatchError](src/WalmartApIs/Errors/GetBuyboxOfferExpectedPriceBatchError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetBuyboxOfferExpectedPriceBatchResponse, GetBuyboxOfferExpectedPriceBatchError&gt;&gt; GetBuyboxOfferExpectedPriceBatchAsResult(GetBuyboxOfferExpectedPriceBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetPricingResponse&gt; GetCompetitivePricing(GetCompetitivePricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns competitive pricing information for seller offer listings identified by seller SKU or Walmart Item ID.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetCompetitivePricing(new GetCompetitivePricingRequest());
    // TODO: Handle 'response' of type GetPricingResponse
}
catch (ApiException<GetCompetitivePricingError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetCompetitivePricingAsResult(new GetCompetitivePricingRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetPricingResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetCompetitivePricingRequest](src/WalmartApIs/Requests/ProductPricing/GetCompetitivePricingRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetPricingResponse](src/WalmartApIs/Models/GetPricingResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetCompetitivePricingError](src/WalmartApIs/Errors/GetCompetitivePricingError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetPricingResponse, GetCompetitivePricingError&gt;&gt; GetCompetitivePricingAsResult(GetCompetitivePricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CompetitiveSummaryBatchResponse&gt; GetCompetitiveSummary(GetCompetitiveSummaryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Planned — not yet available in production.** Returns competitive summary information, including featured buying options and lowest-priced offers, for a batch of Walmart Item IDs.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetCompetitiveSummary(new GetCompetitiveSummaryRequest
    {
        Body = new CompetitiveSummaryBatchRequest(),
    });
    // TODO: Handle 'response' of type CompetitiveSummaryBatchResponse
}
catch (ApiException<GetCompetitiveSummaryError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetCompetitiveSummaryAsResult(new GetCompetitiveSummaryRequest
{
    Body = new CompetitiveSummaryBatchRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CompetitiveSummaryBatchResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetCompetitiveSummaryRequest](src/WalmartApIs/Requests/ProductPricing/GetCompetitiveSummaryRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CompetitiveSummaryBatchResponse](src/WalmartApIs/Models/CompetitiveSummaryBatchResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetCompetitiveSummaryError](src/WalmartApIs/Errors/GetCompetitiveSummaryError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CompetitiveSummaryBatchResponse, GetCompetitiveSummaryError&gt;&gt; GetCompetitiveSummaryAsResult(GetCompetitiveSummaryRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOffersResponse&gt; GetItemOffers(GetItemOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the lowest-priced offers for a Walmart item with the specified item condition.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetItemOffers(new GetItemOffersRequest
    {
        ItemId = "some example string",
        ItemCondition = ConditionTypeProductPricing.New,
    });
    // TODO: Handle 'response' of type GetOffersResponse
}
catch (ApiException<GetItemOffersError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetItemOffersAsResult(new GetItemOffersRequest
{
    ItemId = "some example string",
    ItemCondition = ConditionTypeProductPricing.New,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOffersResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetItemOffersRequest](src/WalmartApIs/Requests/ProductPricing/GetItemOffersRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOffersResponse](src/WalmartApIs/Models/GetOffersResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetItemOffersError](src/WalmartApIs/Errors/GetItemOffersError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOffersResponse, GetItemOffersError&gt;&gt; GetItemOffersAsResult(GetItemOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetItemOffersBatchResponse&gt; GetItemOffersBatch(GetItemOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns offer information for up to 20 Walmart Item ID requests. Each response entry contains an HTTP status for its corresponding item request.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetItemOffersBatch(new GetItemOffersBatchOperationRequest
    {
        Body = new GetItemOffersBatchRequest(),
    });
    // TODO: Handle 'response' of type GetItemOffersBatchResponse
}
catch (ApiException<GetItemOffersBatchError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetItemOffersBatchAsResult(new GetItemOffersBatchOperationRequest
{
    Body = new GetItemOffersBatchRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetItemOffersBatchResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetItemOffersBatchOperationRequest](src/WalmartApIs/Requests/ProductPricing/GetItemOffersBatchOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetItemOffersBatchResponse](src/WalmartApIs/Models/GetItemOffersBatchResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetItemOffersBatchError](src/WalmartApIs/Errors/GetItemOffersBatchError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetItemOffersBatchResponse, GetItemOffersBatchError&gt;&gt; GetItemOffersBatchAsResult(GetItemOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetOffersResponse&gt; GetListingOffers(GetListingOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the lowest-priced offers for a single SKU listing, based on SKU and item condition.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetListingOffers(new GetListingOffersRequest
    {
        SellerSku = "some example string",
        ItemCondition = ConditionTypeProductPricing.New,
    });
    // TODO: Handle 'response' of type GetOffersResponse
}
catch (ApiException<GetListingOffersError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetListingOffersAsResult(new GetListingOffersRequest
{
    SellerSku = "some example string",
    ItemCondition = ConditionTypeProductPricing.New,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetOffersResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetListingOffersRequest](src/WalmartApIs/Requests/ProductPricing/GetListingOffersRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetOffersResponse](src/WalmartApIs/Models/GetOffersResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetListingOffersError](src/WalmartApIs/Errors/GetListingOffersError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetOffersResponse, GetListingOffersError&gt;&gt; GetListingOffersAsResult(GetListingOffersRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetListingOffersBatchResponse&gt; GetListingOffersBatch(GetListingOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns offer information for up to 20 seller SKU requests. Each response entry contains an HTTP status for its corresponding seller SKU request.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetListingOffersBatch(new GetListingOffersBatchOperationRequest
    {
        Body = new GetListingOffersBatchRequest(),
    });
    // TODO: Handle 'response' of type GetListingOffersBatchResponse
}
catch (ApiException<GetListingOffersBatchError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetListingOffersBatchAsResult(new GetListingOffersBatchOperationRequest
{
    Body = new GetListingOffersBatchRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetListingOffersBatchResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetListingOffersBatchOperationRequest](src/WalmartApIs/Requests/ProductPricing/GetListingOffersBatchOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetListingOffersBatchResponse](src/WalmartApIs/Models/GetListingOffersBatchResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetListingOffersBatchError](src/WalmartApIs/Errors/GetListingOffersBatchError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetListingOffersBatchResponse, GetListingOffersBatchError&gt;&gt; GetListingOffersBatchAsResult(GetListingOffersBatchOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetPricingResponse&gt; GetPricing(GetPricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns pricing information for the seller's listings, identified by seller SKU or Walmart Item ID.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.ProductPricing.GetPricing(new GetPricingRequest());
    // TODO: Handle 'response' of type GetPricingResponse
}
catch (ApiException<GetPricingError> ex)
{
    if (ex.Error.TryGetListOfErrorCatalogItems(out var error))
    {
        // TODO: Handle 'error' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.ProductPricing.GetPricingAsResult(new GetPricingRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetPricingResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetListOfErrorCatalogItems(out var payload))
    {
        // TODO: Handle 'payload' of type IReadOnlyList<ErrorCatalogItems>
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetPricingRequest](src/WalmartApIs/Requests/ProductPricing/GetPricingRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetPricingResponse](src/WalmartApIs/Models/GetPricingResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetPricingError](src/WalmartApIs/Errors/GetPricingError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetPricingResponse, GetPricingError&gt;&gt; GetPricingAsResult(GetPricingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Sales

> Source: [Sales](src/WalmartApIs/Api/Sales.cs)

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetOrderMetrics(GetOrderMetricsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Sales.GetOrderMetrics(new GetOrderMetricsRequest
    {
        MarketplaceIds = ["some example string"],
        Interval = "some example string",
        Granularity = Granularity.Hour,
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetOrderMetricsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Sales.GetOrderMetricsAsResult(new GetOrderMetricsRequest
{
    MarketplaceIds = ["some example string"],
    Interval = "some example string",
    Granularity = Granularity.Hour,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetOrderMetricsRequest](src/WalmartApIs/Requests/Sales/GetOrderMetricsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetOrderMetricsError](src/WalmartApIs/Errors/GetOrderMetricsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetOrderMetricsError&gt;&gt; GetOrderMetricsAsResult(GetOrderMetricsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Shipping

> Source: [Shipping](src/WalmartApIs/Api/Shipping.cs)

<details>
<summary><code>Task&lt;CancelShipmentResponseShipping&gt; CancelShipment2(CancelShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a shipment that has not yet shipped. Cancellation
eligibility is carrier-dependent; refer to the response
cancellation status to confirm.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.CancelShipment2(new CancelShipment2Request
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type CancelShipmentResponseShipping
}
catch (ApiException<CancelShipment2Error> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.CancelShipment2AsResult(new CancelShipment2Request
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelShipmentResponseShipping
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelShipment2Request](src/WalmartApIs/Requests/Shipping/CancelShipment2Request.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelShipmentResponseShipping](src/WalmartApIs/Models/CancelShipmentResponseShipping.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelShipment2Error](src/WalmartApIs/Errors/CancelShipment2Error.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelShipmentResponseShipping, CancelShipment2Error&gt;&gt; CancelShipment2AsResult(CancelShipment2Request request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetAccessPointsResponse&gt; GetAccessPoints(GetAccessPointsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns access points (pickup and dropoff locations) near the
supplied postal code and country, optionally filtered by access
point type.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.GetAccessPoints(new GetAccessPointsRequest
    {
        AccessPointTypes = "some example string",
        CountryCode = "some example string",
        PostalCode = "some example string",
    });
    // TODO: Handle 'response' of type GetAccessPointsResponse
}
catch (ApiException<GetAccessPointsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.GetAccessPointsAsResult(new GetAccessPointsRequest
{
    AccessPointTypes = "some example string",
    CountryCode = "some example string",
    PostalCode = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetAccessPointsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetAccessPointsRequest](src/WalmartApIs/Requests/Shipping/GetAccessPointsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetAccessPointsResponse](src/WalmartApIs/Models/GetAccessPointsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetAccessPointsError](src/WalmartApIs/Errors/GetAccessPointsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetAccessPointsResponse, GetAccessPointsError&gt;&gt; GetAccessPointsAsResult(GetAccessPointsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetAdditionalInputsResponse&gt; GetAdditionalInputs(GetAdditionalInputsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a JSON Schema document describing any
carrier-and-service-specific inputs required to purchase a
shipment for the supplied requestToken + rateId. The schema is
served verbatim and the calling client should validate the
seller's input against it before issuing purchaseShipment.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.GetAdditionalInputs(new GetAdditionalInputsRequest
    {
        RateId = "some example string",
        RequestToken = "some example string",
    });
    // TODO: Handle 'response' of type GetAdditionalInputsResponse
}
catch (ApiException<GetAdditionalInputsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.GetAdditionalInputsAsResult(new GetAdditionalInputsRequest
{
    RateId = "some example string",
    RequestToken = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetAdditionalInputsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetAdditionalInputsRequest](src/WalmartApIs/Requests/Shipping/GetAdditionalInputsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetAdditionalInputsResponse](src/WalmartApIs/Models/GetAdditionalInputsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetAdditionalInputsError](src/WalmartApIs/Errors/GetAdditionalInputsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetAdditionalInputsResponse, GetAdditionalInputsError&gt;&gt; GetAdditionalInputsAsResult(GetAdditionalInputsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetRatesResponse&gt; GetRates(GetRatesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of shipping rate quotes for the given shipment
request. The seller can then call purchaseShipment with the
selected rateId to commit to a label purchase.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.GetRates(new GetRatesOperationRequest
    {
        Body = new GetRatesRequest
        {
            ShipTo = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            ShipFrom = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            Packages = [
                new Package
                {
                    Dimensions = new PackageDimensions
                    {
                        Length = 1.5d,
                        Width = 1.5d,
                        Height = 1.5d,
                        Unit = Unit.Inches,
                    },
                    Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                    PackageClientReferenceId = "some example string",
                },
            ],
            ChannelDetails = new ChannelDetails { ChannelType = ChannelType.WalmartMarketplace },
        },
    });
    // TODO: Handle 'response' of type GetRatesResponse
}
catch (ApiException<GetRatesError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.GetRatesAsResult(new GetRatesOperationRequest
{
    Body = new GetRatesRequest
    {
        ShipTo = new AddressMerchantFulfillmentSellerFulfilledLabels
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        ShipFrom = new AddressMerchantFulfillmentSellerFulfilledLabels
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        Packages = [
            new Package
            {
                Dimensions = new PackageDimensions { Length = 1.5d, Width = 1.5d, Height = 1.5d, Unit = Unit.Inches },
                Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                PackageClientReferenceId = "some example string",
            },
        ],
        ChannelDetails = new ChannelDetails { ChannelType = ChannelType.WalmartMarketplace },
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetRatesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetRatesOperationRequest](src/WalmartApIs/Requests/Shipping/GetRatesOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetRatesResponse](src/WalmartApIs/Models/GetRatesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetRatesError](src/WalmartApIs/Errors/GetRatesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetRatesResponse, GetRatesError&gt;&gt; GetRatesAsResult(GetRatesOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetShipmentDocumentsResponse&gt; GetShipmentDocuments(GetShipmentDocumentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the label, customs, and other printable documents
associated with a previously-purchased shipment.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.GetShipmentDocuments(new GetShipmentDocumentsRequest
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetShipmentDocumentsResponse
}
catch (ApiException<GetShipmentDocumentsError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.GetShipmentDocumentsAsResult(new GetShipmentDocumentsRequest
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetShipmentDocumentsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentDocumentsRequest](src/WalmartApIs/Requests/Shipping/GetShipmentDocumentsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetShipmentDocumentsResponse](src/WalmartApIs/Models/GetShipmentDocumentsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentDocumentsError](src/WalmartApIs/Errors/GetShipmentDocumentsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetShipmentDocumentsResponse, GetShipmentDocumentsError&gt;&gt; GetShipmentDocumentsAsResult(GetShipmentDocumentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetTrackingResponse&gt; GetTracking(GetTrackingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current tracking status, event history, and any
proof-of-delivery details for the given trackingId. TNT
resolves carrier internally from the trackingId alone, so
carrierId is optional -- confirmed unnecessary by the TNT/
Vulcan team (STRIDE-TNT-CORE-PACKAGE-SERVICES) 2026-08-19.
When provided, it's used only as a defense-in-depth check
against the resolved carrier; a mismatch surfaces as 404.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.GetTracking(new GetTrackingRequest { TrackingId = "some example string" });
    // TODO: Handle 'response' of type GetTrackingResponse
}
catch (ApiException<GetTrackingError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.GetTrackingAsResult(new GetTrackingRequest { TrackingId = "some example string" });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetTrackingResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetTrackingRequest](src/WalmartApIs/Requests/Shipping/GetTrackingRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetTrackingResponse](src/WalmartApIs/Models/GetTrackingResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetTrackingError](src/WalmartApIs/Errors/GetTrackingError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetTrackingResponse, GetTrackingError&gt;&gt; GetTrackingAsResult(GetTrackingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;OneClickShipmentResponse&gt; OneClickShipment(OneClickShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Convenience endpoint that combines rate quote and purchase into
a single round trip when the seller already knows the desired
service level. Returns the purchased shipment record directly.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.OneClickShipment(new OneClickShipmentOperationRequest
    {
        Body = new OneClickShipmentRequest
        {
            ShipTo = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            ShipFrom = new AddressMerchantFulfillmentSellerFulfilledLabels
            {
                Name = "some example string",
                AddressLine1 = "some example string",
                City = "some example string",
                StateOrRegion = "some example string",
                PostalCode = "some example string",
                CountryCode = "US",
            },
            Packages = [
                new Package
                {
                    Dimensions = new PackageDimensions
                    {
                        Length = 1.5d,
                        Width = 1.5d,
                        Height = 1.5d,
                        Unit = Unit.Inches,
                    },
                    Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                    PackageClientReferenceId = "some example string",
                },
            ],
            ServiceSelection = new ServiceSelection(),
            RequestedDocumentSpecification = new RequestedDocumentSpecification
            {
                Format = FormatShipping.Pdf,
                Size = new Size(),
                Dpi = Dpi.Value203,
            },
            ChannelDetails = new ChannelDetails { ChannelType = ChannelType.WalmartMarketplace },
        },
    });
    // TODO: Handle 'response' of type OneClickShipmentResponse
}
catch (ApiException<OneClickShipmentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.OneClickShipmentAsResult(new OneClickShipmentOperationRequest
{
    Body = new OneClickShipmentRequest
    {
        ShipTo = new AddressMerchantFulfillmentSellerFulfilledLabels
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        ShipFrom = new AddressMerchantFulfillmentSellerFulfilledLabels
        {
            Name = "some example string",
            AddressLine1 = "some example string",
            City = "some example string",
            StateOrRegion = "some example string",
            PostalCode = "some example string",
            CountryCode = "US",
        },
        Packages = [
            new Package
            {
                Dimensions = new PackageDimensions { Length = 1.5d, Width = 1.5d, Height = 1.5d, Unit = Unit.Inches },
                Weight = new Weight { Value = 1.5d, Unit = UnitWeight.Oz },
                PackageClientReferenceId = "some example string",
            },
        ],
        ServiceSelection = new ServiceSelection(),
        RequestedDocumentSpecification = new RequestedDocumentSpecification
        {
            Format = FormatShipping.Pdf,
            Size = new Size(),
            Dpi = Dpi.Value203,
        },
        ChannelDetails = new ChannelDetails { ChannelType = ChannelType.WalmartMarketplace },
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type OneClickShipmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[OneClickShipmentOperationRequest](src/WalmartApIs/Requests/Shipping/OneClickShipmentOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[OneClickShipmentResponse](src/WalmartApIs/Models/OneClickShipmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[OneClickShipmentError](src/WalmartApIs/Errors/OneClickShipmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;OneClickShipmentResponse, OneClickShipmentError&gt;&gt; OneClickShipmentAsResult(OneClickShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;PurchaseShipmentResponse&gt; PurchaseShipment(PurchaseShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Purchases the shipping label for the rate selected from a prior
getRates response. Returns the shipment record with label
document references.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Shipping.PurchaseShipment(new PurchaseShipmentOperationRequest
    {
        Body = new PurchaseShipmentRequest
        {
            RequestToken = "some example string",
            RateId = "some example string",
            RequestedDocumentSpecification = new RequestedDocumentSpecification
            {
                Format = FormatShipping.Pdf,
                Size = new Size(),
                Dpi = Dpi.Value203,
            },
        },
    });
    // TODO: Handle 'response' of type PurchaseShipmentResponse
}
catch (ApiException<PurchaseShipmentError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.PurchaseShipmentAsResult(new PurchaseShipmentOperationRequest
{
    Body = new PurchaseShipmentRequest
    {
        RequestToken = "some example string",
        RateId = "some example string",
        RequestedDocumentSpecification = new RequestedDocumentSpecification
        {
            Format = FormatShipping.Pdf,
            Size = new Size(),
            Dpi = Dpi.Value203,
        },
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type PurchaseShipmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[PurchaseShipmentOperationRequest](src/WalmartApIs/Requests/Shipping/PurchaseShipmentOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[PurchaseShipmentResponse](src/WalmartApIs/Models/PurchaseShipmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[PurchaseShipmentError](src/WalmartApIs/Errors/PurchaseShipmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;PurchaseShipmentResponse, PurchaseShipmentError&gt;&gt; PurchaseShipmentAsResult(PurchaseShipmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task SubmitNdrFeedback(SubmitNdrFeedbackOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits seller feedback on a non-delivery event for a shipment,
instructing the carrier on how to proceed (return, reattempt,
redirect, etc).

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.Shipping.SubmitNdrFeedback(new SubmitNdrFeedbackOperationRequest
    {
        Body = new SubmitNdrFeedbackRequest
        {
            SellerTrackingId = "some example string",
            NdrAction = NdrAction.ReturnToOrigin,
        },
    });
}
catch (ApiException<SubmitNdrFeedbackError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Shipping.SubmitNdrFeedbackAsResult(new SubmitNdrFeedbackOperationRequest
{
    Body = new SubmitNdrFeedbackRequest
    {
        SellerTrackingId = "some example string",
        NdrAction = NdrAction.ReturnToOrigin,
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SubmitNdrFeedbackOperationRequest](src/WalmartApIs/Requests/Shipping/SubmitNdrFeedbackOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SubmitNdrFeedbackError](src/WalmartApIs/Errors/SubmitNdrFeedbackError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, SubmitNdrFeedbackError&gt;&gt; SubmitNdrFeedbackAsResult(SubmitNdrFeedbackOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## Solicitations

> Source: [Solicitations](src/WalmartApIs/Api/Solicitations.cs)

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; CreateProductReviewAndSellerFeedbackSolicitation(CreateProductReviewAndSellerFeedbackSolicitationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Solicitations.CreateProductReviewAndSellerFeedbackSolicitation(
        new CreateProductReviewAndSellerFeedbackSolicitationRequest
        {
            SpApiOrderId = "some example string",
            MarketplaceIds = ["some example string"],
        });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<CreateProductReviewAndSellerFeedbackSolicitationError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Solicitations.CreateProductReviewAndSellerFeedbackSolicitationAsResult(
    new CreateProductReviewAndSellerFeedbackSolicitationRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateProductReviewAndSellerFeedbackSolicitationRequest](src/WalmartApIs/Requests/Solicitations/CreateProductReviewAndSellerFeedbackSolicitationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateProductReviewAndSellerFeedbackSolicitationError](src/WalmartApIs/Errors/CreateProductReviewAndSellerFeedbackSolicitationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, CreateProductReviewAndSellerFeedbackSolicitationError&gt;&gt; CreateProductReviewAndSellerFeedbackSolicitationAsResult(CreateProductReviewAndSellerFeedbackSolicitationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;&gt; GetSolicitationActionsForOrder(GetSolicitationActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.Solicitations.GetSolicitationActionsForOrder(new GetSolicitationActionsForOrderRequest
    {
        SpApiOrderId = "some example string",
        MarketplaceIds = ["some example string"],
    });
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
catch (ApiException<GetSolicitationActionsForOrderError> ex)
{
    if (ex.Error.TryGetErrorList(out var error))
    {
        // TODO: Handle 'error' of type ErrorList
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.Solicitations.GetSolicitationActionsForOrderAsResult(new GetSolicitationActionsForOrderRequest
{
    SpApiOrderId = "some example string",
    MarketplaceIds = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type IReadOnlyDictionary<string, JsonElement>
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetErrorList(out var payload))
    {
        // TODO: Handle 'payload' of type ErrorList
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetSolicitationActionsForOrderRequest](src/WalmartApIs/Requests/Solicitations/GetSolicitationActionsForOrderRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>IReadOnlyDictionary&lt;string, JsonElement&gt;</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetSolicitationActionsForOrderError](src/WalmartApIs/Errors/GetSolicitationActionsForOrderError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;IReadOnlyDictionary&lt;string, JsonElement&gt;, GetSolicitationActionsForOrderError&gt;&gt; GetSolicitationActionsForOrderAsResult(GetSolicitationActionsForOrderRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

## WfsInbound

> Source: [WfsInbound](src/WalmartApIs/Api/WfsInbound.cs)

<details>
<summary><code>Task&lt;CancelInboundPlanResponse&gt; CancelInboundPlan(CancelInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an inbound plan when its current status allows cancellation.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.CancelInboundPlan(new CancelInboundPlanRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type CancelInboundPlanResponse
}
catch (ApiException<CancelInboundPlanError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.CancelInboundPlanAsResult(new CancelInboundPlanRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelInboundPlanResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelInboundPlanRequest](src/WalmartApIs/Requests/WfsInbound/CancelInboundPlanRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelInboundPlanResponse](src/WalmartApIs/Models/CancelInboundPlanResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelInboundPlanError](src/WalmartApIs/Errors/CancelInboundPlanError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelInboundPlanResponse, CancelInboundPlanError&gt;&gt; CancelInboundPlanAsResult(CancelInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CancelSelfShipAppointmentResponse&gt; CancelSelfShipAppointment(CancelSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.CancelSelfShipAppointment(new CancelSelfShipAppointmentOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new CancelSelfShipAppointmentRequest(),
    });
    // TODO: Handle 'response' of type CancelSelfShipAppointmentResponse
}
catch (ApiException<CancelSelfShipAppointmentError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.CancelSelfShipAppointmentAsResult(new CancelSelfShipAppointmentOperationRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    Body = new CancelSelfShipAppointmentRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CancelSelfShipAppointmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CancelSelfShipAppointmentOperationRequest](src/WalmartApIs/Requests/WfsInbound/CancelSelfShipAppointmentOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CancelSelfShipAppointmentResponse](src/WalmartApIs/Models/CancelSelfShipAppointmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CancelSelfShipAppointmentError](src/WalmartApIs/Errors/CancelSelfShipAppointmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CancelSelfShipAppointmentResponse, CancelSelfShipAppointmentError&gt;&gt; CancelSelfShipAppointmentAsResult(CancelSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ConfirmDeliveryWindowOptionsResponse&gt; ConfirmDeliveryWindowOptions(ConfirmDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ConfirmDeliveryWindowOptions(new ConfirmDeliveryWindowOptionsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        DeliveryWindowOptionId = "some example string",
    });
    // TODO: Handle 'response' of type ConfirmDeliveryWindowOptionsResponse
}
catch (ApiException<ConfirmDeliveryWindowOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ConfirmDeliveryWindowOptionsAsResult(new ConfirmDeliveryWindowOptionsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    DeliveryWindowOptionId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ConfirmDeliveryWindowOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmDeliveryWindowOptionsRequest](src/WalmartApIs/Requests/WfsInbound/ConfirmDeliveryWindowOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ConfirmDeliveryWindowOptionsResponse](src/WalmartApIs/Models/ConfirmDeliveryWindowOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmDeliveryWindowOptionsError](src/WalmartApIs/Errors/ConfirmDeliveryWindowOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ConfirmDeliveryWindowOptionsResponse, ConfirmDeliveryWindowOptionsError&gt;&gt; ConfirmDeliveryWindowOptionsAsResult(ConfirmDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ConfirmPackingOptionResponse&gt; ConfirmPackingOption(ConfirmPackingOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ConfirmPackingOption(new ConfirmPackingOptionRequest
    {
        PlanId = "some example string",
        PackingOptionId = "some example string",
    });
    // TODO: Handle 'response' of type ConfirmPackingOptionResponse
}
catch (ApiException<ConfirmPackingOptionError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ConfirmPackingOptionAsResult(new ConfirmPackingOptionRequest
{
    PlanId = "some example string",
    PackingOptionId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ConfirmPackingOptionResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmPackingOptionRequest](src/WalmartApIs/Requests/WfsInbound/ConfirmPackingOptionRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ConfirmPackingOptionResponse](src/WalmartApIs/Models/ConfirmPackingOptionResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmPackingOptionError](src/WalmartApIs/Errors/ConfirmPackingOptionError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ConfirmPackingOptionResponse, ConfirmPackingOptionError&gt;&gt; ConfirmPackingOptionAsResult(ConfirmPackingOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ConfirmPlacementOptionResponse&gt; ConfirmPlacementOption(ConfirmPlacementOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ConfirmPlacementOption(new ConfirmPlacementOptionRequest
    {
        PlanId = "some example string",
        PlacementOptionId = "some example string",
    });
    // TODO: Handle 'response' of type ConfirmPlacementOptionResponse
}
catch (ApiException<ConfirmPlacementOptionError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ConfirmPlacementOptionAsResult(new ConfirmPlacementOptionRequest
{
    PlanId = "some example string",
    PlacementOptionId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ConfirmPlacementOptionResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmPlacementOptionRequest](src/WalmartApIs/Requests/WfsInbound/ConfirmPlacementOptionRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ConfirmPlacementOptionResponse](src/WalmartApIs/Models/ConfirmPlacementOptionResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmPlacementOptionError](src/WalmartApIs/Errors/ConfirmPlacementOptionError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ConfirmPlacementOptionResponse, ConfirmPlacementOptionError&gt;&gt; ConfirmPlacementOptionAsResult(ConfirmPlacementOptionRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ConfirmShipmentContentUpdatePreviewResponse&gt; ConfirmShipmentContentUpdatePreview(ConfirmShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ConfirmShipmentContentUpdatePreview(
        new ConfirmShipmentContentUpdatePreviewRequest
        {
            PlanId = "some example string",
            ShipmentId = "some example string",
            ContentUpdatePreviewId = "some example string",
        });
    // TODO: Handle 'response' of type ConfirmShipmentContentUpdatePreviewResponse
}
catch (ApiException<ConfirmShipmentContentUpdatePreviewError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ConfirmShipmentContentUpdatePreviewAsResult(
    new ConfirmShipmentContentUpdatePreviewRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        ContentUpdatePreviewId = "some example string",
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ConfirmShipmentContentUpdatePreviewResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmShipmentContentUpdatePreviewRequest](src/WalmartApIs/Requests/WfsInbound/ConfirmShipmentContentUpdatePreviewRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ConfirmShipmentContentUpdatePreviewResponse](src/WalmartApIs/Models/ConfirmShipmentContentUpdatePreviewResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmShipmentContentUpdatePreviewError](src/WalmartApIs/Errors/ConfirmShipmentContentUpdatePreviewError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ConfirmShipmentContentUpdatePreviewResponse, ConfirmShipmentContentUpdatePreviewError&gt;&gt; ConfirmShipmentContentUpdatePreviewAsResult(ConfirmShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ConfirmTransportationOptionsResponse&gt; ConfirmTransportationOptions(ConfirmTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ConfirmTransportationOptions(new ConfirmTransportationOptionsOperationRequest
    {
        PlanId = "some example string",
        Body = new ConfirmTransportationOptionsRequest
        {
            TransportationSelections = [
                new CommonTransportationSelection
                {
                    ShipmentId = "some example string",
                    TransportationOptionId = "some example string",
                },
            ],
        },
    });
    // TODO: Handle 'response' of type ConfirmTransportationOptionsResponse
}
catch (ApiException<ConfirmTransportationOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ConfirmTransportationOptionsAsResult(
    new ConfirmTransportationOptionsOperationRequest
    {
        PlanId = "some example string",
        Body = new ConfirmTransportationOptionsRequest
        {
            TransportationSelections = [
                new CommonTransportationSelection
                {
                    ShipmentId = "some example string",
                    TransportationOptionId = "some example string",
                },
            ],
        },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ConfirmTransportationOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ConfirmTransportationOptionsOperationRequest](src/WalmartApIs/Requests/WfsInbound/ConfirmTransportationOptionsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ConfirmTransportationOptionsResponse](src/WalmartApIs/Models/ConfirmTransportationOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ConfirmTransportationOptionsError](src/WalmartApIs/Errors/ConfirmTransportationOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ConfirmTransportationOptionsResponse, ConfirmTransportationOptionsError&gt;&gt; ConfirmTransportationOptionsAsResult(ConfirmTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateInboundPlanResponse&gt; CreateInboundPlan(CreateInboundPlanOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an inbound plan for items to be shipped to Walmart fulfillment centers.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.CreateInboundPlan(new CreateInboundPlanOperationRequest
    {
        Body = new CreateInboundPlanRequest
        {
            DestinationMarketplaces = ["some example string"],
            Items = [
                new CommonItemInput
                {
                    LabelOwner = CommonLabelOwner.Seller,
                    Msku = "some example string",
                    PrepOwner = CommonPrepOwner.Seller,
                    Quantity = 1,
                },
            ],
            SourceAddress = new CommonAddressInput
            {
                AddressLine1 = "some example string",
                City = "some example string",
                CountryCode = "some example string",
                Name = "some example string",
                PhoneNumber = "some example string",
                PostalCode = "some example string",
            },
        },
    });
    // TODO: Handle 'response' of type CreateInboundPlanResponse
}
catch (ApiException<CreateInboundPlanError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.CreateInboundPlanAsResult(new CreateInboundPlanOperationRequest
{
    Body = new CreateInboundPlanRequest
    {
        DestinationMarketplaces = ["some example string"],
        Items = [
            new CommonItemInput
            {
                LabelOwner = CommonLabelOwner.Seller,
                Msku = "some example string",
                PrepOwner = CommonPrepOwner.Seller,
                Quantity = 1,
            },
        ],
        SourceAddress = new CommonAddressInput
        {
            AddressLine1 = "some example string",
            City = "some example string",
            CountryCode = "some example string",
            Name = "some example string",
            PhoneNumber = "some example string",
            PostalCode = "some example string",
        },
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateInboundPlanResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateInboundPlanOperationRequest](src/WalmartApIs/Requests/WfsInbound/CreateInboundPlanOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateInboundPlanResponse](src/WalmartApIs/Models/CreateInboundPlanResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateInboundPlanError](src/WalmartApIs/Errors/CreateInboundPlanError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateInboundPlanResponse, CreateInboundPlanError&gt;&gt; CreateInboundPlanAsResult(CreateInboundPlanOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CreateMarketplaceItemLabelsResponse&gt; CreateMarketplaceItemLabels(CreateMarketplaceItemLabelsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.CreateMarketplaceItemLabels(new CreateMarketplaceItemLabelsOperationRequest
    {
        Body = new CreateMarketplaceItemLabelsRequest
        {
            LabelType = CommonLabelPrintType.StandardFormat,
            MarketplaceId = "some example string",
            MskuQuantities = [new CommonMskuQuantity { Msku = "some example string", Quantity = 1 }],
        },
    });
    // TODO: Handle 'response' of type CreateMarketplaceItemLabelsResponse
}
catch (ApiException<CreateMarketplaceItemLabelsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.CreateMarketplaceItemLabelsAsResult(new CreateMarketplaceItemLabelsOperationRequest
{
    Body = new CreateMarketplaceItemLabelsRequest
    {
        LabelType = CommonLabelPrintType.StandardFormat,
        MarketplaceId = "some example string",
        MskuQuantities = [new CommonMskuQuantity { Msku = "some example string", Quantity = 1 }],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CreateMarketplaceItemLabelsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[CreateMarketplaceItemLabelsOperationRequest](src/WalmartApIs/Requests/WfsInbound/CreateMarketplaceItemLabelsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CreateMarketplaceItemLabelsResponse](src/WalmartApIs/Models/CreateMarketplaceItemLabelsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[CreateMarketplaceItemLabelsError](src/WalmartApIs/Errors/CreateMarketplaceItemLabelsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CreateMarketplaceItemLabelsResponse, CreateMarketplaceItemLabelsError&gt;&gt; CreateMarketplaceItemLabelsAsResult(CreateMarketplaceItemLabelsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GenerateDeliveryWindowOptionsResponse&gt; GenerateDeliveryWindowOptions(GenerateDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GenerateDeliveryWindowOptions(new GenerateDeliveryWindowOptionsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GenerateDeliveryWindowOptionsResponse
}
catch (ApiException<GenerateDeliveryWindowOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GenerateDeliveryWindowOptionsAsResult(new GenerateDeliveryWindowOptionsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GenerateDeliveryWindowOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GenerateDeliveryWindowOptionsRequest](src/WalmartApIs/Requests/WfsInbound/GenerateDeliveryWindowOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GenerateDeliveryWindowOptionsResponse](src/WalmartApIs/Models/GenerateDeliveryWindowOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GenerateDeliveryWindowOptionsError](src/WalmartApIs/Errors/GenerateDeliveryWindowOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GenerateDeliveryWindowOptionsResponse, GenerateDeliveryWindowOptionsError&gt;&gt; GenerateDeliveryWindowOptionsAsResult(GenerateDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GeneratePackingOptionsResponse&gt; GeneratePackingOptions(GeneratePackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GeneratePackingOptions(new GeneratePackingOptionsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type GeneratePackingOptionsResponse
}
catch (ApiException<GeneratePackingOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GeneratePackingOptionsAsResult(new GeneratePackingOptionsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GeneratePackingOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GeneratePackingOptionsRequest](src/WalmartApIs/Requests/WfsInbound/GeneratePackingOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GeneratePackingOptionsResponse](src/WalmartApIs/Models/GeneratePackingOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GeneratePackingOptionsError](src/WalmartApIs/Errors/GeneratePackingOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GeneratePackingOptionsResponse, GeneratePackingOptionsError&gt;&gt; GeneratePackingOptionsAsResult(GeneratePackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GeneratePlacementOptionsResponse&gt; GeneratePlacementOptions(GeneratePlacementOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GeneratePlacementOptions(new GeneratePlacementOptionsOperationRequest
    {
        PlanId = "some example string",
        Body = new GeneratePlacementOptionsRequest(),
    });
    // TODO: Handle 'response' of type GeneratePlacementOptionsResponse
}
catch (ApiException<GeneratePlacementOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GeneratePlacementOptionsAsResult(new GeneratePlacementOptionsOperationRequest
{
    PlanId = "some example string",
    Body = new GeneratePlacementOptionsRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GeneratePlacementOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GeneratePlacementOptionsOperationRequest](src/WalmartApIs/Requests/WfsInbound/GeneratePlacementOptionsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GeneratePlacementOptionsResponse](src/WalmartApIs/Models/GeneratePlacementOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GeneratePlacementOptionsError](src/WalmartApIs/Errors/GeneratePlacementOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GeneratePlacementOptionsResponse, GeneratePlacementOptionsError&gt;&gt; GeneratePlacementOptionsAsResult(GeneratePlacementOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GenerateSelfShipAppointmentSlotsResponse&gt; GenerateSelfShipAppointmentSlots(GenerateSelfShipAppointmentSlotsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GenerateSelfShipAppointmentSlots(
        new GenerateSelfShipAppointmentSlotsOperationRequest
        {
            PlanId = "some example string",
            ShipmentId = "some example string",
            Body = new GenerateSelfShipAppointmentSlotsRequest(),
        });
    // TODO: Handle 'response' of type GenerateSelfShipAppointmentSlotsResponse
}
catch (ApiException<GenerateSelfShipAppointmentSlotsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GenerateSelfShipAppointmentSlotsAsResult(
    new GenerateSelfShipAppointmentSlotsOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new GenerateSelfShipAppointmentSlotsRequest(),
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GenerateSelfShipAppointmentSlotsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GenerateSelfShipAppointmentSlotsOperationRequest](src/WalmartApIs/Requests/WfsInbound/GenerateSelfShipAppointmentSlotsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GenerateSelfShipAppointmentSlotsResponse](src/WalmartApIs/Models/GenerateSelfShipAppointmentSlotsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GenerateSelfShipAppointmentSlotsError](src/WalmartApIs/Errors/GenerateSelfShipAppointmentSlotsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GenerateSelfShipAppointmentSlotsResponse, GenerateSelfShipAppointmentSlotsError&gt;&gt; GenerateSelfShipAppointmentSlotsAsResult(GenerateSelfShipAppointmentSlotsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GenerateShipmentContentUpdatePreviewsResponse&gt; GenerateShipmentContentUpdatePreviews(GenerateShipmentContentUpdatePreviewsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GenerateShipmentContentUpdatePreviews(
        new GenerateShipmentContentUpdatePreviewsOperationRequest
        {
            PlanId = "some example string",
            ShipmentId = "some example string",
            Body = new GenerateShipmentContentUpdatePreviewsRequest
            {
                Boxes = [
                    new CommonBoxUpdateInput
                    {
                        ContentInformationSource = CommonBoxContentInformationSource.BoxContentProvided,
                        Dimensions = new CommonDimensions
                        {
                            Height = 1.5d,
                            Length = 1.5d,
                            Width = 1.5d,
                            UnitOfMeasurement = CommonUnitOfMeasurement.In,
                        },
                        Quantity = 1,
                        Weight = new CommonWeight { Unit = CommonUnitOfWeight.Lb, Value = 1.5d },
                    },
                ],
                Items = [
                    new CommonItemInput
                    {
                        LabelOwner = CommonLabelOwner.Seller,
                        Msku = "some example string",
                        PrepOwner = CommonPrepOwner.Seller,
                        Quantity = 1,
                    },
                ],
            },
        });
    // TODO: Handle 'response' of type GenerateShipmentContentUpdatePreviewsResponse
}
catch (ApiException<GenerateShipmentContentUpdatePreviewsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GenerateShipmentContentUpdatePreviewsAsResult(
    new GenerateShipmentContentUpdatePreviewsOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new GenerateShipmentContentUpdatePreviewsRequest
        {
            Boxes = [
                new CommonBoxUpdateInput
                {
                    ContentInformationSource = CommonBoxContentInformationSource.BoxContentProvided,
                    Dimensions = new CommonDimensions
                    {
                        Height = 1.5d,
                        Length = 1.5d,
                        Width = 1.5d,
                        UnitOfMeasurement = CommonUnitOfMeasurement.In,
                    },
                    Quantity = 1,
                    Weight = new CommonWeight { Unit = CommonUnitOfWeight.Lb, Value = 1.5d },
                },
            ],
            Items = [
                new CommonItemInput
                {
                    LabelOwner = CommonLabelOwner.Seller,
                    Msku = "some example string",
                    PrepOwner = CommonPrepOwner.Seller,
                    Quantity = 1,
                },
            ],
        },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GenerateShipmentContentUpdatePreviewsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GenerateShipmentContentUpdatePreviewsOperationRequest](src/WalmartApIs/Requests/WfsInbound/GenerateShipmentContentUpdatePreviewsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GenerateShipmentContentUpdatePreviewsResponse](src/WalmartApIs/Models/GenerateShipmentContentUpdatePreviewsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GenerateShipmentContentUpdatePreviewsError](src/WalmartApIs/Errors/GenerateShipmentContentUpdatePreviewsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GenerateShipmentContentUpdatePreviewsResponse, GenerateShipmentContentUpdatePreviewsError&gt;&gt; GenerateShipmentContentUpdatePreviewsAsResult(GenerateShipmentContentUpdatePreviewsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GenerateTransportationOptionsResponse&gt; GenerateTransportationOptions(GenerateTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GenerateTransportationOptions(
        new GenerateTransportationOptionsOperationRequest
        {
            PlanId = "some example string",
            Body = new GenerateTransportationOptionsRequest
            {
                PlacementOptionId = "some example string",
                ShipmentTransportationConfigurations = [
                    new CommonShipmentTransportationConfiguration
                    {
                        ReadyToShipWindow = new CommonWindowInput
                        {
                            Start = DateTimeOffset.Parse("2024-01-15T09:30:00Z"),
                        },
                        ShipmentId = "some example string",
                    },
                ],
            },
        });
    // TODO: Handle 'response' of type GenerateTransportationOptionsResponse
}
catch (ApiException<GenerateTransportationOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GenerateTransportationOptionsAsResult(
    new GenerateTransportationOptionsOperationRequest
    {
        PlanId = "some example string",
        Body = new GenerateTransportationOptionsRequest
        {
            PlacementOptionId = "some example string",
            ShipmentTransportationConfigurations = [
                new CommonShipmentTransportationConfiguration
                {
                    ReadyToShipWindow = new CommonWindowInput { Start = DateTimeOffset.Parse("2024-01-15T09:30:00Z") },
                    ShipmentId = "some example string",
                },
            ],
        },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GenerateTransportationOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GenerateTransportationOptionsOperationRequest](src/WalmartApIs/Requests/WfsInbound/GenerateTransportationOptionsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GenerateTransportationOptionsResponse](src/WalmartApIs/Models/GenerateTransportationOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GenerateTransportationOptionsError](src/WalmartApIs/Errors/GenerateTransportationOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GenerateTransportationOptionsResponse, GenerateTransportationOptionsError&gt;&gt; GenerateTransportationOptionsAsResult(GenerateTransportationOptionsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetBillOfLadingResponse&gt; GetBillOfLading(GetBillOfLadingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetBillOfLading(new GetBillOfLadingRequest
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetBillOfLadingResponse
}
catch (ApiException<GetBillOfLadingError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetBillOfLadingAsResult(new GetBillOfLadingRequest
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetBillOfLadingResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetBillOfLadingRequest](src/WalmartApIs/Requests/WfsInbound/GetBillOfLadingRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetBillOfLadingResponse](src/WalmartApIs/Models/GetBillOfLadingResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetBillOfLadingError](src/WalmartApIs/Errors/GetBillOfLadingError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetBillOfLadingResponse, GetBillOfLadingError&gt;&gt; GetBillOfLadingAsResult(GetBillOfLadingRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetDeliveryChallanDocumentResponse&gt; GetDeliveryChallanDocument(GetDeliveryChallanDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetDeliveryChallanDocument(new GetDeliveryChallanDocumentRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetDeliveryChallanDocumentResponse
}
catch (ApiException<GetDeliveryChallanDocumentError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetDeliveryChallanDocumentAsResult(new GetDeliveryChallanDocumentRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetDeliveryChallanDocumentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetDeliveryChallanDocumentRequest](src/WalmartApIs/Requests/WfsInbound/GetDeliveryChallanDocumentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetDeliveryChallanDocumentResponse](src/WalmartApIs/Models/GetDeliveryChallanDocumentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetDeliveryChallanDocumentError](src/WalmartApIs/Errors/GetDeliveryChallanDocumentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetDeliveryChallanDocumentResponse, GetDeliveryChallanDocumentError&gt;&gt; GetDeliveryChallanDocumentAsResult(GetDeliveryChallanDocumentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CommonInboundOperationStatus&gt; GetInboundOperationStatus(GetInboundOperationStatusRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of an inbound plan operation, such as creating or canceling a plan.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetInboundOperationStatus(new GetInboundOperationStatusRequest
    {
        OperationId = "some example string",
    });
    // TODO: Handle 'response' of type CommonInboundOperationStatus
}
catch (ApiException<GetInboundOperationStatusError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetInboundOperationStatusAsResult(new GetInboundOperationStatusRequest
{
    OperationId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CommonInboundOperationStatus
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetInboundOperationStatusRequest](src/WalmartApIs/Requests/WfsInbound/GetInboundOperationStatusRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CommonInboundOperationStatus](src/WalmartApIs/Models/CommonInboundOperationStatus.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetInboundOperationStatusError](src/WalmartApIs/Errors/GetInboundOperationStatusError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CommonInboundOperationStatus, GetInboundOperationStatusError&gt;&gt; GetInboundOperationStatusAsResult(GetInboundOperationStatusRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;InboundPlan&gt; GetInboundPlan(GetInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of an inbound plan.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetInboundPlan(new GetInboundPlanRequest { PlanId = "some example string" });
    // TODO: Handle 'response' of type InboundPlan
}
catch (ApiException<GetInboundPlanError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetInboundPlanAsResult(new GetInboundPlanRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type InboundPlan
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetInboundPlanRequest](src/WalmartApIs/Requests/WfsInbound/GetInboundPlanRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[InboundPlan](src/WalmartApIs/Models/InboundPlan.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetInboundPlanError](src/WalmartApIs/Errors/GetInboundPlanError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;InboundPlan, GetInboundPlanError&gt;&gt; GetInboundPlanAsResult(GetInboundPlanRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetItemEligibilityPreviewResponse&gt; GetItemEligibilityPreview(GetItemEligibilityPreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether an item is eligible for the specified program.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetItemEligibilityPreview(new GetItemEligibilityPreviewRequest
    {
        ItemId = "some example string",
        Program = ProgramGetItemEligibilityPreview.Inbound,
    });
    // TODO: Handle 'response' of type GetItemEligibilityPreviewResponse
}
catch (ApiException<GetItemEligibilityPreviewError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetItemEligibilityPreviewAsResult(new GetItemEligibilityPreviewRequest
{
    ItemId = "some example string",
    Program = ProgramGetItemEligibilityPreview.Inbound,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetItemEligibilityPreviewResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetItemEligibilityPreviewRequest](src/WalmartApIs/Requests/WfsInbound/GetItemEligibilityPreviewRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetItemEligibilityPreviewResponse](src/WalmartApIs/Models/GetItemEligibilityPreviewResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetItemEligibilityPreviewError](src/WalmartApIs/Errors/GetItemEligibilityPreviewError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetItemEligibilityPreviewResponse, GetItemEligibilityPreviewError&gt;&gt; GetItemEligibilityPreviewAsResult(GetItemEligibilityPreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetLabelsResponse&gt; GetLabels(GetLabelsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns package/pallet labels for faster and more accurate shipment processing at the Walmart fulfillment center.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetLabels(new GetLabelsRequest
    {
        ShipmentId = "some example string",
        PageType = PageType.PackageLabel4X6,
        LabelType = LabelType.Unique,
    });
    // TODO: Handle 'response' of type GetLabelsResponse
}
catch (ApiException<GetLabelsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetLabelsAsResult(new GetLabelsRequest
{
    ShipmentId = "some example string",
    PageType = PageType.PackageLabel4X6,
    LabelType = LabelType.Unique,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetLabelsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetLabelsRequest](src/WalmartApIs/Requests/WfsInbound/GetLabelsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetLabelsResponse](src/WalmartApIs/Models/GetLabelsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetLabelsError](src/WalmartApIs/Errors/GetLabelsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetLabelsResponse, GetLabelsError&gt;&gt; GetLabelsAsResult(GetLabelsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetPrepInstructionsResponse&gt; GetPrepInstructions(GetPrepInstructionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetPrepInstructions(new GetPrepInstructionsRequest
    {
        ShipToCountryCode = "some example string",
    });
    // TODO: Handle 'response' of type GetPrepInstructionsResponse
}
catch (ApiException<GetPrepInstructionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetPrepInstructionsAsResult(new GetPrepInstructionsRequest
{
    ShipToCountryCode = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetPrepInstructionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetPrepInstructionsRequest](src/WalmartApIs/Requests/WfsInbound/GetPrepInstructionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetPrepInstructionsResponse](src/WalmartApIs/Models/GetPrepInstructionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetPrepInstructionsError](src/WalmartApIs/Errors/GetPrepInstructionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetPrepInstructionsResponse, GetPrepInstructionsError&gt;&gt; GetPrepInstructionsAsResult(GetPrepInstructionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetSelfShipAppointmentSlotsResponse&gt; GetSelfShipAppointmentSlots(GetSelfShipAppointmentSlotsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetSelfShipAppointmentSlots(new GetSelfShipAppointmentSlotsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetSelfShipAppointmentSlotsResponse
}
catch (ApiException<GetSelfShipAppointmentSlotsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetSelfShipAppointmentSlotsAsResult(new GetSelfShipAppointmentSlotsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetSelfShipAppointmentSlotsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetSelfShipAppointmentSlotsRequest](src/WalmartApIs/Requests/WfsInbound/GetSelfShipAppointmentSlotsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetSelfShipAppointmentSlotsResponse](src/WalmartApIs/Models/GetSelfShipAppointmentSlotsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetSelfShipAppointmentSlotsError](src/WalmartApIs/Errors/GetSelfShipAppointmentSlotsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetSelfShipAppointmentSlotsResponse, GetSelfShipAppointmentSlotsError&gt;&gt; GetSelfShipAppointmentSlotsAsResult(GetSelfShipAppointmentSlotsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CommonShipment&gt; GetShipment(GetShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetShipment(new GetShipmentRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type CommonShipment
}
catch (ApiException<GetShipmentError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetShipmentAsResult(new GetShipmentRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CommonShipment
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentRequest](src/WalmartApIs/Requests/WfsInbound/GetShipmentRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CommonShipment](src/WalmartApIs/Models/CommonShipment.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentError](src/WalmartApIs/Errors/GetShipmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CommonShipment, GetShipmentError&gt;&gt; GetShipmentAsResult(GetShipmentRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;CommonContentUpdatePreview&gt; GetShipmentContentUpdatePreview(GetShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetShipmentContentUpdatePreview(new GetShipmentContentUpdatePreviewRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        ContentUpdatePreviewId = "some example string",
    });
    // TODO: Handle 'response' of type CommonContentUpdatePreview
}
catch (ApiException<GetShipmentContentUpdatePreviewError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetShipmentContentUpdatePreviewAsResult(new GetShipmentContentUpdatePreviewRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    ContentUpdatePreviewId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type CommonContentUpdatePreview
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentContentUpdatePreviewRequest](src/WalmartApIs/Requests/WfsInbound/GetShipmentContentUpdatePreviewRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[CommonContentUpdatePreview](src/WalmartApIs/Models/CommonContentUpdatePreview.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentContentUpdatePreviewError](src/WalmartApIs/Errors/GetShipmentContentUpdatePreviewError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;CommonContentUpdatePreview, GetShipmentContentUpdatePreviewError&gt;&gt; GetShipmentContentUpdatePreviewAsResult(GetShipmentContentUpdatePreviewRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetShipmentItemsResponse&gt; GetShipmentItems(GetShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

: net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike `getShipmentItemsByShipmentId` and `listShipmentItems`, this op is NOT shipment- or plan-scoped -- it searches item rows across ALL of a seller's shipments, date- filtered. Field naming deliberately uses the Amazon SP-API-parity names `sellerSku`/ `fulfillmentNetworkSKU` (per explicit mapping instructions) rather than the `msku`/`fnsku` shorthand its shipment-/plan-scoped siblings settled on -- this is a genuinely new v4 response shape with no naming precedent of its own to preserve.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetShipmentItems(new GetShipmentItemsRequest());
    // TODO: Handle 'response' of type GetShipmentItemsResponse
}
catch (ApiException<GetShipmentItemsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetShipmentItemsAsResult(new GetShipmentItemsRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetShipmentItemsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentItemsRequest](src/WalmartApIs/Requests/WfsInbound/GetShipmentItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetShipmentItemsResponse](src/WalmartApIs/Models/GetShipmentItemsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentItemsError](src/WalmartApIs/Errors/GetShipmentItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetShipmentItemsResponse, GetShipmentItemsError&gt;&gt; GetShipmentItemsAsResult(GetShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetShipmentItemsByShipmentIdResponse&gt; GetShipmentItemsByShipmentId(GetShipmentItemsByShipmentIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

: net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike listShipmentItems, this op is NOT inboundPlan-scoped -- it reads a CONFIRMED shipment directly by shipmentId (the upstream shipmentRefId / externalReferenceId), with no draft-lookup fallback.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetShipmentItemsByShipmentId(new GetShipmentItemsByShipmentIdRequest
    {
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type GetShipmentItemsByShipmentIdResponse
}
catch (ApiException<GetShipmentItemsByShipmentIdError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetShipmentItemsByShipmentIdAsResult(new GetShipmentItemsByShipmentIdRequest
{
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetShipmentItemsByShipmentIdResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentItemsByShipmentIdRequest](src/WalmartApIs/Requests/WfsInbound/GetShipmentItemsByShipmentIdRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetShipmentItemsByShipmentIdResponse](src/WalmartApIs/Models/GetShipmentItemsByShipmentIdResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentItemsByShipmentIdError](src/WalmartApIs/Errors/GetShipmentItemsByShipmentIdError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetShipmentItemsByShipmentIdResponse, GetShipmentItemsByShipmentIdError&gt;&gt; GetShipmentItemsByShipmentIdAsResult(GetShipmentItemsByShipmentIdRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;GetShipmentsResponse&gt; GetShipments(GetShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

: net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike every shipment op above, this is NOT plan- or shipment-scoped -- it searches across ALL of a seller's shipments. Behavior is driven by `queryType`:
  - `SHIPMENT`: requires exactly one of `shipmentIdList` or `shipmentStatusList` (never
    both, never neither -- , tightened to match an upstream spec update).
  - `DATE_RANGE`: requires `lastUpdatedAfter` (`lastUpdatedBefore` is optional);
    `shipmentStatusList` may be supplied as an additional filter.
  - `NEXT_TOKEN`: requires `paginationToken` (the value returned in a previous response's
    `pagination.nextToken`) to fetch the next page of the SAME query; resend the original
    `shipmentIdList`/`shipmentStatusList`/`lastUpdatedAfter`/`lastUpdatedBefore` filters,
    since `paginationToken` only encodes the paging cursor, not the filters themselves.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.GetShipments(new GetShipmentsRequest
    {
        QueryType = ShipmentsQueryType.Shipment,
    });
    // TODO: Handle 'response' of type GetShipmentsResponse
}
catch (ApiException<GetShipmentsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.GetShipmentsAsResult(new GetShipmentsRequest
{
    QueryType = ShipmentsQueryType.Shipment,
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type GetShipmentsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[GetShipmentsRequest](src/WalmartApIs/Requests/WfsInbound/GetShipmentsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[GetShipmentsResponse](src/WalmartApIs/Models/GetShipmentsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[GetShipmentsError](src/WalmartApIs/Errors/GetShipmentsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;GetShipmentsResponse, GetShipmentsError&gt;&gt; GetShipmentsAsResult(GetShipmentsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListDeliveryWindowOptionsResponse&gt; ListDeliveryWindowOptions(ListDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListDeliveryWindowOptions(new ListDeliveryWindowOptionsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type ListDeliveryWindowOptionsResponse
}
catch (ApiException<ListDeliveryWindowOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListDeliveryWindowOptionsAsResult(new ListDeliveryWindowOptionsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListDeliveryWindowOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListDeliveryWindowOptionsRequest](src/WalmartApIs/Requests/WfsInbound/ListDeliveryWindowOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListDeliveryWindowOptionsResponse](src/WalmartApIs/Models/ListDeliveryWindowOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListDeliveryWindowOptionsError](src/WalmartApIs/Errors/ListDeliveryWindowOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListDeliveryWindowOptionsResponse, ListDeliveryWindowOptionsError&gt;&gt; ListDeliveryWindowOptionsAsResult(ListDeliveryWindowOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListInboundPlanBoxesResponse&gt; ListInboundPlanBoxes(ListInboundPlanBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of shipping boxes included in an inbound plan.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListInboundPlanBoxes(new ListInboundPlanBoxesRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListInboundPlanBoxesResponse
}
catch (ApiException<ListInboundPlanBoxesError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListInboundPlanBoxesAsResult(new ListInboundPlanBoxesRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListInboundPlanBoxesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListInboundPlanBoxesRequest](src/WalmartApIs/Requests/WfsInbound/ListInboundPlanBoxesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListInboundPlanBoxesResponse](src/WalmartApIs/Models/ListInboundPlanBoxesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListInboundPlanBoxesError](src/WalmartApIs/Errors/ListInboundPlanBoxesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListInboundPlanBoxesResponse, ListInboundPlanBoxesError&gt;&gt; ListInboundPlanBoxesAsResult(ListInboundPlanBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListInboundPlanItemsResponse&gt; ListInboundPlanItems(ListInboundPlanItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of items in an inbound plan.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListInboundPlanItems(new ListInboundPlanItemsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListInboundPlanItemsResponse
}
catch (ApiException<ListInboundPlanItemsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListInboundPlanItemsAsResult(new ListInboundPlanItemsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListInboundPlanItemsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListInboundPlanItemsRequest](src/WalmartApIs/Requests/WfsInbound/ListInboundPlanItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListInboundPlanItemsResponse](src/WalmartApIs/Models/ListInboundPlanItemsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListInboundPlanItemsError](src/WalmartApIs/Errors/ListInboundPlanItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListInboundPlanItemsResponse, ListInboundPlanItemsError&gt;&gt; ListInboundPlanItemsAsResult(ListInboundPlanItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListInboundPlanPalletsResponse&gt; ListInboundPlanPallets(ListInboundPlanPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListInboundPlanPallets(new ListInboundPlanPalletsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListInboundPlanPalletsResponse
}
catch (ApiException<ListInboundPlanPalletsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListInboundPlanPalletsAsResult(new ListInboundPlanPalletsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListInboundPlanPalletsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListInboundPlanPalletsRequest](src/WalmartApIs/Requests/WfsInbound/ListInboundPlanPalletsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListInboundPlanPalletsResponse](src/WalmartApIs/Models/ListInboundPlanPalletsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListInboundPlanPalletsError](src/WalmartApIs/Errors/ListInboundPlanPalletsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListInboundPlanPalletsResponse, ListInboundPlanPalletsError&gt;&gt; ListInboundPlanPalletsAsResult(ListInboundPlanPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListInboundPlansResponse&gt; ListInboundPlans(ListInboundPlansRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of inbound plans. Filter by status, sort the results, and use `paginationToken` to retrieve subsequent pages.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListInboundPlans(new ListInboundPlansRequest());
    // TODO: Handle 'response' of type ListInboundPlansResponse
}
catch (ApiException<ListInboundPlansError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListInboundPlansAsResult(new ListInboundPlansRequest());
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListInboundPlansResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListInboundPlansRequest](src/WalmartApIs/Requests/WfsInbound/ListInboundPlansRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListInboundPlansResponse](src/WalmartApIs/Models/ListInboundPlansResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListInboundPlansError](src/WalmartApIs/Errors/ListInboundPlansError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListInboundPlansResponse, ListInboundPlansError&gt;&gt; ListInboundPlansAsResult(ListInboundPlansRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListItemComplianceDetailsResponse&gt; ListItemComplianceDetails(ListItemComplianceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListItemComplianceDetails(new ListItemComplianceDetailsRequest
    {
        Mskus = ["some example string"],
        MarketplaceId = "some example string",
    });
    // TODO: Handle 'response' of type ListItemComplianceDetailsResponse
}
catch (ApiException<ListItemComplianceDetailsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListItemComplianceDetailsAsResult(new ListItemComplianceDetailsRequest
{
    Mskus = ["some example string"],
    MarketplaceId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListItemComplianceDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListItemComplianceDetailsRequest](src/WalmartApIs/Requests/WfsInbound/ListItemComplianceDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListItemComplianceDetailsResponse](src/WalmartApIs/Models/ListItemComplianceDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListItemComplianceDetailsError](src/WalmartApIs/Errors/ListItemComplianceDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListItemComplianceDetailsResponse, ListItemComplianceDetailsError&gt;&gt; ListItemComplianceDetailsAsResult(ListItemComplianceDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListPackingGroupBoxesResponse&gt; ListPackingGroupBoxes(ListPackingGroupBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListPackingGroupBoxes(new ListPackingGroupBoxesRequest
    {
        PlanId = "some example string",
        PackingGroupId = "some example string",
    });
    // TODO: Handle 'response' of type ListPackingGroupBoxesResponse
}
catch (ApiException<ListPackingGroupBoxesError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListPackingGroupBoxesAsResult(new ListPackingGroupBoxesRequest
{
    PlanId = "some example string",
    PackingGroupId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListPackingGroupBoxesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListPackingGroupBoxesRequest](src/WalmartApIs/Requests/WfsInbound/ListPackingGroupBoxesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListPackingGroupBoxesResponse](src/WalmartApIs/Models/ListPackingGroupBoxesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListPackingGroupBoxesError](src/WalmartApIs/Errors/ListPackingGroupBoxesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListPackingGroupBoxesResponse, ListPackingGroupBoxesError&gt;&gt; ListPackingGroupBoxesAsResult(ListPackingGroupBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListPackingGroupItemsResponse&gt; ListPackingGroupItems(ListPackingGroupItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListPackingGroupItems(new ListPackingGroupItemsRequest
    {
        PlanId = "some example string",
        PackingGroupId = "some example string",
    });
    // TODO: Handle 'response' of type ListPackingGroupItemsResponse
}
catch (ApiException<ListPackingGroupItemsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListPackingGroupItemsAsResult(new ListPackingGroupItemsRequest
{
    PlanId = "some example string",
    PackingGroupId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListPackingGroupItemsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListPackingGroupItemsRequest](src/WalmartApIs/Requests/WfsInbound/ListPackingGroupItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListPackingGroupItemsResponse](src/WalmartApIs/Models/ListPackingGroupItemsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListPackingGroupItemsError](src/WalmartApIs/Errors/ListPackingGroupItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListPackingGroupItemsResponse, ListPackingGroupItemsError&gt;&gt; ListPackingGroupItemsAsResult(ListPackingGroupItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListPackingOptionsResponse&gt; ListPackingOptions(ListPackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListPackingOptions(new ListPackingOptionsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListPackingOptionsResponse
}
catch (ApiException<ListPackingOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListPackingOptionsAsResult(new ListPackingOptionsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListPackingOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListPackingOptionsRequest](src/WalmartApIs/Requests/WfsInbound/ListPackingOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListPackingOptionsResponse](src/WalmartApIs/Models/ListPackingOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListPackingOptionsError](src/WalmartApIs/Errors/ListPackingOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListPackingOptionsResponse, ListPackingOptionsError&gt;&gt; ListPackingOptionsAsResult(ListPackingOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListPlacementOptionsResponse&gt; ListPlacementOptions(ListPlacementOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListPlacementOptions(new ListPlacementOptionsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListPlacementOptionsResponse
}
catch (ApiException<ListPlacementOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListPlacementOptionsAsResult(new ListPlacementOptionsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListPlacementOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListPlacementOptionsRequest](src/WalmartApIs/Requests/WfsInbound/ListPlacementOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListPlacementOptionsResponse](src/WalmartApIs/Models/ListPlacementOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListPlacementOptionsError](src/WalmartApIs/Errors/ListPlacementOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListPlacementOptionsResponse, ListPlacementOptionsError&gt;&gt; ListPlacementOptionsAsResult(ListPlacementOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListPrepDetailsResponse&gt; ListPrepDetails(ListPrepDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListPrepDetails(new ListPrepDetailsRequest
    {
        MarketplaceId = "some example string",
        Mskus = ["some example string"],
    });
    // TODO: Handle 'response' of type ListPrepDetailsResponse
}
catch (ApiException<ListPrepDetailsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListPrepDetailsAsResult(new ListPrepDetailsRequest
{
    MarketplaceId = "some example string",
    Mskus = ["some example string"],
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListPrepDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListPrepDetailsRequest](src/WalmartApIs/Requests/WfsInbound/ListPrepDetailsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListPrepDetailsResponse](src/WalmartApIs/Models/ListPrepDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListPrepDetailsError](src/WalmartApIs/Errors/ListPrepDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListPrepDetailsResponse, ListPrepDetailsError&gt;&gt; ListPrepDetailsAsResult(ListPrepDetailsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListShipmentBoxesResponse&gt; ListShipmentBoxes(ListShipmentBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListShipmentBoxes(new ListShipmentBoxesRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type ListShipmentBoxesResponse
}
catch (ApiException<ListShipmentBoxesError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListShipmentBoxesAsResult(new ListShipmentBoxesRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListShipmentBoxesResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListShipmentBoxesRequest](src/WalmartApIs/Requests/WfsInbound/ListShipmentBoxesRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListShipmentBoxesResponse](src/WalmartApIs/Models/ListShipmentBoxesResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListShipmentBoxesError](src/WalmartApIs/Errors/ListShipmentBoxesError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListShipmentBoxesResponse, ListShipmentBoxesError&gt;&gt; ListShipmentBoxesAsResult(ListShipmentBoxesRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListShipmentContentUpdatePreviewsResponse&gt; ListShipmentContentUpdatePreviews(ListShipmentContentUpdatePreviewsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListShipmentContentUpdatePreviews(
        new ListShipmentContentUpdatePreviewsRequest
        {
            PlanId = "some example string",
            ShipmentId = "some example string",
        });
    // TODO: Handle 'response' of type ListShipmentContentUpdatePreviewsResponse
}
catch (ApiException<ListShipmentContentUpdatePreviewsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListShipmentContentUpdatePreviewsAsResult(
    new ListShipmentContentUpdatePreviewsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListShipmentContentUpdatePreviewsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListShipmentContentUpdatePreviewsRequest](src/WalmartApIs/Requests/WfsInbound/ListShipmentContentUpdatePreviewsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListShipmentContentUpdatePreviewsResponse](src/WalmartApIs/Models/ListShipmentContentUpdatePreviewsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListShipmentContentUpdatePreviewsError](src/WalmartApIs/Errors/ListShipmentContentUpdatePreviewsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListShipmentContentUpdatePreviewsResponse, ListShipmentContentUpdatePreviewsError&gt;&gt; ListShipmentContentUpdatePreviewsAsResult(ListShipmentContentUpdatePreviewsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListShipmentItemsResponse&gt; ListShipmentItems(ListShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListShipmentItems(new ListShipmentItemsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type ListShipmentItemsResponse
}
catch (ApiException<ListShipmentItemsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListShipmentItemsAsResult(new ListShipmentItemsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListShipmentItemsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListShipmentItemsRequest](src/WalmartApIs/Requests/WfsInbound/ListShipmentItemsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListShipmentItemsResponse](src/WalmartApIs/Models/ListShipmentItemsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListShipmentItemsError](src/WalmartApIs/Errors/ListShipmentItemsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListShipmentItemsResponse, ListShipmentItemsError&gt;&gt; ListShipmentItemsAsResult(ListShipmentItemsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListShipmentPalletsResponse&gt; ListShipmentPallets(ListShipmentPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListShipmentPallets(new ListShipmentPalletsRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
    });
    // TODO: Handle 'response' of type ListShipmentPalletsResponse
}
catch (ApiException<ListShipmentPalletsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListShipmentPalletsAsResult(new ListShipmentPalletsRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListShipmentPalletsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListShipmentPalletsRequest](src/WalmartApIs/Requests/WfsInbound/ListShipmentPalletsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListShipmentPalletsResponse](src/WalmartApIs/Models/ListShipmentPalletsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListShipmentPalletsError](src/WalmartApIs/Errors/ListShipmentPalletsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListShipmentPalletsResponse, ListShipmentPalletsError&gt;&gt; ListShipmentPalletsAsResult(ListShipmentPalletsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ListTransportationOptionsResponse&gt; ListTransportationOptions(ListTransportationOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ListTransportationOptions(new ListTransportationOptionsRequest
    {
        PlanId = "some example string",
    });
    // TODO: Handle 'response' of type ListTransportationOptionsResponse
}
catch (ApiException<ListTransportationOptionsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ListTransportationOptionsAsResult(new ListTransportationOptionsRequest
{
    PlanId = "some example string",
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ListTransportationOptionsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ListTransportationOptionsRequest](src/WalmartApIs/Requests/WfsInbound/ListTransportationOptionsRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ListTransportationOptionsResponse](src/WalmartApIs/Models/ListTransportationOptionsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ListTransportationOptionsError](src/WalmartApIs/Errors/ListTransportationOptionsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ListTransportationOptionsResponse, ListTransportationOptionsError&gt;&gt; ListTransportationOptionsAsResult(ListTransportationOptionsRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;ScheduleSelfShipAppointmentResponse&gt; ScheduleSelfShipAppointment(ScheduleSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.ScheduleSelfShipAppointment(new ScheduleSelfShipAppointmentOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        SlotId = "some example string",
        Body = new ScheduleSelfShipAppointmentRequest(),
    });
    // TODO: Handle 'response' of type ScheduleSelfShipAppointmentResponse
}
catch (ApiException<ScheduleSelfShipAppointmentError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.ScheduleSelfShipAppointmentAsResult(new ScheduleSelfShipAppointmentOperationRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    SlotId = "some example string",
    Body = new ScheduleSelfShipAppointmentRequest(),
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type ScheduleSelfShipAppointmentResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[ScheduleSelfShipAppointmentOperationRequest](src/WalmartApIs/Requests/WfsInbound/ScheduleSelfShipAppointmentOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[ScheduleSelfShipAppointmentResponse](src/WalmartApIs/Models/ScheduleSelfShipAppointmentResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[ScheduleSelfShipAppointmentError](src/WalmartApIs/Errors/ScheduleSelfShipAppointmentError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;ScheduleSelfShipAppointmentResponse, ScheduleSelfShipAppointmentError&gt;&gt; ScheduleSelfShipAppointmentAsResult(ScheduleSelfShipAppointmentOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;SetPackingInformationResponse&gt; SetPackingInformation(SetPackingInformationOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.SetPackingInformation(new SetPackingInformationOperationRequest
    {
        PlanId = "some example string",
        Body = new SetPackingInformationRequest
        {
            PackageGroupings = [
                new CommonPackageGroupingInput
                {
                    Boxes = [
                        new CommonBoxInput
                        {
                            ContentInformationSource = CommonBoxContentInformationSource.BoxContentProvided,
                            Dimensions = new CommonDimensions
                            {
                                Height = 1.5d,
                                Length = 1.5d,
                                Width = 1.5d,
                                UnitOfMeasurement = CommonUnitOfMeasurement.In,
                            },
                            Quantity = 1,
                            Weight = new CommonWeight { Unit = CommonUnitOfWeight.Lb, Value = 1.5d },
                        },
                    ],
                },
            ],
        },
    });
    // TODO: Handle 'response' of type SetPackingInformationResponse
}
catch (ApiException<SetPackingInformationError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.SetPackingInformationAsResult(new SetPackingInformationOperationRequest
{
    PlanId = "some example string",
    Body = new SetPackingInformationRequest
    {
        PackageGroupings = [
            new CommonPackageGroupingInput
            {
                Boxes = [
                    new CommonBoxInput
                    {
                        ContentInformationSource = CommonBoxContentInformationSource.BoxContentProvided,
                        Dimensions = new CommonDimensions
                        {
                            Height = 1.5d,
                            Length = 1.5d,
                            Width = 1.5d,
                            UnitOfMeasurement = CommonUnitOfMeasurement.In,
                        },
                        Quantity = 1,
                        Weight = new CommonWeight { Unit = CommonUnitOfWeight.Lb, Value = 1.5d },
                    },
                ],
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SetPackingInformationResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SetPackingInformationOperationRequest](src/WalmartApIs/Requests/WfsInbound/SetPackingInformationOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SetPackingInformationResponse](src/WalmartApIs/Models/SetPackingInformationResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SetPackingInformationError](src/WalmartApIs/Errors/SetPackingInformationError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SetPackingInformationResponse, SetPackingInformationError&gt;&gt; SetPackingInformationAsResult(SetPackingInformationOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;SetPrepDetailsResponse&gt; SetPrepDetails(SetPrepDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.SetPrepDetails(new SetPrepDetailsOperationRequest
    {
        Body = new SetPrepDetailsRequest
        {
            MarketplaceId = "some example string",
            MskuPrepDetails = [
                new CommonMskuPrepDetailInput
                {
                    Msku = "some example string",
                    PrepCategory = CommonPrepCategory.Adult,
                    PrepTypes = [CommonPrepType.ItemBlackShrinkwrap],
                },
            ],
        },
    });
    // TODO: Handle 'response' of type SetPrepDetailsResponse
}
catch (ApiException<SetPrepDetailsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.SetPrepDetailsAsResult(new SetPrepDetailsOperationRequest
{
    Body = new SetPrepDetailsRequest
    {
        MarketplaceId = "some example string",
        MskuPrepDetails = [
            new CommonMskuPrepDetailInput
            {
                Msku = "some example string",
                PrepCategory = CommonPrepCategory.Adult,
                PrepTypes = [CommonPrepType.ItemBlackShrinkwrap],
            },
        ],
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type SetPrepDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[SetPrepDetailsOperationRequest](src/WalmartApIs/Requests/WfsInbound/SetPrepDetailsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[SetPrepDetailsResponse](src/WalmartApIs/Models/SetPrepDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[SetPrepDetailsError](src/WalmartApIs/Errors/SetPrepDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;SetPrepDetailsResponse, SetPrepDetailsError&gt;&gt; SetPrepDetailsAsResult(SetPrepDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task UpdateInboundPlanName(UpdateInboundPlanNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name of an existing inbound plan.

</dd>
</dl>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.WfsInbound.UpdateInboundPlanName(new UpdateInboundPlanNameOperationRequest
    {
        PlanId = "some example string",
        Body = new UpdateInboundPlanNameRequest { Name = "some example string" },
    });
}
catch (ApiException<UpdateInboundPlanNameError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.UpdateInboundPlanNameAsResult(new UpdateInboundPlanNameOperationRequest
{
    PlanId = "some example string",
    Body = new UpdateInboundPlanNameRequest { Name = "some example string" },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateInboundPlanNameOperationRequest](src/WalmartApIs/Requests/WfsInbound/UpdateInboundPlanNameOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateInboundPlanNameError](src/WalmartApIs/Errors/UpdateInboundPlanNameError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, UpdateInboundPlanNameError&gt;&gt; UpdateInboundPlanNameAsResult(UpdateInboundPlanNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateItemComplianceDetailsResponse&gt; UpdateItemComplianceDetails(UpdateItemComplianceDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.UpdateItemComplianceDetails(new UpdateItemComplianceDetailsOperationRequest
    {
        MarketplaceId = "some example string",
        Body = new UpdateItemComplianceDetailsRequest
        {
            Msku = "some example string",
            TaxDetails = new CommonTaxDetails(),
        },
    });
    // TODO: Handle 'response' of type UpdateItemComplianceDetailsResponse
}
catch (ApiException<UpdateItemComplianceDetailsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.UpdateItemComplianceDetailsAsResult(new UpdateItemComplianceDetailsOperationRequest
{
    MarketplaceId = "some example string",
    Body = new UpdateItemComplianceDetailsRequest { Msku = "some example string", TaxDetails = new CommonTaxDetails() },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateItemComplianceDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateItemComplianceDetailsOperationRequest](src/WalmartApIs/Requests/WfsInbound/UpdateItemComplianceDetailsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateItemComplianceDetailsResponse](src/WalmartApIs/Models/UpdateItemComplianceDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateItemComplianceDetailsError](src/WalmartApIs/Errors/UpdateItemComplianceDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateItemComplianceDetailsResponse, UpdateItemComplianceDetailsError&gt;&gt; UpdateItemComplianceDetailsAsResult(UpdateItemComplianceDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task UpdateShipmentName(UpdateShipmentNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    await client.WfsInbound.UpdateShipmentName(new UpdateShipmentNameOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new UpdateShipmentNameRequest { Name = "some example string" },
    });
}
catch (ApiException<UpdateShipmentNameError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.UpdateShipmentNameAsResult(new UpdateShipmentNameOperationRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    Body = new UpdateShipmentNameRequest { Name = "some example string" },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateShipmentNameOperationRequest](src/WalmartApIs/Requests/WfsInbound/UpdateShipmentNameOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: No content

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateShipmentNameError](src/WalmartApIs/Errors/UpdateShipmentNameError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;VoidResponse, UpdateShipmentNameError&gt;&gt; UpdateShipmentNameAsResult(UpdateShipmentNameOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateShipmentSourceAddressResponse&gt; UpdateShipmentSourceAddress(UpdateShipmentSourceAddressOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.UpdateShipmentSourceAddress(new UpdateShipmentSourceAddressOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new UpdateShipmentSourceAddressRequest
        {
            Address = new AddressInput
            {
                AddressLine1 = "some example string",
                City = "some example string",
                CountryCode = "some example string",
                Name = "some example string",
                PhoneNumber = "some example string",
                PostalCode = "some example string",
            },
        },
    });
    // TODO: Handle 'response' of type UpdateShipmentSourceAddressResponse
}
catch (ApiException<UpdateShipmentSourceAddressError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.UpdateShipmentSourceAddressAsResult(new UpdateShipmentSourceAddressOperationRequest
{
    PlanId = "some example string",
    ShipmentId = "some example string",
    Body = new UpdateShipmentSourceAddressRequest
    {
        Address = new AddressInput
        {
            AddressLine1 = "some example string",
            City = "some example string",
            CountryCode = "some example string",
            Name = "some example string",
            PhoneNumber = "some example string",
            PostalCode = "some example string",
        },
    },
});
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateShipmentSourceAddressResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateShipmentSourceAddressOperationRequest](src/WalmartApIs/Requests/WfsInbound/UpdateShipmentSourceAddressOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateShipmentSourceAddressResponse](src/WalmartApIs/Models/UpdateShipmentSourceAddressResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateShipmentSourceAddressError](src/WalmartApIs/Errors/UpdateShipmentSourceAddressError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateShipmentSourceAddressResponse, UpdateShipmentSourceAddressError&gt;&gt; UpdateShipmentSourceAddressAsResult(UpdateShipmentSourceAddressOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>Task&lt;UpdateShipmentTrackingDetailsResponse&gt; UpdateShipmentTrackingDetails(UpdateShipmentTrackingDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code></summary>

<dl>
<dd>

### Usage

<dl>
<dd>

```csharp
try
{
    var response = await client.WfsInbound.UpdateShipmentTrackingDetails(
        new UpdateShipmentTrackingDetailsOperationRequest
        {
            PlanId = "some example string",
            ShipmentId = "some example string",
            Body = new UpdateShipmentTrackingDetailsRequest { TrackingDetails = new CommonTrackingDetailsInput() },
        });
    // TODO: Handle 'response' of type UpdateShipmentTrackingDetailsResponse
}
catch (ApiException<UpdateShipmentTrackingDetailsError> ex)
{
    if (ex.Error.TryGetCommonErrorListFulfillmentInboundPlans(out var error))
    {
        // TODO: Handle 'error' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Usage as result

<dl>
<dd>

```csharp
var result = await client.WfsInbound.UpdateShipmentTrackingDetailsAsResult(
    new UpdateShipmentTrackingDetailsOperationRequest
    {
        PlanId = "some example string",
        ShipmentId = "some example string",
        Body = new UpdateShipmentTrackingDetailsRequest { TrackingDetails = new CommonTrackingDetailsInput() },
    });
// TODO: Use 'result.StatusCode' and 'result.Headers' to read the raw response status and headers
if (result.TryGetResponse(out var response))
{
    // TODO: Handle 'response' of type UpdateShipmentTrackingDetailsResponse
}
else if (result.TryGetError(out var error))
{
    if (error.TryGetCommonErrorListFulfillmentInboundPlans(out var payload))
    {
        // TODO: Handle 'payload' of type CommonErrorListFulfillmentInboundPlans
    }
}
```

</dd>
</dl>

### Request

<dl>
<dd>

<code>[UpdateShipmentTrackingDetailsOperationRequest](src/WalmartApIs/Requests/WfsInbound/UpdateShipmentTrackingDetailsOperationRequest.cs)</code>

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[UpdateShipmentTrackingDetailsResponse](src/WalmartApIs/Models/UpdateShipmentTrackingDetailsResponse.cs)</code>

**OnError**: <code>[ApiException](src/WalmartApIs/Core/Exceptions/ApiException.cs)&lt;[UpdateShipmentTrackingDetailsError](src/WalmartApIs/Errors/UpdateShipmentTrackingDetailsError.cs)&gt;</code>

**AsResult**: <code>Task&lt;ApiResult&lt;UpdateShipmentTrackingDetailsResponse, UpdateShipmentTrackingDetailsError&gt;&gt; UpdateShipmentTrackingDetailsAsResult(UpdateShipmentTrackingDetailsOperationRequest request, RequestOptions? requestOptions = null, CancellationToken cancellationToken = default);</code>

</dd>
</dl>

</dd>
</dl>

</details>

