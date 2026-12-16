# Reference

> Source: [WalmartApIsClient](src/client.ts)

## Authorization

> Source: [Authorization](src/resources/authorization.ts)

<details>
<summary><code>createToken(request: Authorization.CreateTokenRequest, options?: RequestOptions): ApiPromise&lt;TokenResponse, Authorization.CreateTokenError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authorization.createToken({ grantType: GrantType.ClientCredentials });
  // TODO: Handle 'response' of type TokenResponse
} catch (err) {
  // TODO: Handle 'err' of type Authorization.CreateTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authorization
  .createToken({ grantType: GrantType.ClientCredentials })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xoTenant?</code> | <code>string</code> | One supported market for the issued access token. Comma-separated values are rejected. |
| <code>grantType</code> | <code>[GrantType](src/models/grant-type.ts)</code> | OAuth grant type used to request the access token. |
| <code>clientId?</code> | <code>string</code> | Client ID for the application. Provide this property when using client credentials in the request body or when required for a public client. Omit it from the request body when using HTTP Basic authentication. |
| <code>clientSecret?</code> | <code>string</code> | Client secret used to authenticate a confidential client with credentials in the request body. Omit for public clients and when using HTTP Basic authentication. Treat as a secret and do not log it. |
| <code>code?</code> | <code>string</code> | Authorization code returned by Walmart Account Login. Used with the `authorization_code` grant. |
| <code>codeVerifier?</code> | <code>string</code> | PKCE verifier associated with the `code_challenge` from the authorization<br>request. Required for public clients using the `authorization_code` grant<br>and recommended for all clients. Confidential clients can omit this<br>property only when authenticating at the token operation and providing<br>`redirect_uri`. |
| <code>refreshToken?</code> | <code>string</code> | Previously issued refresh token used with the `refresh_token` grant. Treat as a secret and do not log it. |
| <code>redirectUri?</code> | <code>string</code> | Redirect URI for the authorization flow. Required when a confidential<br>client uses the `authorization_code` grant without `code_verifier`. |
| <code>scope?</code> | <code>string</code> | Requested OAuth scope. For `client_credentials`, this property is<br>accepted but does not reduce the access provisioned for the client,<br>and the response does not echo the value. For `refresh_token`, the<br>requested scope must not exceed the scope originally granted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authorization.createToken(request)`

- **OnSuccess**: <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: throws <code>[Authorization.CreateTokenError](src/resources/authorization.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authorization.createToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenResponse, Authorization.CreateTokenError&gt;</code>, with `result.value` of type <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Catalog

> Source: [Catalog](src/resources/catalog.ts)

<details>
<summary><code>getCatalogItem(request: Catalog.GetCatalogItemRequest, options?: RequestOptions): ApiPromise&lt;Item, Catalog.GetCatalogItemError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.catalog.getCatalogItem({
    gtin: "00000000000000",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type Item
} catch (err) {
  // TODO: Handle 'err' of type Catalog.GetCatalogItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.catalog
  .getCatalogItem({ gtin: "00000000000000", marketplaceIds: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Item
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gtin</code> | <code>string</code> | Specifies the 14-digit GTIN to retrieve. |
| <code>marketplaceIds</code> | <code>string[]</code> | Walmart Marketplace identifiers that scope the request. Use `WALMART_US` for the US marketplace. |
| <code>includedData?</code> | <code>[IncludedDatum](src/models/included-datum.ts)[]</code> | Product information sections to include in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.catalog.getCatalogItem(request)`

- **OnSuccess**: <code>[Item](src/models/item.ts)</code>
- **OnError**: throws <code>[Catalog.GetCatalogItemError](src/resources/catalog.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.catalog.getCatalogItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Item, Catalog.GetCatalogItemError&gt;</code>, with `result.value` of type <code>[Item](src/models/item.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchCatalogItems(request: Catalog.SearchCatalogItemsRequest, options?: RequestOptions): ApiPromise&lt;ItemSearchResults, Catalog.SearchCatalogItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches the Walmart Marketplace catalog using keywords or item identifiers, including Walmart Item IDs, Global Trade Item Numbers (GTINs),
Universal Product Codes (UPCs), and seller SKUs. Returns matching catalog items and requested product information for the specified marketplace.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.catalog.searchCatalogItems({ marketplaceIds: ["some example string"] });
  // TODO: Handle 'response' of type ItemSearchResults
} catch (err) {
  // TODO: Handle 'err' of type Catalog.SearchCatalogItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.catalog
  .searchCatalogItems({ marketplaceIds: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ItemSearchResults
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marketplaceIds</code> | <code>string[]</code> | Walmart Marketplace identifiers that scope the request. Use `WALMART_US` for the US marketplace. |
| <code>keywords?</code> | <code>string</code> | Keywords used to search for matching catalog items. |
| <code>walmartItemIds?</code> | <code>string</code> | Comma-separated Walmart Item IDs to search for, with a maximum of 20 IDs. |
| <code>sellerSku?</code> | <code>string</code> | Seller-defined stock keeping unit (SKU) used to search for catalog items. |
| <code>gtin?</code> | <code>string</code> | Global Trade Item Number (GTIN) used to search for catalog items. Must contain 14 digits. |
| <code>upc?</code> | <code>string</code> | Universal Product Code (UPC) used to search for catalog items. Must contain 12 digits. |
| <code>includedData?</code> | <code>[IncludedDatum](src/models/included-datum.ts)[]</code> | Product information sections to include in the response. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of results requested per page (1–20). Defaults to 10.<br>**Default**: 10 |
| <code>pageToken?</code> | <code>string</code> | Token for requesting another page, when cursor-based pagination is supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.catalog.searchCatalogItems(request)`

- **OnSuccess**: <code>[ItemSearchResults](src/models/item-search-results.ts)</code>
- **OnError**: throws <code>[Catalog.SearchCatalogItemsError](src/resources/catalog.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.catalog.searchCatalogItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ItemSearchResults, Catalog.SearchCatalogItemsError&gt;</code>, with `result.value` of type <code>[ItemSearchResults](src/models/item-search-results.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataKiosk

> Source: [DataKiosk](src/resources/data-kiosk.ts)

<details>
<summary><code>cancelQuery(request: DataKiosk.CancelQueryRequest, options?: RequestOptions): ApiPromise&lt;CancelQueryResponse, DataKiosk.CancelQueryError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataKiosk.cancelQuery({ queryId: "some example string" });
  // TODO: Handle 'response' of type CancelQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type DataKiosk.CancelQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataKiosk.cancelQuery({ queryId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataKiosk.cancelQuery(request)`

- **OnSuccess**: <code>[CancelQueryResponse](src/models/cancel-query-response.ts)</code>
- **OnError**: throws <code>[DataKiosk.CancelQueryError](src/resources/data-kiosk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataKiosk.cancelQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelQueryResponse, DataKiosk.CancelQueryError&gt;</code>, with `result.value` of type <code>[CancelQueryResponse](src/models/cancel-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createQuery(request: DataKiosk.CreateQueryRequest, options?: RequestOptions): ApiPromise&lt;CreateQueryResponse, DataKiosk.CreateQueryError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataKiosk.createQuery({ body: { query: "some example string" } });
  // TODO: Handle 'response' of type CreateQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type DataKiosk.CreateQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataKiosk.createQuery({ body: { query: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateQuerySpecification](src/models/create-query-specification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataKiosk.createQuery(request)`

- **OnSuccess**: <code>[CreateQueryResponse](src/models/create-query-response.ts)</code>
- **OnError**: throws <code>[DataKiosk.CreateQueryError](src/resources/data-kiosk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataKiosk.createQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateQueryResponse, DataKiosk.CreateQueryError&gt;</code>, with `result.value` of type <code>[CreateQueryResponse](src/models/create-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDocument(request: DataKiosk.GetDocumentRequest, options?: RequestOptions): ApiPromise&lt;Document, DataKiosk.GetDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a pre-signed URL for downloading query result data.
Do not log the pre-signed URL.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataKiosk.getDocument({ documentId: "some example string" });
  // TODO: Handle 'response' of type Document
} catch (err) {
  // TODO: Handle 'err' of type DataKiosk.GetDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataKiosk.getDocument({ documentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Document
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>documentId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataKiosk.getDocument(request)`

- **OnSuccess**: <code>[Document](src/models/document.ts)</code>
- **OnError**: throws <code>[DataKiosk.GetDocumentError](src/resources/data-kiosk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataKiosk.getDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Document, DataKiosk.GetDocumentError&gt;</code>, with `result.value` of type <code>[Document](src/models/document.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueries(request?: DataKiosk.GetQueriesRequest, options?: RequestOptions): ApiPromise&lt;GetQueriesResponse, DataKiosk.GetQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of Data Kiosk queries submitted by the seller,
optionally filtered by processing status and creation date range.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataKiosk.getQueries();
  // TODO: Handle 'response' of type GetQueriesResponse
} catch (err) {
  // TODO: Handle 'err' of type DataKiosk.GetQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataKiosk.getQueries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>processingStatuses?</code> | <code>[ProcessingStatus](src/models/processing-status.ts)[]</code> | - |
| <code>pageSize?</code> | <code>number</code> | -<br>**Default**: 10 |
| <code>createdSince?</code> | <code>Date</code> (date-time) | - |
| <code>createdUntil?</code> | <code>Date</code> (date-time) | - |
| <code>paginationToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataKiosk.getQueries(request)`

- **OnSuccess**: <code>[GetQueriesResponse](src/models/get-queries-response.ts)</code>
- **OnError**: throws <code>[DataKiosk.GetQueriesError](src/resources/data-kiosk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataKiosk.getQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueriesResponse, DataKiosk.GetQueriesError&gt;</code>, with `result.value` of type <code>[GetQueriesResponse](src/models/get-queries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQuery(request: DataKiosk.GetQueryRequest, options?: RequestOptions): ApiPromise&lt;Query, DataKiosk.GetQueryError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataKiosk.getQuery({ queryId: "some example string" });
  // TODO: Handle 'response' of type Query
} catch (err) {
  // TODO: Handle 'err' of type DataKiosk.GetQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataKiosk.getQuery({ queryId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Query
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataKiosk.getQuery(request)`

- **OnSuccess**: <code>[Query](src/models/query.ts)</code>
- **OnError**: throws <code>[DataKiosk.GetQueryError](src/resources/data-kiosk.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataKiosk.getQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Query, DataKiosk.GetQueryError&gt;</code>, with `result.value` of type <code>[Query](src/models/query.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Feeds

> Source: [Feeds](src/resources/feeds.ts)

<details>
<summary><code>cancelFeed(request: Feeds.CancelFeedRequest, options?: RequestOptions): ApiPromise&lt;CancelFeedResponse, Feeds.CancelFeedError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feeds.cancelFeed({ feedId: "some example string" });
  // TODO: Handle 'response' of type CancelFeedResponse
} catch (err) {
  // TODO: Handle 'err' of type Feeds.CancelFeedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feeds.cancelFeed({ feedId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelFeedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>feedId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feeds.cancelFeed(request)`

- **OnSuccess**: <code>[CancelFeedResponse](src/models/cancel-feed-response.ts)</code>
- **OnError**: throws <code>[Feeds.CancelFeedError](src/resources/feeds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feeds.cancelFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelFeedResponse, Feeds.CancelFeedError&gt;</code>, with `result.value` of type <code>[CancelFeedResponse](src/models/cancel-feed-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFeed(request: Feeds.CreateFeedRequest, options?: RequestOptions): ApiPromise&lt;CreateFeedResponse, Feeds.CreateFeedError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feeds.createFeed({
    feedType: FeedTypeCreateFeed.ListingsFeed,
    file: new Uint8Array(),
  });
  // TODO: Handle 'response' of type CreateFeedResponse
} catch (err) {
  // TODO: Handle 'err' of type Feeds.CreateFeedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feeds
  .createFeed({ feedType: FeedTypeCreateFeed.ListingsFeed, file: new Uint8Array() })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFeedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>feedType</code> | <code>[FeedTypeCreateFeed](src/models/feed-type-create-feed.ts)</code> | The type of feed being submitted |
| <code>file</code> | <code>FileInput</code> | The feed content file to upload and process |
| <code>contentType?</code> | <code>[ContentType](src/models/content-type.ts)</code> | MIME type of the uploaded feed content.<br>If omitted, the server infers from the file's Content-Type in the multipart header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feeds.createFeed(request)`

- **OnSuccess**: <code>[CreateFeedResponse](src/models/create-feed-response.ts)</code>
- **OnError**: throws <code>[Feeds.CreateFeedError](src/resources/feeds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feeds.createFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFeedResponse, Feeds.CreateFeedError&gt;</code>, with `result.value` of type <code>[CreateFeedResponse](src/models/create-feed-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFeed(request: Feeds.GetFeedRequest, options?: RequestOptions): ApiPromise&lt;Feed, Feeds.GetFeedError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feeds.getFeed({ feedId: "some example string" });
  // TODO: Handle 'response' of type Feed
} catch (err) {
  // TODO: Handle 'err' of type Feeds.GetFeedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feeds.getFeed({ feedId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Feed
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>feedId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feeds.getFeed(request)`

- **OnSuccess**: <code>[Feed](src/models/feed.ts)</code>
- **OnError**: throws <code>[Feeds.GetFeedError](src/resources/feeds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feeds.getFeed(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Feed, Feeds.GetFeedError&gt;</code>, with `result.value` of type <code>[Feed](src/models/feed.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFeedDocument(request: Feeds.GetFeedDocumentRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, Feeds.GetFeedDocumentError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feeds.getFeedDocument({ feedId: "some example string" });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type Feeds.GetFeedDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feeds.getFeedDocument({ feedId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>feedId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feeds.getFeedDocument(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[Feeds.GetFeedDocumentError](src/resources/feeds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feeds.getFeedDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, Feeds.GetFeedDocumentError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFeeds(request?: Feeds.GetFeedsRequest, options?: RequestOptions): ApiPromise&lt;GetFeedsResponse, Feeds.GetFeedsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.feeds.getFeeds();
  // TODO: Handle 'response' of type GetFeedsResponse
} catch (err) {
  // TODO: Handle 'err' of type Feeds.GetFeedsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.feeds.getFeeds().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFeedsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>feedTypes?</code> | <code>[FeedType](src/models/feed-type.ts)[]</code> | Feed type filter |
| <code>feedStatuses?</code> | <code>[FeedStatus](src/models/feed-status.ts)[]</code> | - |
| <code>createdSince?</code> | <code>Date</code> (date-time) | - |
| <code>createdUntil?</code> | <code>Date</code> (date-time) | - |
| <code>pageSize?</code> | <code>number</code> | -<br>**Default**: 10 |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.feeds.getFeeds(request)`

- **OnSuccess**: <code>[GetFeedsResponse](src/models/get-feeds-response.ts)</code>
- **OnError**: throws <code>[Feeds.GetFeedsError](src/resources/feeds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.feeds.getFeeds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFeedsResponse, Feeds.GetFeedsError&gt;</code>, with `result.value` of type <code>[GetFeedsResponse](src/models/get-feeds-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WfsInbound

> Source: [WfsInbound](src/resources/wfs-inbound.ts)

<details>
<summary><code>cancelInboundPlan(request: WfsInbound.CancelInboundPlanRequest, options?: RequestOptions): ApiPromise&lt;CancelInboundPlanResponse, WfsInbound.CancelInboundPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an inbound plan when its current status allows cancellation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.cancelInboundPlan({ planId: "some example string" });
  // TODO: Handle 'response' of type CancelInboundPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.CancelInboundPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.cancelInboundPlan({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelInboundPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.cancelInboundPlan(request)`

- **OnSuccess**: <code>[CancelInboundPlanResponse](src/models/cancel-inbound-plan-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.CancelInboundPlanError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.cancelInboundPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelInboundPlanResponse, WfsInbound.CancelInboundPlanError&gt;</code>, with `result.value` of type <code>[CancelInboundPlanResponse](src/models/cancel-inbound-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelSelfShipAppointment(request: WfsInbound.CancelSelfShipAppointmentRequestParams, options?: RequestOptions): ApiPromise&lt;CancelSelfShipAppointmentResponse, WfsInbound.CancelSelfShipAppointmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.cancelSelfShipAppointment({
    planId: "some example string",
    shipmentId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type CancelSelfShipAppointmentResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.CancelSelfShipAppointmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .cancelSelfShipAppointment({ planId: "some example string", shipmentId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelSelfShipAppointmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[CancelSelfShipAppointmentRequest](src/models/cancel-self-ship-appointment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.cancelSelfShipAppointment(request)`

- **OnSuccess**: <code>[CancelSelfShipAppointmentResponse](src/models/cancel-self-ship-appointment-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.CancelSelfShipAppointmentError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.cancelSelfShipAppointment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelSelfShipAppointmentResponse, WfsInbound.CancelSelfShipAppointmentError&gt;</code>, with `result.value` of type <code>[CancelSelfShipAppointmentResponse](src/models/cancel-self-ship-appointment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmDeliveryWindowOptions(request: WfsInbound.ConfirmDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise&lt;ConfirmDeliveryWindowOptionsResponse, WfsInbound.ConfirmDeliveryWindowOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.confirmDeliveryWindowOptions({
    planId: "some example string",
    shipmentId: "some example string",
    deliveryWindowOptionId: "some example string",
  });
  // TODO: Handle 'response' of type ConfirmDeliveryWindowOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ConfirmDeliveryWindowOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .confirmDeliveryWindowOptions({
    planId: "some example string",
    shipmentId: "some example string",
    deliveryWindowOptionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfirmDeliveryWindowOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | The shipment to confirm the delivery window option for. |
| <code>deliveryWindowOptionId</code> | <code>string</code> | The ID of the delivery window option to be confirmed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.confirmDeliveryWindowOptions(request)`

- **OnSuccess**: <code>[ConfirmDeliveryWindowOptionsResponse](src/models/confirm-delivery-window-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ConfirmDeliveryWindowOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.confirmDeliveryWindowOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfirmDeliveryWindowOptionsResponse, WfsInbound.ConfirmDeliveryWindowOptionsError&gt;</code>, with `result.value` of type <code>[ConfirmDeliveryWindowOptionsResponse](src/models/confirm-delivery-window-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmPackingOption(request: WfsInbound.ConfirmPackingOptionRequest, options?: RequestOptions): ApiPromise&lt;ConfirmPackingOptionResponse, WfsInbound.ConfirmPackingOptionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.confirmPackingOption({
    planId: "some example string",
    packingOptionId: "some example string",
  });
  // TODO: Handle 'response' of type ConfirmPackingOptionResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ConfirmPackingOptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .confirmPackingOption({ planId: "some example string", packingOptionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfirmPackingOptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>packingOptionId</code> | <code>string</code> | Identifier of a packing option. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.confirmPackingOption(request)`

- **OnSuccess**: <code>[ConfirmPackingOptionResponse](src/models/confirm-packing-option-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ConfirmPackingOptionError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.confirmPackingOption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfirmPackingOptionResponse, WfsInbound.ConfirmPackingOptionError&gt;</code>, with `result.value` of type <code>[ConfirmPackingOptionResponse](src/models/confirm-packing-option-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmPlacementOption(request: WfsInbound.ConfirmPlacementOptionRequest, options?: RequestOptions): ApiPromise&lt;ConfirmPlacementOptionResponse, WfsInbound.ConfirmPlacementOptionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.confirmPlacementOption({
    planId: "some example string",
    placementOptionId: "some example string",
  });
  // TODO: Handle 'response' of type ConfirmPlacementOptionResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ConfirmPlacementOptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .confirmPlacementOption({ planId: "some example string", placementOptionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfirmPlacementOptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>placementOptionId</code> | <code>string</code> | The identifier of a placement option. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.confirmPlacementOption(request)`

- **OnSuccess**: <code>[ConfirmPlacementOptionResponse](src/models/confirm-placement-option-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ConfirmPlacementOptionError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.confirmPlacementOption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfirmPlacementOptionResponse, WfsInbound.ConfirmPlacementOptionError&gt;</code>, with `result.value` of type <code>[ConfirmPlacementOptionResponse](src/models/confirm-placement-option-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmShipmentContentUpdatePreview(request: WfsInbound.ConfirmShipmentContentUpdatePreviewRequest, options?: RequestOptions): ApiPromise&lt;ConfirmShipmentContentUpdatePreviewResponse, WfsInbound.ConfirmShipmentContentUpdatePreviewError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.confirmShipmentContentUpdatePreview({
    planId: "some example string",
    shipmentId: "some example string",
    contentUpdatePreviewId: "some example string",
  });
  // TODO: Handle 'response' of type ConfirmShipmentContentUpdatePreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ConfirmShipmentContentUpdatePreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .confirmShipmentContentUpdatePreview({
    planId: "some example string",
    shipmentId: "some example string",
    contentUpdatePreviewId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfirmShipmentContentUpdatePreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>contentUpdatePreviewId</code> | <code>string</code> | Identifier of a content update preview. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.confirmShipmentContentUpdatePreview(request)`

- **OnSuccess**: <code>[ConfirmShipmentContentUpdatePreviewResponse](src/models/confirm-shipment-content-update-preview-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ConfirmShipmentContentUpdatePreviewError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.confirmShipmentContentUpdatePreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfirmShipmentContentUpdatePreviewResponse, WfsInbound.ConfirmShipmentContentUpdatePreviewError&gt;</code>, with `result.value` of type <code>[ConfirmShipmentContentUpdatePreviewResponse](src/models/confirm-shipment-content-update-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmTransportationOptions(request: WfsInbound.ConfirmTransportationOptionsRequestParams, options?: RequestOptions): ApiPromise&lt;ConfirmTransportationOptionsResponse, WfsInbound.ConfirmTransportationOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.confirmTransportationOptions({
    planId: "some example string",
    body: {
      transportationSelections: [
        { shipmentId: "some example string", transportationOptionId: "some example string" },
      ],
    },
  });
  // TODO: Handle 'response' of type ConfirmTransportationOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ConfirmTransportationOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .confirmTransportationOptions({
    planId: "some example string",
    body: {
      transportationSelections: [
        { shipmentId: "some example string", transportationOptionId: "some example string" },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfirmTransportationOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>body</code> | <code>[ConfirmTransportationOptionsRequest](src/models/confirm-transportation-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.confirmTransportationOptions(request)`

- **OnSuccess**: <code>[ConfirmTransportationOptionsResponse](src/models/confirm-transportation-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ConfirmTransportationOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.confirmTransportationOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfirmTransportationOptionsResponse, WfsInbound.ConfirmTransportationOptionsError&gt;</code>, with `result.value` of type <code>[ConfirmTransportationOptionsResponse](src/models/confirm-transportation-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createInboundPlan(request: WfsInbound.CreateInboundPlanRequestParams, options?: RequestOptions): ApiPromise&lt;CreateInboundPlanResponse, WfsInbound.CreateInboundPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an inbound plan for items to be shipped to Walmart fulfillment centers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.createInboundPlan({
    body: {
      destinationMarketplaces: ["some example string"],
      items: [
        {
          labelOwner: CommonLabelOwner.Seller,
          msku: "some example string",
          prepOwner: CommonPrepOwner.Seller,
          quantity: 1,
        },
      ],
      sourceAddress: {
        addressLine1: "some example string",
        city: "some example string",
        countryCode: "some example string",
        name: "some example string",
        phoneNumber: "some example string",
        postalCode: "some example string",
      },
    },
  });
  // TODO: Handle 'response' of type CreateInboundPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.CreateInboundPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .createInboundPlan({
    body: {
      destinationMarketplaces: ["some example string"],
      items: [
        {
          labelOwner: CommonLabelOwner.Seller,
          msku: "some example string",
          prepOwner: CommonPrepOwner.Seller,
          quantity: 1,
        },
      ],
      sourceAddress: {
        addressLine1: "some example string",
        city: "some example string",
        countryCode: "some example string",
        name: "some example string",
        phoneNumber: "some example string",
        postalCode: "some example string",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInboundPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateInboundPlanRequest](src/models/create-inbound-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.createInboundPlan(request)`

- **OnSuccess**: <code>[CreateInboundPlanResponse](src/models/create-inbound-plan-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.CreateInboundPlanError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.createInboundPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInboundPlanResponse, WfsInbound.CreateInboundPlanError&gt;</code>, with `result.value` of type <code>[CreateInboundPlanResponse](src/models/create-inbound-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMarketplaceItemLabels(request: WfsInbound.CreateMarketplaceItemLabelsRequestParams, options?: RequestOptions): ApiPromise&lt;CreateMarketplaceItemLabelsResponse, WfsInbound.CreateMarketplaceItemLabelsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.createMarketplaceItemLabels({
    body: {
      labelType: CommonLabelPrintType.StandardFormat,
      marketplaceId: "some example string",
      mskuQuantities: [{ msku: "some example string", quantity: 1 }],
    },
  });
  // TODO: Handle 'response' of type CreateMarketplaceItemLabelsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.CreateMarketplaceItemLabelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .createMarketplaceItemLabels({
    body: {
      labelType: CommonLabelPrintType.StandardFormat,
      marketplaceId: "some example string",
      mskuQuantities: [{ msku: "some example string", quantity: 1 }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMarketplaceItemLabelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateMarketplaceItemLabelsRequest](src/models/create-marketplace-item-labels-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.createMarketplaceItemLabels(request)`

- **OnSuccess**: <code>[CreateMarketplaceItemLabelsResponse](src/models/create-marketplace-item-labels-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.CreateMarketplaceItemLabelsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.createMarketplaceItemLabels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMarketplaceItemLabelsResponse, WfsInbound.CreateMarketplaceItemLabelsError&gt;</code>, with `result.value` of type <code>[CreateMarketplaceItemLabelsResponse](src/models/create-marketplace-item-labels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateDeliveryWindowOptions(request: WfsInbound.GenerateDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise&lt;GenerateDeliveryWindowOptionsResponse, WfsInbound.GenerateDeliveryWindowOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generateDeliveryWindowOptions({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type GenerateDeliveryWindowOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GenerateDeliveryWindowOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generateDeliveryWindowOptions({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateDeliveryWindowOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | The shipment to generate delivery window options for. |
| <code>scac?</code> | <code>string</code> | Walmart extension (not in SP-API). Standard Carrier Alpha Code of the carrier delivering the shipment, case preserved. Supplying it generates drop trailer windows; omitting it generates live unload windows. The delivery type chosen here is kept when a generated window is confirmed. Carrier existence and drop trailer eligibility are validated when the window is confirmed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generateDeliveryWindowOptions(request)`

- **OnSuccess**: <code>[GenerateDeliveryWindowOptionsResponse](src/models/generate-delivery-window-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GenerateDeliveryWindowOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generateDeliveryWindowOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateDeliveryWindowOptionsResponse, WfsInbound.GenerateDeliveryWindowOptionsError&gt;</code>, with `result.value` of type <code>[GenerateDeliveryWindowOptionsResponse](src/models/generate-delivery-window-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generatePackingOptions(request: WfsInbound.GeneratePackingOptionsRequest, options?: RequestOptions): ApiPromise&lt;GeneratePackingOptionsResponse, WfsInbound.GeneratePackingOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generatePackingOptions({ planId: "some example string" });
  // TODO: Handle 'response' of type GeneratePackingOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GeneratePackingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generatePackingOptions({ planId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GeneratePackingOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generatePackingOptions(request)`

- **OnSuccess**: <code>[GeneratePackingOptionsResponse](src/models/generate-packing-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GeneratePackingOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generatePackingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GeneratePackingOptionsResponse, WfsInbound.GeneratePackingOptionsError&gt;</code>, with `result.value` of type <code>[GeneratePackingOptionsResponse](src/models/generate-packing-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generatePlacementOptions(request: WfsInbound.GeneratePlacementOptionsRequestParams, options?: RequestOptions): ApiPromise&lt;GeneratePlacementOptionsResponse, WfsInbound.GeneratePlacementOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generatePlacementOptions({
    planId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type GeneratePlacementOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GeneratePlacementOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generatePlacementOptions({ planId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GeneratePlacementOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>body</code> | <code>[GeneratePlacementOptionsRequest](src/models/generate-placement-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generatePlacementOptions(request)`

- **OnSuccess**: <code>[GeneratePlacementOptionsResponse](src/models/generate-placement-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GeneratePlacementOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generatePlacementOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GeneratePlacementOptionsResponse, WfsInbound.GeneratePlacementOptionsError&gt;</code>, with `result.value` of type <code>[GeneratePlacementOptionsResponse](src/models/generate-placement-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateSelfShipAppointmentSlots(request: WfsInbound.GenerateSelfShipAppointmentSlotsRequestParams, options?: RequestOptions): ApiPromise&lt;GenerateSelfShipAppointmentSlotsResponse, WfsInbound.GenerateSelfShipAppointmentSlotsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generateSelfShipAppointmentSlots({
    planId: "some example string",
    shipmentId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type GenerateSelfShipAppointmentSlotsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GenerateSelfShipAppointmentSlotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generateSelfShipAppointmentSlots({
    planId: "some example string",
    shipmentId: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateSelfShipAppointmentSlotsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[GenerateSelfShipAppointmentSlotsRequest](src/models/generate-self-ship-appointment-slots-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generateSelfShipAppointmentSlots(request)`

- **OnSuccess**: <code>[GenerateSelfShipAppointmentSlotsResponse](src/models/generate-self-ship-appointment-slots-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GenerateSelfShipAppointmentSlotsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generateSelfShipAppointmentSlots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateSelfShipAppointmentSlotsResponse, WfsInbound.GenerateSelfShipAppointmentSlotsError&gt;</code>, with `result.value` of type <code>[GenerateSelfShipAppointmentSlotsResponse](src/models/generate-self-ship-appointment-slots-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateShipmentContentUpdatePreviews(request: WfsInbound.GenerateShipmentContentUpdatePreviewsRequestParams, options?: RequestOptions): ApiPromise&lt;GenerateShipmentContentUpdatePreviewsResponse, WfsInbound.GenerateShipmentContentUpdatePreviewsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generateShipmentContentUpdatePreviews({
    planId: "some example string",
    shipmentId: "some example string",
    body: {
      boxes: [
        {
          contentInformationSource: CommonBoxContentInformationSource.BoxContentProvided,
          dimensions: { height: 1.5, length: 1.5, width: 1.5, unitOfMeasurement: CommonUnitOfMeasurement.In },
          quantity: 1,
          weight: { unit: CommonUnitOfWeight.Lb, value: 1.5 },
        },
      ],
      items: [
        {
          labelOwner: CommonLabelOwner.Seller,
          msku: "some example string",
          prepOwner: CommonPrepOwner.Seller,
          quantity: 1,
        },
      ],
    },
  });
  // TODO: Handle 'response' of type GenerateShipmentContentUpdatePreviewsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GenerateShipmentContentUpdatePreviewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generateShipmentContentUpdatePreviews({
    planId: "some example string",
    shipmentId: "some example string",
    body: {
      boxes: [
        {
          contentInformationSource: CommonBoxContentInformationSource.BoxContentProvided,
          dimensions: { height: 1.5, length: 1.5, width: 1.5, unitOfMeasurement: CommonUnitOfMeasurement.In },
          quantity: 1,
          weight: { unit: CommonUnitOfWeight.Lb, value: 1.5 },
        },
      ],
      items: [
        {
          labelOwner: CommonLabelOwner.Seller,
          msku: "some example string",
          prepOwner: CommonPrepOwner.Seller,
          quantity: 1,
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateShipmentContentUpdatePreviewsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[GenerateShipmentContentUpdatePreviewsRequest](src/models/generate-shipment-content-update-previews-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generateShipmentContentUpdatePreviews(request)`

- **OnSuccess**: <code>[GenerateShipmentContentUpdatePreviewsResponse](src/models/generate-shipment-content-update-previews-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GenerateShipmentContentUpdatePreviewsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generateShipmentContentUpdatePreviews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateShipmentContentUpdatePreviewsResponse, WfsInbound.GenerateShipmentContentUpdatePreviewsError&gt;</code>, with `result.value` of type <code>[GenerateShipmentContentUpdatePreviewsResponse](src/models/generate-shipment-content-update-previews-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateTransportationOptions(request: WfsInbound.GenerateTransportationOptionsRequestParams, options?: RequestOptions): ApiPromise&lt;GenerateTransportationOptionsResponse, WfsInbound.GenerateTransportationOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.generateTransportationOptions({
    planId: "some example string",
    body: {
      placementOptionId: "some example string",
      shipmentTransportationConfigurations: [
        {
          readyToShipWindow: { start: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
          shipmentId: "some example string",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type GenerateTransportationOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GenerateTransportationOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .generateTransportationOptions({
    planId: "some example string",
    body: {
      placementOptionId: "some example string",
      shipmentTransportationConfigurations: [
        {
          readyToShipWindow: { start: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
          shipmentId: "some example string",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerateTransportationOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>body</code> | <code>[GenerateTransportationOptionsRequest](src/models/generate-transportation-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.generateTransportationOptions(request)`

- **OnSuccess**: <code>[GenerateTransportationOptionsResponse](src/models/generate-transportation-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GenerateTransportationOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.generateTransportationOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerateTransportationOptionsResponse, WfsInbound.GenerateTransportationOptionsError&gt;</code>, with `result.value` of type <code>[GenerateTransportationOptionsResponse](src/models/generate-transportation-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillOfLading(request: WfsInbound.GetBillOfLadingRequest, options?: RequestOptions): ApiPromise&lt;GetBillOfLadingResponse, WfsInbound.GetBillOfLadingError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getBillOfLading({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type GetBillOfLadingResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetBillOfLadingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.getBillOfLading({ shipmentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBillOfLadingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getBillOfLading(request)`

- **OnSuccess**: <code>[GetBillOfLadingResponse](src/models/get-bill-of-lading-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetBillOfLadingError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getBillOfLading(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBillOfLadingResponse, WfsInbound.GetBillOfLadingError&gt;</code>, with `result.value` of type <code>[GetBillOfLadingResponse](src/models/get-bill-of-lading-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeliveryChallanDocument(request: WfsInbound.GetDeliveryChallanDocumentRequest, options?: RequestOptions): ApiPromise&lt;GetDeliveryChallanDocumentResponse, WfsInbound.GetDeliveryChallanDocumentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getDeliveryChallanDocument({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeliveryChallanDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetDeliveryChallanDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getDeliveryChallanDocument({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeliveryChallanDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getDeliveryChallanDocument(request)`

- **OnSuccess**: <code>[GetDeliveryChallanDocumentResponse](src/models/get-delivery-challan-document-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetDeliveryChallanDocumentError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getDeliveryChallanDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeliveryChallanDocumentResponse, WfsInbound.GetDeliveryChallanDocumentError&gt;</code>, with `result.value` of type <code>[GetDeliveryChallanDocumentResponse](src/models/get-delivery-challan-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInboundOperationStatus(request: WfsInbound.GetInboundOperationStatusRequest, options?: RequestOptions): ApiPromise&lt;CommonInboundOperationStatus, WfsInbound.GetInboundOperationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of an inbound plan operation, such as creating or canceling a plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getInboundOperationStatus({ operationId: "some example string" });
  // TODO: Handle 'response' of type CommonInboundOperationStatus
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetInboundOperationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getInboundOperationStatus({ operationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CommonInboundOperationStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>operationId</code> | <code>string</code> | Unique identifier for the operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getInboundOperationStatus(request)`

- **OnSuccess**: <code>[CommonInboundOperationStatus](src/models/common-inbound-operation-status.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetInboundOperationStatusError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getInboundOperationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CommonInboundOperationStatus, WfsInbound.GetInboundOperationStatusError&gt;</code>, with `result.value` of type <code>[CommonInboundOperationStatus](src/models/common-inbound-operation-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInboundPlan(request: WfsInbound.GetInboundPlanRequest, options?: RequestOptions): ApiPromise&lt;InboundPlan, WfsInbound.GetInboundPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of an inbound plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getInboundPlan({ planId: "some example string" });
  // TODO: Handle 'response' of type InboundPlan
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetInboundPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.getInboundPlan({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InboundPlan
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getInboundPlan(request)`

- **OnSuccess**: <code>[InboundPlan](src/models/inbound-plan.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetInboundPlanError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getInboundPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InboundPlan, WfsInbound.GetInboundPlanError&gt;</code>, with `result.value` of type <code>[InboundPlan](src/models/inbound-plan.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getItemEligibilityPreview(request: WfsInbound.GetItemEligibilityPreviewRequest, options?: RequestOptions): ApiPromise&lt;GetItemEligibilityPreviewResponse, WfsInbound.GetItemEligibilityPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks whether an item is eligible for the specified program.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getItemEligibilityPreview({
    itemId: "some example string",
    program: ProgramGetItemEligibilityPreview.Inbound,
  });
  // TODO: Handle 'response' of type GetItemEligibilityPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetItemEligibilityPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getItemEligibilityPreview({
    itemId: "some example string",
    program: ProgramGetItemEligibilityPreview.Inbound,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetItemEligibilityPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>itemId</code> | <code>string</code> | Walmart item identifier for which to retrieve an eligibility preview. |
| <code>program</code> | <code>[ProgramGetItemEligibilityPreview](src/models/program-get-item-eligibility-preview.ts)</code> | Program for which to evaluate item eligibility. |
| <code>marketplaceIds?</code> | <code>string</code> | Marketplace identifier to use when determining item eligibility. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getItemEligibilityPreview(request)`

- **OnSuccess**: <code>[GetItemEligibilityPreviewResponse](src/models/get-item-eligibility-preview-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetItemEligibilityPreviewError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getItemEligibilityPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetItemEligibilityPreviewResponse, WfsInbound.GetItemEligibilityPreviewError&gt;</code>, with `result.value` of type <code>[GetItemEligibilityPreviewResponse](src/models/get-item-eligibility-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLabels(request: WfsInbound.GetLabelsRequest, options?: RequestOptions): ApiPromise&lt;GetLabelsResponse, WfsInbound.GetLabelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns package/pallet labels for faster and more accurate shipment processing at the Walmart fulfillment center.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getLabels({
    shipmentId: "some example string",
    pageType: PageType.PackageLabel4X6,
    labelType: LabelType.Unique,
  });
  // TODO: Handle 'response' of type GetLabelsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetLabelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getLabels({
    shipmentId: "some example string",
    pageType: PageType.PackageLabel4X6,
    labelType: LabelType.Unique,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLabelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>pageType</code> | <code>[PageType](src/models/page-type.ts)</code> | The page size/format to use for label printing (upstream `PageType`). Determines the physical layout of the generated label file. |
| <code>labelType</code> | <code>[LabelType](src/models/label-type.ts)</code> | The type of label to retrieve (upstream `LabelType`). `UNIQUE` is a carrier-assigned unique shipping label (PARCEL shipments only); `BARCODE_2D` is a 2D barcode receiving/box label; `PALLET` is a pallet receiving label (non-PARCEL modes only). |
| <code>pageSize?</code> | <code>number</code> | The page size for paginating through the total packages' labels. Maximum 1000 (upstream `PageSize`, default 100). |
| <code>pageStartIndex?</code> | <code>number</code> | The zero-based page start index for paginating through the total packages' labels (upstream `PageStartIndex`, default 0). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getLabels(request)`

- **OnSuccess**: <code>[GetLabelsResponse](src/models/get-labels-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetLabelsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getLabels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLabelsResponse, WfsInbound.GetLabelsError&gt;</code>, with `result.value` of type <code>[GetLabelsResponse](src/models/get-labels-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPrepInstructions(request: WfsInbound.GetPrepInstructionsRequest, options?: RequestOptions): ApiPromise&lt;GetPrepInstructionsResponse, WfsInbound.GetPrepInstructionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getPrepInstructions({ shipToCountryCode: "some example string" });
  // TODO: Handle 'response' of type GetPrepInstructionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetPrepInstructionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getPrepInstructions({ shipToCountryCode: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPrepInstructionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipToCountryCode</code> | <code>string</code> | The two-letter country code of the destination the item(s) will ship to. |
| <code>sellerSkuList?</code> | <code>string[]</code> | A list of seller SKUs to retrieve prep instructions for. |
| <code>asinList?</code> | <code>string[]</code> | A list of ASINs to retrieve prep instructions for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getPrepInstructions(request)`

- **OnSuccess**: <code>[GetPrepInstructionsResponse](src/models/get-prep-instructions-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetPrepInstructionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getPrepInstructions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPrepInstructionsResponse, WfsInbound.GetPrepInstructionsError&gt;</code>, with `result.value` of type <code>[GetPrepInstructionsResponse](src/models/get-prep-instructions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSelfShipAppointmentSlots(request: WfsInbound.GetSelfShipAppointmentSlotsRequest, options?: RequestOptions): ApiPromise&lt;GetSelfShipAppointmentSlotsResponse, WfsInbound.GetSelfShipAppointmentSlotsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getSelfShipAppointmentSlots({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetSelfShipAppointmentSlotsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetSelfShipAppointmentSlotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getSelfShipAppointmentSlots({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSelfShipAppointmentSlotsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>pageSize?</code> | <code>number</code> | The number of self ship appointment slots to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getSelfShipAppointmentSlots(request)`

- **OnSuccess**: <code>[GetSelfShipAppointmentSlotsResponse](src/models/get-self-ship-appointment-slots-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetSelfShipAppointmentSlotsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getSelfShipAppointmentSlots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSelfShipAppointmentSlotsResponse, WfsInbound.GetSelfShipAppointmentSlotsError&gt;</code>, with `result.value` of type <code>[GetSelfShipAppointmentSlotsResponse](src/models/get-self-ship-appointment-slots-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipment(request: WfsInbound.GetShipmentRequest, options?: RequestOptions): ApiPromise&lt;CommonShipment, WfsInbound.GetShipmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getShipment({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type CommonShipment
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetShipmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getShipment({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CommonShipment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. A shipment contains the boxes and units being inbounded. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getShipment(request)`

- **OnSuccess**: <code>[CommonShipment](src/models/common-shipment.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetShipmentError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getShipment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CommonShipment, WfsInbound.GetShipmentError&gt;</code>, with `result.value` of type <code>[CommonShipment](src/models/common-shipment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipmentContentUpdatePreview(request: WfsInbound.GetShipmentContentUpdatePreviewRequest, options?: RequestOptions): ApiPromise&lt;CommonContentUpdatePreview, WfsInbound.GetShipmentContentUpdatePreviewError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getShipmentContentUpdatePreview({
    planId: "some example string",
    shipmentId: "some example string",
    contentUpdatePreviewId: "some example string",
  });
  // TODO: Handle 'response' of type CommonContentUpdatePreview
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetShipmentContentUpdatePreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getShipmentContentUpdatePreview({
    planId: "some example string",
    shipmentId: "some example string",
    contentUpdatePreviewId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CommonContentUpdatePreview
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>contentUpdatePreviewId</code> | <code>string</code> | Identifier of a content update preview. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getShipmentContentUpdatePreview(request)`

- **OnSuccess**: <code>[CommonContentUpdatePreview](src/models/common-content-update-preview.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetShipmentContentUpdatePreviewError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getShipmentContentUpdatePreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CommonContentUpdatePreview, WfsInbound.GetShipmentContentUpdatePreviewError&gt;</code>, with `result.value` of type <code>[CommonContentUpdatePreview](src/models/common-content-update-preview.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipmentItems(request?: WfsInbound.GetShipmentItemsRequest, options?: RequestOptions): ApiPromise&lt;GetShipmentItemsResponse, WfsInbound.GetShipmentItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

: net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike `getShipmentItemsByShipmentId` and `listShipmentItems`, this op is NOT shipment- or plan-scoped -- it searches item rows across ALL of a seller's shipments, date- filtered. Field naming deliberately uses the Amazon SP-API-parity names `sellerSku`/ `fulfillmentNetworkSKU` (per explicit mapping instructions) rather than the `msku`/`fnsku` shorthand its shipment-/plan-scoped siblings settled on -- this is a genuinely new v4 response shape with no naming precedent of its own to preserve.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getShipmentItems();
  // TODO: Handle 'response' of type GetShipmentItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetShipmentItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.getShipmentItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShipmentItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dateRangeFilter?</code> | <code>[DateRangeFilter](src/models/date-range-filter.ts)</code> | Which date field `dateRangeValue` filters on (upstream `dateRangeFilter`). |
| <code>dateRangeValue?</code> | <code>string</code> | ISO 8601 datetime paired with `dateRangeFilter` (upstream `dateRangeValue`). |
| <code>pageSize?</code> | <code>number</code> | The number of items to return in the response matching the given query.<br>**Default**: 10 |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch the next page of a previous `getShipmentItems` query. Pass the value of `pagination.nextToken` from a previous response. Forwarded upstream as `nextToken` (already lowerCamelCase on this op, unlike `getShipments`' `NextToken`). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getShipmentItems(request)`

- **OnSuccess**: <code>[GetShipmentItemsResponse](src/models/get-shipment-items-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetShipmentItemsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getShipmentItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShipmentItemsResponse, WfsInbound.GetShipmentItemsError&gt;</code>, with `result.value` of type <code>[GetShipmentItemsResponse](src/models/get-shipment-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipmentItemsByShipmentId(request: WfsInbound.GetShipmentItemsByShipmentIdRequest, options?: RequestOptions): ApiPromise&lt;GetShipmentItemsByShipmentIdResponse, WfsInbound.GetShipmentItemsByShipmentIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

: net-new v4 operation (source-to-target: SAME operationId upstream and downstream). Unlike listShipmentItems, this op is NOT inboundPlan-scoped -- it reads a CONFIRMED shipment directly by shipmentId (the upstream shipmentRefId / externalReferenceId), with no draft-lookup fallback.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getShipmentItemsByShipmentId({
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type GetShipmentItemsByShipmentIdResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetShipmentItemsByShipmentIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .getShipmentItemsByShipmentId({ shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShipmentItemsByShipmentIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | Identifier of a confirmed shipment (shipmentRefId / externalReferenceId). |
| <code>pageSize?</code> | <code>number</code> | The number of items to return in the response matching the given query.<br>**Default**: 10 |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. Pass the value of `pagination.nextToken` from a previous response to fetch the next page. Upstream Inbound Order Workflow returns this cursor as `NextToken` in the response payload ; it is mapped through unchanged into `pagination.nextToken` here -- the request-side parameter name stays `paginationToken` for consistency with every other list operation in this API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getShipmentItemsByShipmentId(request)`

- **OnSuccess**: <code>[GetShipmentItemsByShipmentIdResponse](src/models/get-shipment-items-by-shipment-id-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetShipmentItemsByShipmentIdError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getShipmentItemsByShipmentId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShipmentItemsByShipmentIdResponse, WfsInbound.GetShipmentItemsByShipmentIdError&gt;</code>, with `result.value` of type <code>[GetShipmentItemsByShipmentIdResponse](src/models/get-shipment-items-by-shipment-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipments(request: WfsInbound.GetShipmentsRequest, options?: RequestOptions): ApiPromise&lt;GetShipmentsResponse, WfsInbound.GetShipmentsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.getShipments({ queryType: ShipmentsQueryType.Shipment });
  // TODO: Handle 'response' of type GetShipmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.GetShipmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.getShipments({ queryType: ShipmentsQueryType.Shipment }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShipmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryType</code> | <code>[ShipmentsQueryType](src/models/shipments-query-type.ts)</code> | Determines which combination of filters below is required (upstream `QueryType`). |
| <code>shipmentIdList?</code> | <code>string[]</code> | Shipment identifiers (external reference ids) to filter by. When `queryType=SHIPMENT`, exactly one of `shipmentIdList`/`shipmentStatusList` is required -- never both, never neither . Maximum 999 entries (upstream `ShipmentIdList`). |
| <code>shipmentStatusList?</code> | <code>[ShipmentStatus](src/models/shipment-status.ts)[]</code> | Shipment statuses to filter by (upstream `ShipmentStatusList`; same vocabulary as `getShipment`'s free-string `status` field, minus `UNCONFIRMED`, which upstream documents as never applying to a confirmed shipment). When `queryType=SHIPMENT`, exactly one of `shipmentIdList`/`shipmentStatusList` is required -- never both, never neither ; for `queryType=DATE_RANGE` it remains an optional additional filter. |
| <code>lastUpdatedAfter?</code> | <code>string</code> | Only return shipments last updated at or after this date, ISO 8601 datetime. Required when `queryType=DATE_RANGE` (upstream `LastUpdatedAfter`). |
| <code>lastUpdatedBefore?</code> | <code>string</code> | Only return shipments last updated at or before this date, ISO 8601 datetime. Optional when `queryType=DATE_RANGE`, defaults to now (upstream `LastUpdatedBefore`). |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch the next page of a previous `getShipments` query. Pass the value of `pagination.nextToken` from a previous response. Required when `queryType=NEXT_TOKEN`. Forwarded upstream as `NextToken`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.getShipments(request)`

- **OnSuccess**: <code>[GetShipmentsResponse](src/models/get-shipments-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.GetShipmentsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.getShipments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShipmentsResponse, WfsInbound.GetShipmentsError&gt;</code>, with `result.value` of type <code>[GetShipmentsResponse](src/models/get-shipments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeliveryWindowOptions(request: WfsInbound.ListDeliveryWindowOptionsRequest, options?: RequestOptions): ApiPromise&lt;ListDeliveryWindowOptionsResponse, WfsInbound.ListDeliveryWindowOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listDeliveryWindowOptions({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListDeliveryWindowOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListDeliveryWindowOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listDeliveryWindowOptions({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDeliveryWindowOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | The shipment to get delivery window options for. |
| <code>pageSize?</code> | <code>number</code> | The number of delivery window options to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listDeliveryWindowOptions(request)`

- **OnSuccess**: <code>[ListDeliveryWindowOptionsResponse](src/models/list-delivery-window-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListDeliveryWindowOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listDeliveryWindowOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDeliveryWindowOptionsResponse, WfsInbound.ListDeliveryWindowOptionsError&gt;</code>, with `result.value` of type <code>[ListDeliveryWindowOptionsResponse](src/models/list-delivery-window-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInboundPlanBoxes(request: WfsInbound.ListInboundPlanBoxesRequest, options?: RequestOptions): ApiPromise&lt;ListInboundPlanBoxesResponse, WfsInbound.ListInboundPlanBoxesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of shipping boxes included in an inbound plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listInboundPlanBoxes({ planId: "some example string" });
  // TODO: Handle 'response' of type ListInboundPlanBoxesResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListInboundPlanBoxesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.listInboundPlanBoxes({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInboundPlanBoxesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of boxes to return in the response. |
| <code>paginationToken?</code> | <code>string</code> | Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listInboundPlanBoxes(request)`

- **OnSuccess**: <code>[ListInboundPlanBoxesResponse](src/models/list-inbound-plan-boxes-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListInboundPlanBoxesError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listInboundPlanBoxes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInboundPlanBoxesResponse, WfsInbound.ListInboundPlanBoxesError&gt;</code>, with `result.value` of type <code>[ListInboundPlanBoxesResponse](src/models/list-inbound-plan-boxes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInboundPlanItems(request: WfsInbound.ListInboundPlanItemsRequest, options?: RequestOptions): ApiPromise&lt;ListInboundPlanItemsResponse, WfsInbound.ListInboundPlanItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of items in an inbound plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listInboundPlanItems({ planId: "some example string" });
  // TODO: Handle 'response' of type ListInboundPlanItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListInboundPlanItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.listInboundPlanItems({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInboundPlanItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of items to return in the response. |
| <code>paginationToken?</code> | <code>string</code> | Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listInboundPlanItems(request)`

- **OnSuccess**: <code>[ListInboundPlanItemsResponse](src/models/list-inbound-plan-items-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListInboundPlanItemsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listInboundPlanItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInboundPlanItemsResponse, WfsInbound.ListInboundPlanItemsError&gt;</code>, with `result.value` of type <code>[ListInboundPlanItemsResponse](src/models/list-inbound-plan-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInboundPlanPallets(request: WfsInbound.ListInboundPlanPalletsRequest, options?: RequestOptions): ApiPromise&lt;ListInboundPlanPalletsResponse, WfsInbound.ListInboundPlanPalletsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listInboundPlanPallets({ planId: "some example string" });
  // TODO: Handle 'response' of type ListInboundPlanPalletsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListInboundPlanPalletsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listInboundPlanPallets({ planId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInboundPlanPalletsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of pallets to return in the response. |
| <code>paginationToken?</code> | <code>string</code> | Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listInboundPlanPallets(request)`

- **OnSuccess**: <code>[ListInboundPlanPalletsResponse](src/models/list-inbound-plan-pallets-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListInboundPlanPalletsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listInboundPlanPallets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInboundPlanPalletsResponse, WfsInbound.ListInboundPlanPalletsError&gt;</code>, with `result.value` of type <code>[ListInboundPlanPalletsResponse](src/models/list-inbound-plan-pallets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInboundPlans(request?: WfsInbound.ListInboundPlansRequest, options?: RequestOptions): ApiPromise&lt;ListInboundPlansResponse, WfsInbound.ListInboundPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of inbound plans. Filter by status, sort the results, and use `paginationToken` to retrieve subsequent pages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listInboundPlans();
  // TODO: Handle 'response' of type ListInboundPlansResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListInboundPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.listInboundPlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInboundPlansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | Maximum number of inbound plans to return in the response.<br>**Default**: 10 |
| <code>paginationToken?</code> | <code>string</code> | Pagination token returned in a previous response. Specify this parameter to retrieve the next page of results. |
| <code>status?</code> | <code>string</code> | Filters results by inbound plan status. Supported values are `ACTIVE`, `VOIDED`, `SHIPPED`, and `ERRORED`. |
| <code>sortBy?</code> | <code>string</code> | Field used to sort the returned inbound plans. |
| <code>sortOrder?</code> | <code>string</code> | Sort direction for the returned inbound plans. Supported values are `ASC` and `DESC`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listInboundPlans(request)`

- **OnSuccess**: <code>[ListInboundPlansResponse](src/models/list-inbound-plans-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListInboundPlansError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listInboundPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInboundPlansResponse, WfsInbound.ListInboundPlansError&gt;</code>, with `result.value` of type <code>[ListInboundPlansResponse](src/models/list-inbound-plans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listItemComplianceDetails(request: WfsInbound.ListItemComplianceDetailsRequest, options?: RequestOptions): ApiPromise&lt;ListItemComplianceDetailsResponse, WfsInbound.ListItemComplianceDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listItemComplianceDetails({
    mskus: ["some example string"],
    marketplaceId: "some example string",
  });
  // TODO: Handle 'response' of type ListItemComplianceDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListItemComplianceDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listItemComplianceDetails({ mskus: ["some example string"], marketplaceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListItemComplianceDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mskus</code> | <code>string[]</code> | A list of merchant SKUs, a merchant-supplied identifier of a specific SKU. |
| <code>marketplaceId</code> | <code>string</code> | The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listItemComplianceDetails(request)`

- **OnSuccess**: <code>[ListItemComplianceDetailsResponse](src/models/list-item-compliance-details-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListItemComplianceDetailsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listItemComplianceDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListItemComplianceDetailsResponse, WfsInbound.ListItemComplianceDetailsError&gt;</code>, with `result.value` of type <code>[ListItemComplianceDetailsResponse](src/models/list-item-compliance-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackingGroupBoxes(request: WfsInbound.ListPackingGroupBoxesRequest, options?: RequestOptions): ApiPromise&lt;ListPackingGroupBoxesResponse, WfsInbound.ListPackingGroupBoxesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listPackingGroupBoxes({
    planId: "some example string",
    packingGroupId: "some example string",
  });
  // TODO: Handle 'response' of type ListPackingGroupBoxesResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListPackingGroupBoxesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listPackingGroupBoxes({ planId: "some example string", packingGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPackingGroupBoxesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>packingGroupId</code> | <code>string</code> | Identifier of a packing group. |
| <code>pageSize?</code> | <code>number</code> | The number of packing group boxes to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listPackingGroupBoxes(request)`

- **OnSuccess**: <code>[ListPackingGroupBoxesResponse](src/models/list-packing-group-boxes-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListPackingGroupBoxesError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listPackingGroupBoxes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPackingGroupBoxesResponse, WfsInbound.ListPackingGroupBoxesError&gt;</code>, with `result.value` of type <code>[ListPackingGroupBoxesResponse](src/models/list-packing-group-boxes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackingGroupItems(request: WfsInbound.ListPackingGroupItemsRequest, options?: RequestOptions): ApiPromise&lt;ListPackingGroupItemsResponse, WfsInbound.ListPackingGroupItemsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listPackingGroupItems({
    planId: "some example string",
    packingGroupId: "some example string",
  });
  // TODO: Handle 'response' of type ListPackingGroupItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListPackingGroupItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listPackingGroupItems({ planId: "some example string", packingGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPackingGroupItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>packingGroupId</code> | <code>string</code> | Identifier of a packing group. |
| <code>pageSize?</code> | <code>number</code> | The number of packing group items to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listPackingGroupItems(request)`

- **OnSuccess**: <code>[ListPackingGroupItemsResponse](src/models/list-packing-group-items-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListPackingGroupItemsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listPackingGroupItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPackingGroupItemsResponse, WfsInbound.ListPackingGroupItemsError&gt;</code>, with `result.value` of type <code>[ListPackingGroupItemsResponse](src/models/list-packing-group-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPackingOptions(request: WfsInbound.ListPackingOptionsRequest, options?: RequestOptions): ApiPromise&lt;ListPackingOptionsResponse, WfsInbound.ListPackingOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listPackingOptions({ planId: "some example string" });
  // TODO: Handle 'response' of type ListPackingOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListPackingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.listPackingOptions({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPackingOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>pageSize?</code> | <code>number</code> | The number of packing options to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listPackingOptions(request)`

- **OnSuccess**: <code>[ListPackingOptionsResponse](src/models/list-packing-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListPackingOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listPackingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPackingOptionsResponse, WfsInbound.ListPackingOptionsError&gt;</code>, with `result.value` of type <code>[ListPackingOptionsResponse](src/models/list-packing-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPlacementOptions(request: WfsInbound.ListPlacementOptionsRequest, options?: RequestOptions): ApiPromise&lt;ListPlacementOptionsResponse, WfsInbound.ListPlacementOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listPlacementOptions({ planId: "some example string" });
  // TODO: Handle 'response' of type ListPlacementOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListPlacementOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound.listPlacementOptions({ planId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPlacementOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>pageSize?</code> | <code>number</code> | The number of placement options to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listPlacementOptions(request)`

- **OnSuccess**: <code>[ListPlacementOptionsResponse](src/models/list-placement-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListPlacementOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listPlacementOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPlacementOptionsResponse, WfsInbound.ListPlacementOptionsError&gt;</code>, with `result.value` of type <code>[ListPlacementOptionsResponse](src/models/list-placement-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPrepDetails(request: WfsInbound.ListPrepDetailsRequest, options?: RequestOptions): ApiPromise&lt;ListPrepDetailsResponse, WfsInbound.ListPrepDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listPrepDetails({
    marketplaceId: "some example string",
    mskus: ["some example string"],
  });
  // TODO: Handle 'response' of type ListPrepDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListPrepDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listPrepDetails({ marketplaceId: "some example string", mskus: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPrepDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marketplaceId</code> | <code>string</code> | The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids). |
| <code>mskus</code> | <code>string[]</code> | A list of merchant SKUs, a merchant-supplied identifier of a specific SKU. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listPrepDetails(request)`

- **OnSuccess**: <code>[ListPrepDetailsResponse](src/models/list-prep-details-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListPrepDetailsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listPrepDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPrepDetailsResponse, WfsInbound.ListPrepDetailsError&gt;</code>, with `result.value` of type <code>[ListPrepDetailsResponse](src/models/list-prep-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShipmentBoxes(request: WfsInbound.ListShipmentBoxesRequest, options?: RequestOptions): ApiPromise&lt;ListShipmentBoxesResponse, WfsInbound.ListShipmentBoxesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listShipmentBoxes({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListShipmentBoxesResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListShipmentBoxesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listShipmentBoxes({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListShipmentBoxesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. A shipment contains the boxes and units being inbounded. |
| <code>pageSize?</code> | <code>number</code> | The number of boxes to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listShipmentBoxes(request)`

- **OnSuccess**: <code>[ListShipmentBoxesResponse](src/models/list-shipment-boxes-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListShipmentBoxesError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listShipmentBoxes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListShipmentBoxesResponse, WfsInbound.ListShipmentBoxesError&gt;</code>, with `result.value` of type <code>[ListShipmentBoxesResponse](src/models/list-shipment-boxes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShipmentContentUpdatePreviews(request: WfsInbound.ListShipmentContentUpdatePreviewsRequest, options?: RequestOptions): ApiPromise&lt;ListShipmentContentUpdatePreviewsResponse, WfsInbound.ListShipmentContentUpdatePreviewsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listShipmentContentUpdatePreviews({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListShipmentContentUpdatePreviewsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListShipmentContentUpdatePreviewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listShipmentContentUpdatePreviews({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListShipmentContentUpdatePreviewsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>pageSize?</code> | <code>number</code> | The number of content update previews to return. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listShipmentContentUpdatePreviews(request)`

- **OnSuccess**: <code>[ListShipmentContentUpdatePreviewsResponse](src/models/list-shipment-content-update-previews-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListShipmentContentUpdatePreviewsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listShipmentContentUpdatePreviews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListShipmentContentUpdatePreviewsResponse, WfsInbound.ListShipmentContentUpdatePreviewsError&gt;</code>, with `result.value` of type <code>[ListShipmentContentUpdatePreviewsResponse](src/models/list-shipment-content-update-previews-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShipmentItems(request: WfsInbound.ListShipmentItemsRequest, options?: RequestOptions): ApiPromise&lt;ListShipmentItemsResponse, WfsInbound.ListShipmentItemsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listShipmentItems({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListShipmentItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListShipmentItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listShipmentItems({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListShipmentItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. A shipment contains the boxes and units being inbounded. |
| <code>pageSize?</code> | <code>number</code> | The number of items to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listShipmentItems(request)`

- **OnSuccess**: <code>[ListShipmentItemsResponse](src/models/list-shipment-items-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListShipmentItemsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listShipmentItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListShipmentItemsResponse, WfsInbound.ListShipmentItemsError&gt;</code>, with `result.value` of type <code>[ListShipmentItemsResponse](src/models/list-shipment-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShipmentPallets(request: WfsInbound.ListShipmentPalletsRequest, options?: RequestOptions): ApiPromise&lt;ListShipmentPalletsResponse, WfsInbound.ListShipmentPalletsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listShipmentPallets({
    planId: "some example string",
    shipmentId: "some example string",
  });
  // TODO: Handle 'response' of type ListShipmentPalletsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListShipmentPalletsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listShipmentPallets({ planId: "some example string", shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListShipmentPalletsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>pageSize?</code> | <code>number</code> | The number of pallets to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listShipmentPallets(request)`

- **OnSuccess**: <code>[ListShipmentPalletsResponse](src/models/list-shipment-pallets-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListShipmentPalletsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listShipmentPallets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListShipmentPalletsResponse, WfsInbound.ListShipmentPalletsError&gt;</code>, with `result.value` of type <code>[ListShipmentPalletsResponse](src/models/list-shipment-pallets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTransportationOptions(request: WfsInbound.ListTransportationOptionsRequest, options?: RequestOptions): ApiPromise&lt;ListTransportationOptionsResponse, WfsInbound.ListTransportationOptionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.listTransportationOptions({ planId: "some example string" });
  // TODO: Handle 'response' of type ListTransportationOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ListTransportationOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .listTransportationOptions({ planId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTransportationOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>pageSize?</code> | <code>number</code> | The number of transportation options to return in the response matching the given query. |
| <code>paginationToken?</code> | <code>string</code> | A token to fetch a certain page when there are multiple pages worth of results. |
| <code>placementOptionId?</code> | <code>string</code> | The placement option to get transportation options for. Either `placementOptionId` or `shipmentId` must be specified. |
| <code>shipmentId?</code> | <code>string</code> | The shipment to get transportation options for. Either `placementOptionId` or `shipmentId` must be specified. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.listTransportationOptions(request)`

- **OnSuccess**: <code>[ListTransportationOptionsResponse](src/models/list-transportation-options-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ListTransportationOptionsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.listTransportationOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTransportationOptionsResponse, WfsInbound.ListTransportationOptionsError&gt;</code>, with `result.value` of type <code>[ListTransportationOptionsResponse](src/models/list-transportation-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scheduleSelfShipAppointment(request: WfsInbound.ScheduleSelfShipAppointmentRequestParams, options?: RequestOptions): ApiPromise&lt;ScheduleSelfShipAppointmentResponse, WfsInbound.ScheduleSelfShipAppointmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.scheduleSelfShipAppointment({
    planId: "some example string",
    shipmentId: "some example string",
    slotId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type ScheduleSelfShipAppointmentResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.ScheduleSelfShipAppointmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .scheduleSelfShipAppointment({
    planId: "some example string",
    shipmentId: "some example string",
    slotId: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScheduleSelfShipAppointmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>slotId</code> | <code>string</code> | An identifier to a self-ship appointment slot. |
| <code>body</code> | <code>[ScheduleSelfShipAppointmentRequest](src/models/schedule-self-ship-appointment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.scheduleSelfShipAppointment(request)`

- **OnSuccess**: <code>[ScheduleSelfShipAppointmentResponse](src/models/schedule-self-ship-appointment-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.ScheduleSelfShipAppointmentError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.scheduleSelfShipAppointment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScheduleSelfShipAppointmentResponse, WfsInbound.ScheduleSelfShipAppointmentError&gt;</code>, with `result.value` of type <code>[ScheduleSelfShipAppointmentResponse](src/models/schedule-self-ship-appointment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setPackingInformation(request: WfsInbound.SetPackingInformationRequestParams, options?: RequestOptions): ApiPromise&lt;SetPackingInformationResponse, WfsInbound.SetPackingInformationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.setPackingInformation({
    planId: "some example string",
    body: {
      packageGroupings: [
        {
          boxes: [
            {
              contentInformationSource: CommonBoxContentInformationSource.BoxContentProvided,
              dimensions: {
                height: 1.5,
                length: 1.5,
                width: 1.5,
                unitOfMeasurement: CommonUnitOfMeasurement.In,
              },
              quantity: 1,
              weight: { unit: CommonUnitOfWeight.Lb, value: 1.5 },
            },
          ],
        },
      ],
    },
  });
  // TODO: Handle 'response' of type SetPackingInformationResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.SetPackingInformationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .setPackingInformation({
    planId: "some example string",
    body: {
      packageGroupings: [
        {
          boxes: [
            {
              contentInformationSource: CommonBoxContentInformationSource.BoxContentProvided,
              dimensions: {
                height: 1.5,
                length: 1.5,
                width: 1.5,
                unitOfMeasurement: CommonUnitOfMeasurement.In,
              },
              quantity: 1,
              weight: { unit: CommonUnitOfWeight.Lb, value: 1.5 },
            },
          ],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SetPackingInformationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>body</code> | <code>[SetPackingInformationRequest](src/models/set-packing-information-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.setPackingInformation(request)`

- **OnSuccess**: <code>[SetPackingInformationResponse](src/models/set-packing-information-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.SetPackingInformationError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.setPackingInformation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SetPackingInformationResponse, WfsInbound.SetPackingInformationError&gt;</code>, with `result.value` of type <code>[SetPackingInformationResponse](src/models/set-packing-information-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setPrepDetails(request: WfsInbound.SetPrepDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;SetPrepDetailsResponse, WfsInbound.SetPrepDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.setPrepDetails({
    body: {
      marketplaceId: "some example string",
      mskuPrepDetails: [
        {
          msku: "some example string",
          prepCategory: CommonPrepCategory.Adult,
          prepTypes: [CommonPrepType.ItemBlackShrinkwrap],
        },
      ],
    },
  });
  // TODO: Handle 'response' of type SetPrepDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.SetPrepDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .setPrepDetails({
    body: {
      marketplaceId: "some example string",
      mskuPrepDetails: [
        {
          msku: "some example string",
          prepCategory: CommonPrepCategory.Adult,
          prepTypes: [CommonPrepType.ItemBlackShrinkwrap],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SetPrepDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SetPrepDetailsRequest](src/models/set-prep-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.setPrepDetails(request)`

- **OnSuccess**: <code>[SetPrepDetailsResponse](src/models/set-prep-details-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.SetPrepDetailsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.setPrepDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SetPrepDetailsResponse, WfsInbound.SetPrepDetailsError&gt;</code>, with `result.value` of type <code>[SetPrepDetailsResponse](src/models/set-prep-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInboundPlanName(request: WfsInbound.UpdateInboundPlanNameRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WfsInbound.UpdateInboundPlanNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name of an existing inbound plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.wfsInbound.updateInboundPlanName({
    planId: "some example string",
    body: { name: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.UpdateInboundPlanNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .updateInboundPlanName({ planId: "some example string", body: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Unique identifier of the inbound plan. |
| <code>body</code> | <code>[UpdateInboundPlanNameRequest](src/models/update-inbound-plan-name-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.updateInboundPlanName(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WfsInbound.UpdateInboundPlanNameError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.updateInboundPlanName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WfsInbound.UpdateInboundPlanNameError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateItemComplianceDetails(request: WfsInbound.UpdateItemComplianceDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateItemComplianceDetailsResponse, WfsInbound.UpdateItemComplianceDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.updateItemComplianceDetails({
    marketplaceId: "some example string",
    body: { msku: "some example string", taxDetails: {} },
  });
  // TODO: Handle 'response' of type UpdateItemComplianceDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.UpdateItemComplianceDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .updateItemComplianceDetails({
    marketplaceId: "some example string",
    body: { msku: "some example string", taxDetails: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateItemComplianceDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marketplaceId</code> | <code>string</code> | The Walmart Marketplace ID. For a list of possible values, refer to [Marketplace IDs](https://developer-docs.walmart.com/seller-api/docs/marketplace-ids). |
| <code>body</code> | <code>[UpdateItemComplianceDetailsRequest](src/models/update-item-compliance-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.updateItemComplianceDetails(request)`

- **OnSuccess**: <code>[UpdateItemComplianceDetailsResponse](src/models/update-item-compliance-details-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.UpdateItemComplianceDetailsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.updateItemComplianceDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateItemComplianceDetailsResponse, WfsInbound.UpdateItemComplianceDetailsError&gt;</code>, with `result.value` of type <code>[UpdateItemComplianceDetailsResponse](src/models/update-item-compliance-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateShipmentName(request: WfsInbound.UpdateShipmentNameRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WfsInbound.UpdateShipmentNameError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.wfsInbound.updateShipmentName({
    planId: "some example string",
    shipmentId: "some example string",
    body: { name: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.UpdateShipmentNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .updateShipmentName({
    planId: "some example string",
    shipmentId: "some example string",
    body: { name: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[UpdateShipmentNameRequest](src/models/update-shipment-name-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.updateShipmentName(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WfsInbound.UpdateShipmentNameError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.updateShipmentName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WfsInbound.UpdateShipmentNameError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateShipmentSourceAddress(request: WfsInbound.UpdateShipmentSourceAddressRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateShipmentSourceAddressResponse, WfsInbound.UpdateShipmentSourceAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.updateShipmentSourceAddress({
    planId: "some example string",
    shipmentId: "some example string",
    body: {
      address: {
        addressLine1: "some example string",
        city: "some example string",
        countryCode: "some example string",
        name: "some example string",
        phoneNumber: "some example string",
        postalCode: "some example string",
      },
    },
  });
  // TODO: Handle 'response' of type UpdateShipmentSourceAddressResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.UpdateShipmentSourceAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .updateShipmentSourceAddress({
    planId: "some example string",
    shipmentId: "some example string",
    body: {
      address: {
        addressLine1: "some example string",
        city: "some example string",
        countryCode: "some example string",
        name: "some example string",
        phoneNumber: "some example string",
        postalCode: "some example string",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateShipmentSourceAddressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[UpdateShipmentSourceAddressRequest](src/models/update-shipment-source-address-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.updateShipmentSourceAddress(request)`

- **OnSuccess**: <code>[UpdateShipmentSourceAddressResponse](src/models/update-shipment-source-address-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.UpdateShipmentSourceAddressError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.updateShipmentSourceAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateShipmentSourceAddressResponse, WfsInbound.UpdateShipmentSourceAddressError&gt;</code>, with `result.value` of type <code>[UpdateShipmentSourceAddressResponse](src/models/update-shipment-source-address-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateShipmentTrackingDetails(request: WfsInbound.UpdateShipmentTrackingDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateShipmentTrackingDetailsResponse, WfsInbound.UpdateShipmentTrackingDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInbound.updateShipmentTrackingDetails({
    planId: "some example string",
    shipmentId: "some example string",
    body: { trackingDetails: {} },
  });
  // TODO: Handle 'response' of type UpdateShipmentTrackingDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInbound.UpdateShipmentTrackingDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInbound
  .updateShipmentTrackingDetails({
    planId: "some example string",
    shipmentId: "some example string",
    body: { trackingDetails: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateShipmentTrackingDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>planId</code> | <code>string</code> | Identifier of an inbound plan. |
| <code>shipmentId</code> | <code>string</code> | Identifier of a shipment. |
| <code>body</code> | <code>[UpdateShipmentTrackingDetailsRequest](src/models/update-shipment-tracking-details-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInbound.updateShipmentTrackingDetails(request)`

- **OnSuccess**: <code>[UpdateShipmentTrackingDetailsResponse](src/models/update-shipment-tracking-details-response.ts)</code>
- **OnError**: throws <code>[WfsInbound.UpdateShipmentTrackingDetailsError](src/resources/wfs-inbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInbound.updateShipmentTrackingDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateShipmentTrackingDetailsResponse, WfsInbound.UpdateShipmentTrackingDetailsError&gt;</code>, with `result.value` of type <code>[UpdateShipmentTrackingDetailsResponse](src/models/update-shipment-tracking-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FulfillmentOutbound

> Source: [FulfillmentOutbound](src/resources/fulfillment-outbound.ts)

<details>
<summary><code>cancelFulfillmentOrder(request: FulfillmentOutbound.CancelFulfillmentOrderRequest, options?: RequestOptions): ApiPromise&lt;CancelFulfillmentOrderResponse, FulfillmentOutbound.CancelFulfillmentOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.cancelFulfillmentOrder({
    sellerFulfillmentOrderId: "some example string",
  });
  // TODO: Handle 'response' of type CancelFulfillmentOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.CancelFulfillmentOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .cancelFulfillmentOrder({ sellerFulfillmentOrderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelFulfillmentOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerFulfillmentOrderId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.cancelFulfillmentOrder(request)`

- **OnSuccess**: <code>[CancelFulfillmentOrderResponse](src/models/cancel-fulfillment-order-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.CancelFulfillmentOrderError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.cancelFulfillmentOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelFulfillmentOrderResponse, FulfillmentOutbound.CancelFulfillmentOrderError&gt;</code>, with `result.value` of type <code>[CancelFulfillmentOrderResponse](src/models/cancel-fulfillment-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFulfillmentOrder(request: FulfillmentOutbound.CreateFulfillmentOrderRequestParams, options?: RequestOptions): ApiPromise&lt;CreateFulfillmentOrderResponse, FulfillmentOutbound.CreateFulfillmentOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.createFulfillmentOrder({
    body: {
      sellerFulfillmentOrderId: "some example string",
      displayableOrderId: "some example string",
      displayableOrderDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
      shippingSpeedCategory: ShippingSpeedCategory.Standard,
      destinationAddress: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      items: [
        {
          sellerSku: "some example string",
          sellerFulfillmentOrderItemId: "some example string",
          quantity: 1,
        },
      ],
    },
  });
  // TODO: Handle 'response' of type CreateFulfillmentOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.CreateFulfillmentOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .createFulfillmentOrder({
    body: {
      sellerFulfillmentOrderId: "some example string",
      displayableOrderId: "some example string",
      displayableOrderDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
      shippingSpeedCategory: ShippingSpeedCategory.Standard,
      destinationAddress: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      items: [
        {
          sellerSku: "some example string",
          sellerFulfillmentOrderItemId: "some example string",
          quantity: 1,
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFulfillmentOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateFulfillmentOrderRequest](src/models/create-fulfillment-order-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.createFulfillmentOrder(request)`

- **OnSuccess**: <code>[CreateFulfillmentOrderResponse](src/models/create-fulfillment-order-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.CreateFulfillmentOrderError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.createFulfillmentOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFulfillmentOrderResponse, FulfillmentOutbound.CreateFulfillmentOrderError&gt;</code>, with `result.value` of type <code>[CreateFulfillmentOrderResponse](src/models/create-fulfillment-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFulfillmentOrder(request: FulfillmentOutbound.GetFulfillmentOrderRequest, options?: RequestOptions): ApiPromise&lt;GetFulfillmentOrderResponse, FulfillmentOutbound.GetFulfillmentOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.getFulfillmentOrder({
    sellerFulfillmentOrderId: "some example string",
  });
  // TODO: Handle 'response' of type GetFulfillmentOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.GetFulfillmentOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .getFulfillmentOrder({ sellerFulfillmentOrderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFulfillmentOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerFulfillmentOrderId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.getFulfillmentOrder(request)`

- **OnSuccess**: <code>[GetFulfillmentOrderResponse](src/models/get-fulfillment-order-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.GetFulfillmentOrderError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.getFulfillmentOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFulfillmentOrderResponse, FulfillmentOutbound.GetFulfillmentOrderError&gt;</code>, with `result.value` of type <code>[GetFulfillmentOrderResponse](src/models/get-fulfillment-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFulfillmentOrderShipments(request: FulfillmentOutbound.GetFulfillmentOrderShipmentsRequest, options?: RequestOptions): ApiPromise&lt;GetFulfillmentOrderShipmentsResponse, FulfillmentOutbound.GetFulfillmentOrderShipmentsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.getFulfillmentOrderShipments({
    sellerFulfillmentOrderId: "some example string",
  });
  // TODO: Handle 'response' of type GetFulfillmentOrderShipmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.GetFulfillmentOrderShipmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .getFulfillmentOrderShipments({ sellerFulfillmentOrderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFulfillmentOrderShipmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerFulfillmentOrderId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.getFulfillmentOrderShipments(request)`

- **OnSuccess**: <code>[GetFulfillmentOrderShipmentsResponse](src/models/get-fulfillment-order-shipments-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.GetFulfillmentOrderShipmentsError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.getFulfillmentOrderShipments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFulfillmentOrderShipmentsResponse, FulfillmentOutbound.GetFulfillmentOrderShipmentsError&gt;</code>, with `result.value` of type <code>[GetFulfillmentOrderShipmentsResponse](src/models/get-fulfillment-order-shipments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFulfillmentPreview(request: FulfillmentOutbound.GetFulfillmentPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;GetFulfillmentPreviewResponse, FulfillmentOutbound.GetFulfillmentPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns estimated delivery dates, shipping costs, and available ship nodes
for a prospective fulfillment order. Use before creating the order.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.getFulfillmentPreview({
    body: {
      address: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      items: [
        {
          sellerSku: "some example string",
          quantity: 1,
          sellerFulfillmentOrderItemId: "some example string",
        },
      ],
    },
  });
  // TODO: Handle 'response' of type GetFulfillmentPreviewResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.GetFulfillmentPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .getFulfillmentPreview({
    body: {
      address: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      items: [
        {
          sellerSku: "some example string",
          quantity: 1,
          sellerFulfillmentOrderItemId: "some example string",
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFulfillmentPreviewResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetFulfillmentPreviewRequest](src/models/get-fulfillment-preview-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.getFulfillmentPreview(request)`

- **OnSuccess**: <code>[GetFulfillmentPreviewResponse](src/models/get-fulfillment-preview-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.GetFulfillmentPreviewError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.getFulfillmentPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFulfillmentPreviewResponse, FulfillmentOutbound.GetFulfillmentPreviewError&gt;</code>, with `result.value` of type <code>[GetFulfillmentPreviewResponse](src/models/get-fulfillment-preview-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllFulfillmentOrders(request?: FulfillmentOutbound.ListAllFulfillmentOrdersRequest, options?: RequestOptions): ApiPromise&lt;ListAllFulfillmentOrdersResponse, FulfillmentOutbound.ListAllFulfillmentOrdersError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.listAllFulfillmentOrders();
  // TODO: Handle 'response' of type ListAllFulfillmentOrdersResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.ListAllFulfillmentOrdersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound.listAllFulfillmentOrders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAllFulfillmentOrdersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryStartDate?</code> | <code>Date</code> (date-time) | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.listAllFulfillmentOrders(request)`

- **OnSuccess**: <code>[ListAllFulfillmentOrdersResponse](src/models/list-all-fulfillment-orders-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.ListAllFulfillmentOrdersError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.listAllFulfillmentOrders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAllFulfillmentOrdersResponse, FulfillmentOutbound.ListAllFulfillmentOrdersError&gt;</code>, with `result.value` of type <code>[ListAllFulfillmentOrdersResponse](src/models/list-all-fulfillment-orders-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFulfillmentOrder(request: FulfillmentOutbound.UpdateFulfillmentOrderRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateFulfillmentOrderResponse, FulfillmentOutbound.UpdateFulfillmentOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.fulfillmentOutbound.updateFulfillmentOrder({
    sellerFulfillmentOrderId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type UpdateFulfillmentOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type FulfillmentOutbound.UpdateFulfillmentOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fulfillmentOutbound
  .updateFulfillmentOrder({ sellerFulfillmentOrderId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFulfillmentOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerFulfillmentOrderId</code> | <code>string</code> | - |
| <code>body</code> | <code>[UpdateFulfillmentOrderRequest](src/models/update-fulfillment-order-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fulfillmentOutbound.updateFulfillmentOrder(request)`

- **OnSuccess**: <code>[UpdateFulfillmentOrderResponse](src/models/update-fulfillment-order-response.ts)</code>
- **OnError**: throws <code>[FulfillmentOutbound.UpdateFulfillmentOrderError](src/resources/fulfillment-outbound.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fulfillmentOutbound.updateFulfillmentOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFulfillmentOrderResponse, FulfillmentOutbound.UpdateFulfillmentOrderError&gt;</code>, with `result.value` of type <code>[UpdateFulfillmentOrderResponse](src/models/update-fulfillment-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Inventory

> Source: [Inventory](src/resources/inventory.ts)

<details>
<summary><code>bulkUpdateInventory(request: Inventory.BulkUpdateInventoryRequestParams, options?: RequestOptions): ApiPromise&lt;BulkUpdateInventoryResponse, Inventory.BulkUpdateInventoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Bulk inventory update. Max 10 items per request. Exceeding 10 items
returns 400 before this service would otherwise forward the request upstream.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inventory.bulkUpdateInventory({
    body: { items: [{ sellerSku: "some example string", quantity: 1 }] },
  });
  // TODO: Handle 'response' of type BulkUpdateInventoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Inventory.BulkUpdateInventoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inventory
  .bulkUpdateInventory({ body: { items: [{ sellerSku: "some example string", quantity: 1 }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BulkUpdateInventoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[BulkUpdateInventoryRequest](src/models/bulk-update-inventory-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inventory.bulkUpdateInventory(request)`

- **OnSuccess**: <code>[BulkUpdateInventoryResponse](src/models/bulk-update-inventory-response.ts)</code>
- **OnError**: throws <code>[Inventory.BulkUpdateInventoryError](src/resources/inventory.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inventory.bulkUpdateInventory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BulkUpdateInventoryResponse, Inventory.BulkUpdateInventoryError&gt;</code>, with `result.value` of type <code>[BulkUpdateInventoryResponse](src/models/bulk-update-inventory-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInventoryForSku(request: Inventory.GetInventoryForSkuRequest, options?: RequestOptions): ApiPromise&lt;InventorySummary, Inventory.GetInventoryForSkuError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inventory.getInventoryForSku({ sku: "some example string" });
  // TODO: Handle 'response' of type InventorySummary
} catch (err) {
  // TODO: Handle 'err' of type Inventory.GetInventoryForSkuError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inventory.getInventoryForSku({ sku: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InventorySummary
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sku</code> | <code>string</code> | - |
| <code>shipNode?</code> | <code>string</code> | Walmart Ship Node ID (for multi-node sellers) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inventory.getInventoryForSku(request)`

- **OnSuccess**: <code>[InventorySummary](src/models/inventory-summary.ts)</code>
- **OnError**: throws <code>[Inventory.GetInventoryForSkuError](src/resources/inventory.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inventory.getInventoryForSku(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InventorySummary, Inventory.GetInventoryForSkuError&gt;</code>, with `result.value` of type <code>[InventorySummary](src/models/inventory-summary.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInventorySummaries(request?: Inventory.GetInventorySummariesRequest, options?: RequestOptions): ApiPromise&lt;GetInventorySummariesResponse, Inventory.GetInventorySummariesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inventory.getInventorySummaries();
  // TODO: Handle 'response' of type GetInventorySummariesResponse
} catch (err) {
  // TODO: Handle 'err' of type Inventory.GetInventorySummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inventory.getInventorySummaries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInventorySummariesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>skus?</code> | <code>string</code> | Comma-separated seller SKUs (max 10). Exceeding it returns 400 INVALID_REQUEST. |
| <code>shipNode?</code> | <code>string</code> | Walmart Ship Node ID (for multi-node sellers) |
| <code>pageSize?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inventory.getInventorySummaries(request)`

- **OnSuccess**: <code>[GetInventorySummariesResponse](src/models/get-inventory-summaries-response.ts)</code>
- **OnError**: throws <code>[Inventory.GetInventorySummariesError](src/resources/inventory.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inventory.getInventorySummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInventorySummariesResponse, Inventory.GetInventorySummariesError&gt;</code>, with `result.value` of type <code>[GetInventorySummariesResponse](src/models/get-inventory-summaries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInventoryForSku(request: Inventory.UpdateInventoryForSkuRequest, options?: RequestOptions): ApiPromise&lt;UpdateInventoryResponse, Inventory.UpdateInventoryForSkuError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.inventory.updateInventoryForSku({
    sku: "some example string",
    body: { quantity: 1 },
  });
  // TODO: Handle 'response' of type UpdateInventoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Inventory.UpdateInventoryForSkuError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.inventory
  .updateInventoryForSku({ sku: "some example string", body: { quantity: 1 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateInventoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sku</code> | <code>string</code> | - |
| <code>body</code> | <code>[UpdateInventoryRequest](src/models/update-inventory-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.inventory.updateInventoryForSku(request)`

- **OnSuccess**: <code>[UpdateInventoryResponse](src/models/update-inventory-response.ts)</code>
- **OnError**: throws <code>[Inventory.UpdateInventoryForSkuError](src/resources/inventory.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.inventory.updateInventoryForSku(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateInventoryResponse, Inventory.UpdateInventoryForSkuError&gt;</code>, with `result.value` of type <code>[UpdateInventoryResponse](src/models/update-inventory-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WfsInventory

> Source: [WfsInventory](src/resources/wfs-inventory.ts)

<details>
<summary><code>getWfsInventoryItems(request?: WfsInventory.GetWfsInventoryItemsRequest, options?: RequestOptions): ApiPromise&lt;GetWfsInventoryResponse, WfsInventory.GetWfsInventoryItemsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wfsInventory.getWfsInventoryItems();
  // TODO: Handle 'response' of type GetWfsInventoryResponse
} catch (err) {
  // TODO: Handle 'err' of type WfsInventory.GetWfsInventoryItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wfsInventory.getWfsInventoryItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetWfsInventoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>skus?</code> | <code>string</code> | Comma-separated seller SKUs to filter (max 50). Omit to return all WFS items. |
| <code>pageSize?</code> | <code>number</code> | -<br>**Default**: 100 |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wfsInventory.getWfsInventoryItems(request)`

- **OnSuccess**: <code>[GetWfsInventoryResponse](src/models/get-wfs-inventory-response.ts)</code>
- **OnError**: throws <code>[WfsInventory.GetWfsInventoryItemsError](src/resources/wfs-inventory.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.wfsInventory.getWfsInventoryItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetWfsInventoryResponse, WfsInventory.GetWfsInventoryItemsError&gt;</code>, with `result.value` of type <code>[GetWfsInventoryResponse](src/models/get-wfs-inventory-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListingsItems

> Source: [ListingsItems](src/resources/listings-items.ts)

<details>
<summary><code>deleteListingsItem(request: ListingsItems.DeleteListingsItemRequest, options?: RequestOptions): ApiPromise&lt;ListingsItemSubmissionResponse, ListingsItems.DeleteListingsItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to delete a seller's listing, identified
by the seller ID and seller SKU, for the specified marketplaces.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsItems.deleteListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type ListingsItemSubmissionResponse
} catch (err) {
  // TODO: Handle 'err' of type ListingsItems.DeleteListingsItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsItems
  .deleteListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListingsItemSubmissionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerId</code> | <code>string</code> | Unique identifier of the seller. |
| <code>sku</code> | <code>string</code> | Seller SKU that identifies the listing. |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>issueLocale?</code> | <code>string</code> | Locale used for issue messages. Defaults to `en_US`.<br>**Default**: "en_US" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsItems.deleteListingsItem(request)`

- **OnSuccess**: <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: throws <code>[ListingsItems.DeleteListingsItemError](src/resources/listings-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsItems.deleteListingsItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListingsItemSubmissionResponse, ListingsItems.DeleteListingsItemError&gt;</code>, with `result.value` of type <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListingsItem(request: ListingsItems.GetListingsItemRequest, options?: RequestOptions): ApiPromise&lt;ItemListingsItems, ListingsItems.GetListingsItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about a seller's listings item, identified by the seller ID and seller SKU, for the specified marketplaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsItems.getListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type ItemListingsItems
} catch (err) {
  // TODO: Handle 'err' of type ListingsItems.GetListingsItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsItems
  .getListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ItemListingsItems
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerId</code> | <code>string</code> | Unique identifier of the seller. |
| <code>sku</code> | <code>string</code> | Seller SKU that identifies the listing. |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>issueLocale?</code> | <code>string</code> | Locale used for issue messages. Defaults to `en_US`.<br>**Default**: "en_US" |
| <code>includedData?</code> | <code>[IncludedDatumListingsItems](src/models/included-datum-listings-items.ts)[]</code> | Listing details to include in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsItems.getListingsItem(request)`

- **OnSuccess**: <code>[ItemListingsItems](src/models/item-listings-items.ts)</code>
- **OnError**: throws <code>[ListingsItems.GetListingsItemError](src/resources/listings-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsItems.getListingsItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ItemListingsItems, ListingsItems.GetListingsItemError&gt;</code>, with `result.value` of type <code>[ItemListingsItems](src/models/item-listings-items.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchListingsItem(request: ListingsItems.PatchListingsItemRequest, options?: RequestOptions): ApiPromise&lt;ListingsItemSubmissionResponse, ListingsItems.PatchListingsItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to partially update an existing seller's listing,
identified by the seller ID and seller SKU, for the specified marketplaces.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsItems.patchListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
    body: { productType: "some example string", patches: [{ op: Op.Add, path: "some example string" }] },
  });
  // TODO: Handle 'response' of type ListingsItemSubmissionResponse
} catch (err) {
  // TODO: Handle 'err' of type ListingsItems.PatchListingsItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsItems
  .patchListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
    body: { productType: "some example string", patches: [{ op: Op.Add, path: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListingsItemSubmissionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerId</code> | <code>string</code> | Unique identifier of the seller. |
| <code>sku</code> | <code>string</code> | Seller SKU that identifies the listing. |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>issueLocale?</code> | <code>string</code> | Locale used for issue messages. Defaults to `en_US`.<br>**Default**: "en_US" |
| <code>body</code> | <code>[ListingsItemPatchRequest](src/models/listings-item-patch-request.ts)</code> | Information required to partially update a listing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsItems.patchListingsItem(request)`

- **OnSuccess**: <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: throws <code>[ListingsItems.PatchListingsItemError](src/resources/listings-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsItems.patchListingsItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListingsItemSubmissionResponse, ListingsItems.PatchListingsItemError&gt;</code>, with `result.value` of type <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putListingsItem(request: ListingsItems.PutListingsItemRequest, options?: RequestOptions): ApiPromise&lt;ListingsItemSubmissionResponse, ListingsItems.PutListingsItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a request to create or fully update the listing identified
by the seller ID and seller SKU for the specified marketplaces.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsItems.putListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
    body: { productType: "some example string", attributes: { key: {} } },
  });
  // TODO: Handle 'response' of type ListingsItemSubmissionResponse
} catch (err) {
  // TODO: Handle 'err' of type ListingsItems.PutListingsItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsItems
  .putListingsItem({
    sellerId: "some example string",
    sku: "some example string",
    marketplaceIds: ["some example string"],
    body: { productType: "some example string", attributes: { key: {} } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListingsItemSubmissionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerId</code> | <code>string</code> | Unique identifier of the seller. |
| <code>sku</code> | <code>string</code> | Seller SKU that identifies the listing. |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>issueLocale?</code> | <code>string</code> | Locale used for issue messages. Defaults to `en_US`.<br>**Default**: "en_US" |
| <code>body</code> | <code>[ListingsItemPutRequest](src/models/listings-item-put-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsItems.putListingsItem(request)`

- **OnSuccess**: <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: throws <code>[ListingsItems.PutListingsItemError](src/resources/listings-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsItems.putListingsItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListingsItemSubmissionResponse, ListingsItems.PutListingsItemError&gt;</code>, with `result.value` of type <code>[ListingsItemSubmissionResponse](src/models/listings-item-submission-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchListingsItems(request: ListingsItems.SearchListingsItemsRequest, options?: RequestOptions): ApiPromise&lt;ItemSearchResultsListingsItems, ListingsItems.SearchListingsItemsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsItems.searchListingsItems({
    sellerId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type ItemSearchResultsListingsItems
} catch (err) {
  // TODO: Handle 'err' of type ListingsItems.SearchListingsItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsItems
  .searchListingsItems({ sellerId: "some example string", marketplaceIds: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ItemSearchResultsListingsItems
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerId</code> | <code>string</code> | Unique identifier of the seller. |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>includedData?</code> | <code>[IncludedDatumSearchListingsItems](src/models/included-datum-search-listings-items.ts)[]</code> | Listing details to include in the response, such as summaries, attributes, issues, and offers. |
| <code>identifierType?</code> | <code>[IdentifierTypeListingsItems](src/models/identifier-type-listings-items.ts)</code> | Listing field to search by, such as product name, seller SKU, GTIN, or<br>Walmart item ID. Specify the value to search for in `identifierValue`. |
| <code>identifierValue?</code> | <code>string</code> | Value to search for in the field selected by `identifierType`. For example,<br>if `identifierType` is `sku`, enter the seller SKU you want to find. This<br>parameter is ignored if `identifierType` is omitted. |
| <code>lifecycleStatus?</code> | <code>string[]</code> | Filter listings by their stage in the listing lifecycle. You can specify<br>multiple statuses; the response includes listings that match at least one of them. |
| <code>publishedStatus?</code> | <code>string[]</code> | Filter listings by publication status. You can specify multiple statuses;<br>the response includes listings that match at least one of them. |
| <code>unpublishedReasons?</code> | <code>string[]</code> | Filter listings by the reason they are unpublished. You can specify multiple<br>reasons; the response includes listings that match at least one of them. |
| <code>inventoryStatus?</code> | <code>string[]</code> | Filter listings by inventory status. If you provide multiple statuses,<br>a listing is returned if it matches at least one status. |
| <code>fulfillmentType?</code> | <code>string[]</code> | Filter listings by fulfillment type. If you provide multiple types,<br>a listing is returned if it matches at least one type. |
| <code>minCustomerRating?</code> | <code>number</code> | Minimum customer rating for listings in the results. Listings with this rating or higher are included. |
| <code>maxCustomerRating?</code> | <code>number</code> | Maximum customer rating for listings in the results. Listings with this rating or lower are included. |
| <code>minPrice?</code> | <code>number</code> | Minimum price for listings in the results. Listings with this price or higher are included. |
| <code>maxPrice?</code> | <code>number</code> | Maximum price for listings in the results. Listings with this price or lower are included. |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | Field used to sort the results. For example, use `customerRating` to sort listings by customer rating. |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | Order in which to sort the results. Use `ASC` for ascending or `DESC` for descending. This parameter is ignored if `sortBy` is omitted.<br>**Default**: "ASC" |
| <code>pageSize?</code> | <code>number</code> | Maximum number of listings to return per page.<br>**Default**: 10 |
| <code>pageToken?</code> | <code>string</code> | Token used to retrieve the next page of results. Pass the `nextToken` returned in the previous response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsItems.searchListingsItems(request)`

- **OnSuccess**: <code>[ItemSearchResultsListingsItems](src/models/item-search-results-listings-items.ts)</code>
- **OnError**: throws <code>[ListingsItems.SearchListingsItemsError](src/resources/listings-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsItems.searchListingsItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ItemSearchResultsListingsItems, ListingsItems.SearchListingsItemsError&gt;</code>, with `result.value` of type <code>[ItemSearchResultsListingsItems](src/models/item-search-results-listings-items.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListingsRestrictions

> Source: [ListingsRestrictions](src/resources/listings-restrictions.ts)

<details>
<summary><code>getListingsRestrictions(request: ListingsRestrictions.GetListingsRestrictionsRequest, options?: RequestOptions): ApiPromise&lt;RestrictionList, ListingsRestrictions.GetListingsRestrictionsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listingsRestrictions.getListingsRestrictions({
    asin: "some example string",
    conditionType: ConditionTypeListingsRestrictions.NewNew,
    sellerId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type RestrictionList
} catch (err) {
  // TODO: Handle 'err' of type ListingsRestrictions.GetListingsRestrictionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listingsRestrictions
  .getListingsRestrictions({
    asin: "some example string",
    conditionType: ConditionTypeListingsRestrictions.NewNew,
    sellerId: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestrictionList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>asin</code> | <code>string</code> | Walmart Item ID (maps to ASIN in Walmart Seller API) |
| <code>conditionType</code> | <code>[ConditionTypeListingsRestrictions](src/models/condition-type-listings-restrictions.ts)</code> | - |
| <code>sellerId</code> | <code>string</code> | - |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>reasonLocale?</code> | <code>string</code> | Locale for localized restriction reason messages<br>**Default**: "en_US" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listingsRestrictions.getListingsRestrictions(request)`

- **OnSuccess**: <code>[RestrictionList](src/models/restriction-list.ts)</code>
- **OnError**: throws <code>[ListingsRestrictions.GetListingsRestrictionsError](src/resources/listings-restrictions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listingsRestrictions.getListingsRestrictions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestrictionList, ListingsRestrictions.GetListingsRestrictionsError&gt;</code>, with `result.value` of type <code>[RestrictionList](src/models/restriction-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MerchantFulfillment

> Source: [MerchantFulfillment](src/resources/merchant-fulfillment.ts)

<details>
<summary><code>cancelShipment(request: MerchantFulfillment.CancelShipmentRequest, options?: RequestOptions): ApiPromise&lt;CancelShipmentResponse, MerchantFulfillment.CancelShipmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.merchantFulfillment.cancelShipment({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type CancelShipmentResponse
} catch (err) {
  // TODO: Handle 'err' of type MerchantFulfillment.CancelShipmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.merchantFulfillment
  .cancelShipment({ shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelShipmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.merchantFulfillment.cancelShipment(request)`

- **OnSuccess**: <code>[CancelShipmentResponse](src/models/cancel-shipment-response.ts)</code>
- **OnError**: throws <code>[MerchantFulfillment.CancelShipmentError](src/resources/merchant-fulfillment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.merchantFulfillment.cancelShipment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelShipmentResponse, MerchantFulfillment.CancelShipmentError&gt;</code>, with `result.value` of type <code>[CancelShipmentResponse](src/models/cancel-shipment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createShipment(request: MerchantFulfillment.CreateShipmentRequestParams, options?: RequestOptions): ApiPromise&lt;CreateShipmentResponse, MerchantFulfillment.CreateShipmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a shipment for an order, purchases a shipping label from the
selected carrier, and returns the label for printing.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.merchantFulfillment.createShipment({
    body: {
      shipmentRequestDetails: {
        purchaseOrderId: "some example string",
        shipFromAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        shipToAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        packageDimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
        weight: { value: 1.5, unit: UnitWeight.Oz },
        shipDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
        shippingServiceOptions: {},
      },
      shippingServiceId: "some example string",
    },
  });
  // TODO: Handle 'response' of type CreateShipmentResponse
} catch (err) {
  // TODO: Handle 'err' of type MerchantFulfillment.CreateShipmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.merchantFulfillment
  .createShipment({
    body: {
      shipmentRequestDetails: {
        purchaseOrderId: "some example string",
        shipFromAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        shipToAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        packageDimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
        weight: { value: 1.5, unit: UnitWeight.Oz },
        shipDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
        shippingServiceOptions: {},
      },
      shippingServiceId: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateShipmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateShipmentRequest](src/models/create-shipment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.merchantFulfillment.createShipment(request)`

- **OnSuccess**: <code>[CreateShipmentResponse](src/models/create-shipment-response.ts)</code>
- **OnError**: throws <code>[MerchantFulfillment.CreateShipmentError](src/resources/merchant-fulfillment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.merchantFulfillment.createShipment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateShipmentResponse, MerchantFulfillment.CreateShipmentError&gt;</code>, with `result.value` of type <code>[CreateShipmentResponse](src/models/create-shipment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEligibleShippingServices(request: MerchantFulfillment.GetEligibleShippingServicesRequestParams, options?: RequestOptions): ApiPromise&lt;GetEligibleShippingServicesResponse, MerchantFulfillment.GetEligibleShippingServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns available carriers and rates for a shipment based on package
dimensions, weight, and destination address.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.merchantFulfillment.getEligibleShippingServices({
    body: {
      shipmentRequestDetails: {
        purchaseOrderId: "some example string",
        shipFromAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        shipToAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        packageDimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
        weight: { value: 1.5, unit: UnitWeight.Oz },
        shipDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
        shippingServiceOptions: {},
      },
    },
  });
  // TODO: Handle 'response' of type GetEligibleShippingServicesResponse
} catch (err) {
  // TODO: Handle 'err' of type MerchantFulfillment.GetEligibleShippingServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.merchantFulfillment
  .getEligibleShippingServices({
    body: {
      shipmentRequestDetails: {
        purchaseOrderId: "some example string",
        shipFromAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        shipToAddress: {
          name: "some example string",
          addressLine1: "some example string",
          city: "some example string",
          stateOrRegion: "some example string",
          postalCode: "some example string",
          countryCode: "US",
        },
        packageDimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
        weight: { value: 1.5, unit: UnitWeight.Oz },
        shipDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
        shippingServiceOptions: {},
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEligibleShippingServicesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetEligibleShippingServicesRequest](src/models/get-eligible-shipping-services-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.merchantFulfillment.getEligibleShippingServices(request)`

- **OnSuccess**: <code>[GetEligibleShippingServicesResponse](src/models/get-eligible-shipping-services-response.ts)</code>
- **OnError**: throws <code>[MerchantFulfillment.GetEligibleShippingServicesError](src/resources/merchant-fulfillment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.merchantFulfillment.getEligibleShippingServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEligibleShippingServicesResponse, MerchantFulfillment.GetEligibleShippingServicesError&gt;</code>, with `result.value` of type <code>[GetEligibleShippingServicesResponse](src/models/get-eligible-shipping-services-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLabel(request: MerchantFulfillment.GetLabelRequest, options?: RequestOptions): ApiPromise&lt;Label, MerchantFulfillment.GetLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the purchased shipping label for a shipment in the requested
file format for printing.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.merchantFulfillment.getLabel({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type Label
} catch (err) {
  // TODO: Handle 'err' of type MerchantFulfillment.GetLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.merchantFulfillment.getLabel({ shipmentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Label
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | - |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | -<br>**Default**: "PDF" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.merchantFulfillment.getLabel(request)`

- **OnSuccess**: <code>[Label](src/models/label.ts)</code>
- **OnError**: throws <code>[MerchantFulfillment.GetLabelError](src/resources/merchant-fulfillment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.merchantFulfillment.getLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Label, MerchantFulfillment.GetLabelError&gt;</code>, with `result.value` of type <code>[Label](src/models/label.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipment2(request: MerchantFulfillment.GetShipment2Request, options?: RequestOptions): ApiPromise&lt;GetShipmentResponse, MerchantFulfillment.GetShipment2Error&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.merchantFulfillment.getShipment2({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type GetShipmentResponse
} catch (err) {
  // TODO: Handle 'err' of type MerchantFulfillment.GetShipment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.merchantFulfillment
  .getShipment2({ shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShipmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.merchantFulfillment.getShipment2(request)`

- **OnSuccess**: <code>[GetShipmentResponse](src/models/get-shipment-response.ts)</code>
- **OnError**: throws <code>[MerchantFulfillment.GetShipment2Error](src/resources/merchant-fulfillment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.merchantFulfillment.getShipment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShipmentResponse, MerchantFulfillment.GetShipment2Error&gt;</code>, with `result.value` of type <code>[GetShipmentResponse](src/models/get-shipment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Orders

> Source: [Orders](src/resources/orders.ts)

<details>
<summary><code>acknowledgeOrder(request: Orders.AcknowledgeOrderRequestParams, options?: RequestOptions): ApiPromise&lt;AcknowledgeOrderResponse, Orders.AcknowledgeOrderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Acknowledges receipt of the specified order lines in a Walmart Marketplace order. Returns the purchase order ID and the timestamp when the acknowledgment was recorded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.acknowledgeOrder({
    purchaseOrderId: "some example string",
    body: { orderLines: [{ lineNumber: "some example string" }] },
  });
  // TODO: Handle 'response' of type AcknowledgeOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.AcknowledgeOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .acknowledgeOrder({
    purchaseOrderId: "some example string",
    body: { orderLines: [{ lineNumber: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AcknowledgeOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[AcknowledgeOrderRequest](src/models/acknowledge-order-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.acknowledgeOrder(request)`

- **OnSuccess**: <code>[AcknowledgeOrderResponse](src/models/acknowledge-order-response.ts)</code>
- **OnError**: throws <code>[Orders.AcknowledgeOrderError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.acknowledgeOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AcknowledgeOrderResponse, Orders.AcknowledgeOrderError&gt;</code>, with `result.value` of type <code>[AcknowledgeOrderResponse](src/models/acknowledge-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelOrderLines(request: Orders.CancelOrderLinesRequestParams, options?: RequestOptions): ApiPromise&lt;CancelOrderLinesResponse, Orders.CancelOrderLinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified order lines in a Walmart Marketplace order and records the cancellation reason for each line. You can specify the quantity to cancel for each order line. Returns the purchase order ID and the cancellation timestamp.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.cancelOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [
        { lineNumber: "some example string", cancellationReason: CancellationReason.CustomerRequested },
      ],
    },
  });
  // TODO: Handle 'response' of type CancelOrderLinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.CancelOrderLinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .cancelOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [
        { lineNumber: "some example string", cancellationReason: CancellationReason.CustomerRequested },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelOrderLinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[CancelOrderLinesRequest](src/models/cancel-order-lines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.cancelOrderLines(request)`

- **OnSuccess**: <code>[CancelOrderLinesResponse](src/models/cancel-order-lines-response.ts)</code>
- **OnError**: throws <code>[Orders.CancelOrderLinesError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.cancelOrderLines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelOrderLinesResponse, Orders.CancelOrderLinesError&gt;</code>, with `result.value` of type <code>[CancelOrderLinesResponse](src/models/cancel-order-lines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deliverOrderLines(request: Orders.DeliverOrderLinesRequestParams, options?: RequestOptions): ApiPromise&lt;DeliverOrderLinesResponse, Orders.DeliverOrderLinesError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.deliverOrderLines({
    purchaseOrderId: "some example string",
    body: { orderLines: [{ lineNumber: "some example string" }] },
  });
  // TODO: Handle 'response' of type DeliverOrderLinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.DeliverOrderLinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .deliverOrderLines({
    purchaseOrderId: "some example string",
    body: { orderLines: [{ lineNumber: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeliverOrderLinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[DeliverOrderLinesRequest](src/models/deliver-order-lines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.deliverOrderLines(request)`

- **OnSuccess**: <code>[DeliverOrderLinesResponse](src/models/deliver-order-lines-response.ts)</code>
- **OnError**: throws <code>[Orders.DeliverOrderLinesError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.deliverOrderLines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeliverOrderLinesResponse, Orders.DeliverOrderLinesError&gt;</code>, with `result.value` of type <code>[DeliverOrderLinesResponse](src/models/deliver-order-lines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrder(request: Orders.GetOrderRequest, options?: RequestOptions): ApiPromise&lt;GetOrderResponse, Orders.GetOrderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Walmart Marketplace order, including order status, fulfillment information, and order line details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrder({ purchaseOrderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.getOrder({ purchaseOrderId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrder(request)`

- **OnSuccess**: <code>[GetOrderResponse](src/models/get-order-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderResponse, Orders.GetOrderError&gt;</code>, with `result.value` of type <code>[GetOrderResponse](src/models/get-order-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderAddress(request: Orders.GetOrderAddressRequest, options?: RequestOptions): ApiPromise&lt;GetOrderAddressResponse, Orders.GetOrderAddressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the shipping address associated with a Walmart Marketplace order,
including the recipient's name and postal address.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrderAddress({ purchaseOrderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderAddressResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.getOrderAddress({ purchaseOrderId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderAddressResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrderAddress(request)`

- **OnSuccess**: <code>[GetOrderAddressResponse](src/models/get-order-address-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderAddressError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrderAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderAddressResponse, Orders.GetOrderAddressError&gt;</code>, with `result.value` of type <code>[GetOrderAddressResponse](src/models/get-order-address-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderBuyerInfo(request: Orders.GetOrderBuyerInfoRequest, options?: RequestOptions): ApiPromise&lt;GetOrderBuyerInfoResponse, Orders.GetOrderBuyerInfoError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrderBuyerInfo({ purchaseOrderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderBuyerInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderBuyerInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .getOrderBuyerInfo({ purchaseOrderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderBuyerInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrderBuyerInfo(request)`

- **OnSuccess**: <code>[GetOrderBuyerInfoResponse](src/models/get-order-buyer-info-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderBuyerInfoError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrderBuyerInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderBuyerInfoResponse, Orders.GetOrderBuyerInfoError&gt;</code>, with `result.value` of type <code>[GetOrderBuyerInfoResponse](src/models/get-order-buyer-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderItems(request: Orders.GetOrderItemsRequest, options?: RequestOptions): ApiPromise&lt;GetOrderItemsResponse, Orders.GetOrderItemsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrderItems({ purchaseOrderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderItemsResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.getOrderItems({ purchaseOrderId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderItemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrderItems(request)`

- **OnSuccess**: <code>[GetOrderItemsResponse](src/models/get-order-items-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderItemsError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrderItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderItemsResponse, Orders.GetOrderItemsError&gt;</code>, with `result.value` of type <code>[GetOrderItemsResponse](src/models/get-order-items-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderRegulatedInfo(request: Orders.GetOrderRegulatedInfoRequest, options?: RequestOptions): ApiPromise&lt;GetOrderRegulatedInfoResponse, Orders.GetOrderRegulatedInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves regulated-item verification information for a Walmart Marketplace order,
including applicable age and identity verification requirements.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrderRegulatedInfo({ purchaseOrderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderRegulatedInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderRegulatedInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .getOrderRegulatedInfo({ purchaseOrderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderRegulatedInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrderRegulatedInfo(request)`

- **OnSuccess**: <code>[GetOrderRegulatedInfoResponse](src/models/get-order-regulated-info-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderRegulatedInfoError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrderRegulatedInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderRegulatedInfoResponse, Orders.GetOrderRegulatedInfoError&gt;</code>, with `result.value` of type <code>[GetOrderRegulatedInfoResponse](src/models/get-order-regulated-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrders(request?: Orders.GetOrdersRequest, options?: RequestOptions): ApiPromise&lt;GetOrdersResponse, Orders.GetOrdersError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrders();
  // TODO: Handle 'response' of type GetOrdersResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrdersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.getOrders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrdersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | Filters orders created after the specified date and time (ISO 8601).<br>This parameter is not currently supported. If provided, the API<br>returns `400` with `FILTER_NOT_SUPPORTED`. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | Filters orders created before the specified date and time (ISO 8601).<br>This parameter is not currently supported. If provided, the API<br>returns `400` with `FILTER_NOT_SUPPORTED`. |
| <code>lastUpdatedAfter?</code> | <code>Date</code> (date-time) | Filters orders updated after the specified date and time (ISO 8601).<br>This parameter is not currently supported. If provided, the API<br>returns `400` with `FILTER_NOT_SUPPORTED`. |
| <code>orderStatuses?</code> | <code>[OrderStatusGetOrders](src/models/order-status-get-orders.ts)[]</code> | Filters orders by status. Only one status is supported per request.<br>Providing multiple statuses returns `400` with `FILTER_NOT_SUPPORTED`. |
| <code>fulfillmentTypes?</code> | <code>[FulfillmentTypeGetOrders](src/models/fulfillment-type-get-orders.ts)[]</code> | Filters orders by fulfillment type.<br>Not currently supported: Providing this parameter returns `400` with `FILTER_NOT_SUPPORTED` |
| <code>pageSize?</code> | <code>number</code> | Maximum number of orders to return per page.<br>**Default**: 100 |
| <code>nextToken?</code> | <code>string</code> | Pagination token returned in `payload.nextToken` from the previous response. Use this token to retrieve the next page of orders. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrders(request)`

- **OnSuccess**: <code>[GetOrdersResponse](src/models/get-orders-response.ts)</code>
- **OnError**: throws <code>[Orders.GetOrdersError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrdersResponse, Orders.GetOrdersError&gt;</code>, with `result.value` of type <code>[GetOrdersResponse](src/models/get-orders-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>refundOrderLines(request: Orders.RefundOrderLinesRequestParams, options?: RequestOptions): ApiPromise&lt;RefundOrderLinesResponse, Orders.RefundOrderLinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Issues a seller-initiated refund for one or more order lines. Provide `refundAmount` and `refundType`
for each line, and optionally include `reason`.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.refundOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [{ lineNumber: "some example string", refundAmount: {}, refundType: RefundType.Return }],
    },
  });
  // TODO: Handle 'response' of type RefundOrderLinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.RefundOrderLinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .refundOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [{ lineNumber: "some example string", refundAmount: {}, refundType: RefundType.Return }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RefundOrderLinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[RefundOrderLinesRequest](src/models/refund-order-lines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.refundOrderLines(request)`

- **OnSuccess**: <code>[RefundOrderLinesResponse](src/models/refund-order-lines-response.ts)</code>
- **OnError**: throws <code>[Orders.RefundOrderLinesError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.refundOrderLines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RefundOrderLinesResponse, Orders.RefundOrderLinesError&gt;</code>, with `result.value` of type <code>[RefundOrderLinesResponse](src/models/refund-order-lines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>shipOrderLines(request: Orders.ShipOrderLinesRequestParams, options?: RequestOptions): ApiPromise&lt;ShipOrderLinesResponse, Orders.ShipOrderLinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Confirms shipment of the specified order lines in a Walmart Marketplace order, including carrier, tracking number, and shipment date. Returns the purchase order ID and the timestamp when the shipment was recorded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.shipOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [
        {
          lineNumber: "some example string",
          trackingInfo: {
            carrier: Carrier.Ups,
            trackingNumber: "some example string",
            shippedDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          },
        },
      ],
    },
  });
  // TODO: Handle 'response' of type ShipOrderLinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.ShipOrderLinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .shipOrderLines({
    purchaseOrderId: "some example string",
    body: {
      orderLines: [
        {
          lineNumber: "some example string",
          trackingInfo: {
            carrier: Carrier.Ups,
            trackingNumber: "some example string",
            shippedDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          },
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ShipOrderLinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[ShipOrderLinesRequest](src/models/ship-order-lines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.shipOrderLines(request)`

- **OnSuccess**: <code>[ShipOrderLinesResponse](src/models/ship-order-lines-response.ts)</code>
- **OnError**: throws <code>[Orders.ShipOrderLinesError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.shipOrderLines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ShipOrderLinesResponse, Orders.ShipOrderLinesError&gt;</code>, with `result.value` of type <code>[ShipOrderLinesResponse](src/models/ship-order-lines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>shipOrderMultiPackage(request: Orders.ShipOrderMultiPackageRequest, options?: RequestOptions): ApiPromise&lt;MultiPackageShipResponse, Orders.ShipOrderMultiPackageError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.shipOrderMultiPackage({
    purchaseOrderId: "some example string",
    body: {
      packages: [
        {
          trackingInfo: {
            carrier: Carrier.Ups,
            trackingNumber: "some example string",
            shippedDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          },
          lines: [{ lineNumber: "some example string" }],
        },
      ],
    },
  });
  // TODO: Handle 'response' of type MultiPackageShipResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.ShipOrderMultiPackageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .shipOrderMultiPackage({
    purchaseOrderId: "some example string",
    body: {
      packages: [
        {
          trackingInfo: {
            carrier: Carrier.Ups,
            trackingNumber: "some example string",
            shippedDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          },
          lines: [{ lineNumber: "some example string" }],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MultiPackageShipResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[MultiPackageShipRequest](src/models/multi-package-ship-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.shipOrderMultiPackage(request)`

- **OnSuccess**: <code>[MultiPackageShipResponse](src/models/multi-package-ship-response.ts)</code>
- **OnError**: throws <code>[Orders.ShipOrderMultiPackageError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.shipOrderMultiPackage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MultiPackageShipResponse, Orders.ShipOrderMultiPackageError&gt;</code>, with `result.value` of type <code>[MultiPackageShipResponse](src/models/multi-package-ship-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateShipmentStatus(request: Orders.UpdateShipmentStatusRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateShipmentStatusResponse, Orders.UpdateShipmentStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.updateShipmentStatus({
    purchaseOrderId: "some example string",
    body: {
      shipmentStatus: ShipmentStatusOrders.ReadyForPickup,
      orderLines: [{ lineNumber: "some example string" }],
    },
  });
  // TODO: Handle 'response' of type UpdateShipmentStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.UpdateShipmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .updateShipmentStatus({
    purchaseOrderId: "some example string",
    body: {
      shipmentStatus: ShipmentStatusOrders.ReadyForPickup,
      orderLines: [{ lineNumber: "some example string" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateShipmentStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[UpdateShipmentStatusRequest](src/models/update-shipment-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.updateShipmentStatus(request)`

- **OnSuccess**: <code>[UpdateShipmentStatusResponse](src/models/update-shipment-status-response.ts)</code>
- **OnError**: throws <code>[Orders.UpdateShipmentStatusError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.updateShipmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateShipmentStatusResponse, Orders.UpdateShipmentStatusError&gt;</code>, with `result.value` of type <code>[UpdateShipmentStatusResponse](src/models/update-shipment-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVerificationStatus(request: Orders.UpdateVerificationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateVerificationStatusResponse, Orders.UpdateVerificationStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.updateVerificationStatus({
    purchaseOrderId: "some example string",
    body: { verificationStatus: VerificationStatus.Approved },
  });
  // TODO: Handle 'response' of type UpdateVerificationStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Orders.UpdateVerificationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders
  .updateVerificationStatus({
    purchaseOrderId: "some example string",
    body: { verificationStatus: VerificationStatus.Approved },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVerificationStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>purchaseOrderId</code> | <code>string</code> | Purchase order identifier assigned by Walmart. |
| <code>body</code> | <code>[UpdateVerificationStatusRequest](src/models/update-verification-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.updateVerificationStatus(request)`

- **OnSuccess**: <code>[UpdateVerificationStatusResponse](src/models/update-verification-status-response.ts)</code>
- **OnError**: throws <code>[Orders.UpdateVerificationStatusError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.updateVerificationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVerificationStatusResponse, Orders.UpdateVerificationStatusError&gt;</code>, with `result.value` of type <code>[UpdateVerificationStatusResponse](src/models/update-verification-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Settlement

> Source: [Settlement](src/resources/settlement.ts)

<details>
<summary><code>listSettlementDetails(request: Settlement.ListSettlementDetailsRequest, options?: RequestOptions): ApiPromise&lt;SettlementDetailsResponse, Settlement.ListSettlementDetailsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.settlement.listSettlementDetails({
    partnerId: "some example string",
    reportDate: "some example string",
  });
  // TODO: Handle 'response' of type SettlementDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Settlement.ListSettlementDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.settlement
  .listSettlementDetails({ partnerId: "some example string", reportDate: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettlementDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |
| <code>reportDate</code> | <code>string</code> | Report date in MMddyyyy format (e.g. 06172026) |
| <code>pageSize?</code> | <code>number</code> | Maximum number of results to return per page.<br>**Default**: 10 |
| <code>nextToken?</code> | <code>string</code> | Opaque cursor from a prior response; omit for first page |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.settlement.listSettlementDetails(request)`

- **OnSuccess**: <code>[SettlementDetailsResponse](src/models/settlement-details-response.ts)</code>
- **OnError**: throws <code>[Settlement.ListSettlementDetailsError](src/resources/settlement.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.settlement.listSettlementDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettlementDetailsResponse, Settlement.ListSettlementDetailsError&gt;</code>, with `result.value` of type <code>[SettlementDetailsResponse](src/models/settlement-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSettlementPeriods(request?: Settlement.ListSettlementPeriodsRequest, options?: RequestOptions): ApiPromise&lt;SettlementPeriodsResponse, Settlement.ListSettlementPeriodsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns available settlement period dates for the authenticated seller.
Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/availableReconFiles.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.settlement.listSettlementPeriods();
  // TODO: Handle 'response' of type SettlementPeriodsResponse
} catch (err) {
  // TODO: Handle 'err' of type Settlement.ListSettlementPeriodsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.settlement.listSettlementPeriods().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettlementPeriodsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | Maximum number of results to return per page.<br>**Default**: 10 |
| <code>nextToken?</code> | <code>string</code> | Opaque cursor from a prior response; omit for first page |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.settlement.listSettlementPeriods(request)`

- **OnSuccess**: <code>[SettlementPeriodsResponse](src/models/settlement-periods-response.ts)</code>
- **OnError**: throws <code>[Settlement.ListSettlementPeriodsError](src/resources/settlement.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.settlement.listSettlementPeriods(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettlementPeriodsResponse, Settlement.ListSettlementPeriodsError&gt;</code>, with `result.value` of type <code>[SettlementPeriodsResponse](src/models/settlement-periods-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchTransactions(request?: Settlement.SearchTransactionsRequest, options?: RequestOptions): ApiPromise&lt;TransactionSearchResponse, Settlement.SearchTransactionsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.settlement.searchTransactions();
  // TODO: Handle 'response' of type TransactionSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Settlement.SearchTransactionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.settlement.searchTransactions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TransactionSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | Maximum number of results to return per page.<br>**Default**: 10 |
| <code>nextToken?</code> | <code>string</code> | Opaque cursor from a prior response; omit for first page |
| <code>postedAfter?</code> | <code>Date</code> (date-time) | Only return transactions posted after (or on) this date/time (ISO 8601). |
| <code>postedBefore?</code> | <code>Date</code> (date-time) | Only return transactions posted before (but not on) this date/time (ISO 8601). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.settlement.searchTransactions(request)`

- **OnSuccess**: <code>[TransactionSearchResponse](src/models/transaction-search-response.ts)</code>
- **OnError**: throws <code>[Settlement.SearchTransactionsError](src/resources/settlement.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.settlement.searchTransactions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TransactionSearchResponse, Settlement.SearchTransactionsError&gt;</code>, with `result.value` of type <code>[TransactionSearchResponse](src/models/transaction-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reconciliation

> Source: [Reconciliation](src/resources/reconciliation.ts)

<details>
<summary><code>checkDownloadReportByPeriod(request: Reconciliation.CheckDownloadReportByPeriodRequest, options?: RequestOptions): ApiPromise&lt;ReportAvailabilityResponse, Reconciliation.CheckDownloadReportByPeriodError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reconciliation.checkDownloadReportByPeriod({
    partnerId: "some example string",
    date: "2024-01-15",
  });
  // TODO: Handle 'response' of type ReportAvailabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Reconciliation.CheckDownloadReportByPeriodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reconciliation
  .checkDownloadReportByPeriod({ partnerId: "some example string", date: "2024-01-15" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReportAvailabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |
| <code>date</code> | <code>string</code> (date) | Report date in yyyy-MM-dd format |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reconciliation.checkDownloadReportByPeriod(request)`

- **OnSuccess**: <code>[ReportAvailabilityResponse](src/models/report-availability-response.ts)</code>
- **OnError**: throws <code>[Reconciliation.CheckDownloadReportByPeriodError](src/resources/reconciliation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reconciliation.checkDownloadReportByPeriod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReportAvailabilityResponse, Reconciliation.CheckDownloadReportByPeriodError&gt;</code>, with `result.value` of type <code>[ReportAvailabilityResponse](src/models/report-availability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadReconciliationReport(request: Reconciliation.DownloadReconciliationReportRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, Reconciliation.DownloadReconciliationReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads a reconciliation report ZIP for the given partner and date.
Delegates to mp-payment-reporting GET /v1/mt/report/reconreport/reconFile (Azure MT storage).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reconciliation.downloadReconciliationReport({
    reconciliationReportId: "some example string",
    partnerId: "some example string",
  });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type Reconciliation.DownloadReconciliationReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reconciliation
  .downloadReconciliationReport({
    reconciliationReportId: "some example string",
    partnerId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reconciliationReportId</code> | <code>string</code> | Reconciliation report identifier — the report date in MMddyyyy format (e.g. 06172026) |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reconciliation.downloadReconciliationReport(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[Reconciliation.DownloadReconciliationReportError](src/resources/reconciliation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reconciliation.downloadReconciliationReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, Reconciliation.DownloadReconciliationReportError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReconciliationDates(request: Reconciliation.ListReconciliationDatesRequest, options?: RequestOptions): ApiPromise&lt;ReportAvailabilityResponse, Reconciliation.ListReconciliationDatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the set of available reconciliation report dates for a partner.
Delegates to mp-payment-reporting GET /v3/report/reconreport/availableReconFiles.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reconciliation.listReconciliationDates({ partnerId: "some example string" });
  // TODO: Handle 'response' of type ReportAvailabilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Reconciliation.ListReconciliationDatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reconciliation
  .listReconciliationDates({ partnerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReportAvailabilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reconciliation.listReconciliationDates(request)`

- **OnSuccess**: <code>[ReportAvailabilityResponse](src/models/report-availability-response.ts)</code>
- **OnError**: throws <code>[Reconciliation.ListReconciliationDatesError](src/resources/reconciliation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reconciliation.listReconciliationDates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReportAvailabilityResponse, Reconciliation.ListReconciliationDatesError&gt;</code>, with `result.value` of type <code>[ReportAvailabilityResponse](src/models/report-availability-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reports

> Source: [Reports](src/resources/reports.ts)

<details>
<summary><code>cancelReport(request: Reports.CancelReportRequest, options?: RequestOptions): ApiPromise&lt;CancelReportResponse, Reports.CancelReportError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.cancelReport({ reportId: "some example string" });
  // TODO: Handle 'response' of type CancelReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.CancelReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.cancelReport({ reportId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reportId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.cancelReport(request)`

- **OnSuccess**: <code>[CancelReportResponse](src/models/cancel-report-response.ts)</code>
- **OnError**: throws <code>[Reports.CancelReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.cancelReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelReportResponse, Reports.CancelReportError&gt;</code>, with `result.value` of type <code>[CancelReportResponse](src/models/cancel-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReport(request: Reports.CreateReportRequest, options?: RequestOptions): ApiPromise&lt;CreateReportResponse, Reports.CreateReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a report request. Poll `GET /v4/reports/{report-id}` for status.
The report type taxonomy for financial reports is not yet finalized.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.createReport({ body: { reportType: ReportType.Item } });
  // TODO: Handle 'response' of type CreateReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.CreateReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.createReport({ body: { reportType: ReportType.Item } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateReportSpecification](src/models/create-report-specification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.createReport(request)`

- **OnSuccess**: <code>[CreateReportResponse](src/models/create-report-response.ts)</code>
- **OnError**: throws <code>[Reports.CreateReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.createReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateReportResponse, Reports.CreateReportError&gt;</code>, with `result.value` of type <code>[CreateReportResponse](src/models/create-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadNewReport(request: Reports.DownloadNewReportRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, Reports.DownloadNewReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the current-format settlement summary report ZIP.
Delegates to mp-payment-reporting GET /v3/report/reconreport/v1/reconFile (Swift v1 storage).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.downloadNewReport({
    summaryReportId: "some example string",
    partnerId: "some example string",
  });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type Reports.DownloadNewReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports
  .downloadNewReport({ summaryReportId: "some example string", partnerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>summaryReportId</code> | <code>string</code> | Settlement summary report identifier — the report date in MMddyyyy format (e.g. 06172026) |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.downloadNewReport(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[Reports.DownloadNewReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.downloadNewReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, Reports.DownloadNewReportError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadOldReport(request: Reports.DownloadOldReportRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, Reports.DownloadOldReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads the legacy-format settlement summary report ZIP.
Delegates to mp-payment-reporting GET /v3/report/reconreport/reconFile (legacy Swift storage).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.downloadOldReport({
    summaryReportId: "some example string",
    partnerId: "some example string",
  });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type Reports.DownloadOldReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports
  .downloadOldReport({ summaryReportId: "some example string", partnerId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>summaryReportId</code> | <code>string</code> | Settlement summary report identifier — the report date in MMddyyyy format (e.g. 06172026) |
| <code>partnerId</code> | <code>string</code> | Numeric partner/seller ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.downloadOldReport(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[Reports.DownloadOldReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.downloadOldReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, Reports.DownloadOldReportError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReport(request: Reports.GetReportRequest, options?: RequestOptions): ApiPromise&lt;Report, Reports.GetReportError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getReport({ reportId: "some example string" });
  // TODO: Handle 'response' of type Report
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getReport({ reportId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Report
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reportId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getReport(request)`

- **OnSuccess**: <code>[Report](src/models/report.ts)</code>
- **OnError**: throws <code>[Reports.GetReportError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Report, Reports.GetReportError&gt;</code>, with `result.value` of type <code>[Report](src/models/report.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReportDocument(request: Reports.GetReportDocumentRequest, options?: RequestOptions): ApiPromise&lt;ReportDocument, Reports.GetReportDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a pre-signed URL for downloading the completed report.
Do not log the pre-signed URL.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getReportDocument({ documentId: "some example string" });
  // TODO: Handle 'response' of type ReportDocument
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetReportDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getReportDocument({ documentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReportDocument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>documentId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getReportDocument(request)`

- **OnSuccess**: <code>[ReportDocument](src/models/report-document.ts)</code>
- **OnError**: throws <code>[Reports.GetReportDocumentError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getReportDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReportDocument, Reports.GetReportDocumentError&gt;</code>, with `result.value` of type <code>[ReportDocument](src/models/report-document.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReports(request?: Reports.GetReportsRequest, options?: RequestOptions): ApiPromise&lt;GetReportsResponse, Reports.GetReportsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getReports();
  // TODO: Handle 'response' of type GetReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getReports().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reportTypes?</code> | <code>[ReportTypeVariantJxnhoq](src/models/report-type-variant-jxnhoq.ts)[]</code> | Filter by report type. Values are Walmart Partner Reporting Platform enum names. Runtime availability is CCM-controlled; consult PRP docs for current PROD-enabled types. |
| <code>processingStatuses?</code> | <code>[ProcessingStatus](src/models/processing-status.ts)[]</code> | - |
| <code>createdSince?</code> | <code>Date</code> (date-time) | - |
| <code>createdUntil?</code> | <code>Date</code> (date-time) | - |
| <code>pageSize?</code> | <code>number</code> | -<br>**Default**: 10 |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getReports(request)`

- **OnSuccess**: <code>[GetReportsResponse](src/models/get-reports-response.ts)</code>
- **OnError**: throws <code>[Reports.GetReportsError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReportsResponse, Reports.GetReportsError&gt;</code>, with `result.value` of type <code>[GetReportsResponse](src/models/get-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Payouts

> Source: [Payouts](src/resources/payouts.ts)

<details>
<summary><code>configureAutoPayout(request: Payouts.ConfigureAutoPayoutRequestParams, options?: RequestOptions): ApiPromise&lt;PayoutStatusResponse, Payouts.ConfigureAutoPayoutError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.configureAutoPayout({ body: { enabled: true } });
  // TODO: Handle 'response' of type PayoutStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.ConfigureAutoPayoutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.configureAutoPayout({ body: { enabled: true } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ConfigureAutoPayoutRequest](src/models/configure-auto-payout-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.configureAutoPayout(request)`

- **OnSuccess**: <code>[PayoutStatusResponse](src/models/payout-status-response.ts)</code>
- **OnError**: throws <code>[Payouts.ConfigureAutoPayoutError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.configureAutoPayout(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutStatusResponse, Payouts.ConfigureAutoPayoutError&gt;</code>, with `result.value` of type <code>[PayoutStatusResponse](src/models/payout-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnnualStatementOpts(options?: RequestOptions): ApiPromise&lt;AnnualStatementOptsResponse, Payouts.GetAnnualStatementOptsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.getAnnualStatementOpts();
  // TODO: Handle 'response' of type AnnualStatementOptsResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.GetAnnualStatementOptsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.getAnnualStatementOpts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AnnualStatementOptsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.getAnnualStatementOpts()`

- **OnSuccess**: <code>[AnnualStatementOptsResponse](src/models/annual-statement-opts-response.ts)</code>
- **OnError**: throws <code>[Payouts.GetAnnualStatementOptsError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.getAnnualStatementOpts().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AnnualStatementOptsResponse, Payouts.GetAnnualStatementOptsError&gt;</code>, with `result.value` of type <code>[AnnualStatementOptsResponse](src/models/annual-statement-opts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFasterPayoutEligibility(options?: RequestOptions): ApiPromise&lt;FasterPayoutEligibilityResponse, Payouts.GetFasterPayoutEligibilityError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.getFasterPayoutEligibility();
  // TODO: Handle 'response' of type FasterPayoutEligibilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.GetFasterPayoutEligibilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.getFasterPayoutEligibility().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FasterPayoutEligibilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.getFasterPayoutEligibility()`

- **OnSuccess**: <code>[FasterPayoutEligibilityResponse](src/models/faster-payout-eligibility-response.ts)</code>
- **OnError**: throws <code>[Payouts.GetFasterPayoutEligibilityError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.getFasterPayoutEligibility().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FasterPayoutEligibilityResponse, Payouts.GetFasterPayoutEligibilityError&gt;</code>, with `result.value` of type <code>[FasterPayoutEligibilityResponse](src/models/faster-payout-eligibility-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPaymentStatus(options?: RequestOptions): ApiPromise&lt;PayoutStatusResponse, Payouts.GetPaymentStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.getPaymentStatus();
  // TODO: Handle 'response' of type PayoutStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.GetPaymentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.getPaymentStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.getPaymentStatus()`

- **OnSuccess**: <code>[PayoutStatusResponse](src/models/payout-status-response.ts)</code>
- **OnError**: throws <code>[Payouts.GetPaymentStatusError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.getPaymentStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutStatusResponse, Payouts.GetPaymentStatusError&gt;</code>, with `result.value` of type <code>[PayoutStatusResponse](src/models/payout-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initiateFasterPayout(options?: RequestOptions): ApiPromise&lt;InitiatePayoutResponse, Payouts.InitiateFasterPayoutError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.initiateFasterPayout();
  // TODO: Handle 'response' of type InitiatePayoutResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.InitiateFasterPayoutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts.initiateFasterPayout().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InitiatePayoutResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.initiateFasterPayout()`

- **OnSuccess**: <code>[InitiatePayoutResponse](src/models/initiate-payout-response.ts)</code>
- **OnError**: throws <code>[Payouts.InitiateFasterPayoutError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.initiateFasterPayout().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InitiatePayoutResponse, Payouts.InitiateFasterPayoutError&gt;</code>, with `result.value` of type <code>[InitiatePayoutResponse](src/models/initiate-payout-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Disputes

> Source: [Disputes](src/resources/disputes.ts)

<details>
<summary><code>checkDisputeEligibility(options?: RequestOptions): ApiPromise&lt;DisputeEligibilityResponse, Disputes.CheckDisputeEligibilityError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.disputes.checkDisputeEligibility();
  // TODO: Handle 'response' of type DisputeEligibilityResponse
} catch (err) {
  // TODO: Handle 'err' of type Disputes.CheckDisputeEligibilityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.disputes.checkDisputeEligibility().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisputeEligibilityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.disputes.checkDisputeEligibility()`

- **OnSuccess**: <code>[DisputeEligibilityResponse](src/models/dispute-eligibility-response.ts)</code>
- **OnError**: throws <code>[Disputes.CheckDisputeEligibilityError](src/resources/disputes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.disputes.checkDisputeEligibility().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisputeEligibilityResponse, Disputes.CheckDisputeEligibilityError&gt;</code>, with `result.value` of type <code>[DisputeEligibilityResponse](src/models/dispute-eligibility-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FinalPayout

> Source: [FinalPayout](src/resources/final-payout.ts)

<details>
<summary><code>getFinalPayoutCaseStatus(options?: RequestOptions): ApiPromise&lt;FinalPayoutCaseStatusResponse, FinalPayout.GetFinalPayoutCaseStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finalPayout.getFinalPayoutCaseStatus();
  // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type FinalPayout.GetFinalPayoutCaseStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finalPayout.getFinalPayoutCaseStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinalPayoutCaseStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finalPayout.getFinalPayoutCaseStatus()`

- **OnSuccess**: <code>[FinalPayoutCaseStatusResponse](src/models/final-payout-case-status-response.ts)</code>
- **OnError**: throws <code>[FinalPayout.GetFinalPayoutCaseStatusError](src/resources/final-payout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finalPayout.getFinalPayoutCaseStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinalPayoutCaseStatusResponse, FinalPayout.GetFinalPayoutCaseStatusError&gt;</code>, with `result.value` of type <code>[FinalPayoutCaseStatusResponse](src/models/final-payout-case-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFinalPayoutCaseStatus(request: FinalPayout.UpdateFinalPayoutCaseStatusRequestParams, options?: RequestOptions): ApiPromise&lt;FinalPayoutCaseStatusResponse, FinalPayout.UpdateFinalPayoutCaseStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finalPayout.updateFinalPayoutCaseStatus({
    body: { status: StatusUpdateFinalPayoutCaseStatusRequest.Resolved },
  });
  // TODO: Handle 'response' of type FinalPayoutCaseStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type FinalPayout.UpdateFinalPayoutCaseStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finalPayout
  .updateFinalPayoutCaseStatus({ body: { status: StatusUpdateFinalPayoutCaseStatusRequest.Resolved } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FinalPayoutCaseStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[UpdateFinalPayoutCaseStatusRequest](src/models/update-final-payout-case-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finalPayout.updateFinalPayoutCaseStatus(request)`

- **OnSuccess**: <code>[FinalPayoutCaseStatusResponse](src/models/final-payout-case-status-response.ts)</code>
- **OnError**: throws <code>[FinalPayout.UpdateFinalPayoutCaseStatusError](src/resources/final-payout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finalPayout.updateFinalPayoutCaseStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FinalPayoutCaseStatusResponse, FinalPayout.UpdateFinalPayoutCaseStatusError&gt;</code>, with `result.value` of type <code>[FinalPayoutCaseStatusResponse](src/models/final-payout-case-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Finances

> Source: [Finances](src/resources/finances.ts)

<details>
<summary><code>listFinancialEventGroups(request?: Finances.ListFinancialEventGroupsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventGroupsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finances.listFinancialEventGroups();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Finances.ListFinancialEventGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finances.listFinancialEventGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResultsPerPage?</code> | <code>number</code> | The maximum number of results per page. |
| <code>financialEventGroupStartedBefore?</code> | <code>Date</code> (date-time) | Financial event groups that opened before this date/time (ISO 8601). |
| <code>financialEventGroupStartedAfter?</code> | <code>Date</code> (date-time) | Financial event groups that opened after this date/time (ISO 8601). |
| <code>nextToken?</code> | <code>string</code> | Cursor token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finances.listFinancialEventGroups(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Finances.ListFinancialEventGroupsError](src/resources/finances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finances.listFinancialEventGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventGroupsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFinancialEvents(request?: Finances.ListFinancialEventsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finances.listFinancialEvents();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Finances.ListFinancialEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finances.listFinancialEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResultsPerPage?</code> | <code>number</code> | Ignored — GMP returns all results in a single page. |
| <code>postedAfter?</code> | <code>Date</code> (date-time) | Not supported — returns 400 Bad Request if supplied. |
| <code>postedBefore?</code> | <code>Date</code> (date-time) | Not supported — returns 400 Bad Request if supplied. |
| <code>nextToken?</code> | <code>string</code> | Not supported — returns 400 Bad Request if supplied. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finances.listFinancialEvents(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Finances.ListFinancialEventsError](src/resources/finances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finances.listFinancialEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFinancialEventsByGroupId(request: Finances.ListFinancialEventsByGroupIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsByGroupIdError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finances.listFinancialEventsByGroupId({
    eventGroupId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Finances.ListFinancialEventsByGroupIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finances
  .listFinancialEventsByGroupId({ eventGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventGroupId</code> | <code>string</code> | The identifier of the financial event group. |
| <code>maxResultsPerPage?</code> | <code>number</code> | The maximum number of results to return per page. |
| <code>postedAfter?</code> | <code>Date</code> (date-time) | Financial events posted after (or on) this date (ISO 8601). |
| <code>postedBefore?</code> | <code>Date</code> (date-time) | Financial events posted before (but not on) this date (ISO 8601). |
| <code>nextToken?</code> | <code>string</code> | Cursor token for the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finances.listFinancialEventsByGroupId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Finances.ListFinancialEventsByGroupIdError](src/resources/finances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finances.listFinancialEventsByGroupId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsByGroupIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFinancialEventsByOrderId(request: Finances.ListFinancialEventsByOrderIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsByOrderIdError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.finances.listFinancialEventsByOrderId({ orderId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Finances.ListFinancialEventsByOrderIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.finances
  .listFinancialEventsByOrderId({ orderId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>orderId</code> | <code>string</code> | Walmart order number — must be numeric (1–50 digits). |
| <code>maxResultsPerPage?</code> | <code>number</code> | Ignored — GMP returns all commission entries in one page. |
| <code>nextToken?</code> | <code>string</code> | Not supported — returns 400 Bad Request if supplied. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.finances.listFinancialEventsByOrderId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Finances.ListFinancialEventsByOrderIdError](src/resources/finances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.finances.listFinancialEventsByOrderId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Finances.ListFinancialEventsByOrderIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProductPricing

> Source: [ProductPricing](src/resources/product-pricing.ts)

<details>
<summary><code>getBuyboxOfferExpectedPriceBatch(request: ProductPricing.GetBuyboxOfferExpectedPriceBatchRequestParams, options?: RequestOptions): ApiPromise&lt;GetBuyboxOfferExpectedPriceBatchResponse, ProductPricing.GetBuyboxOfferExpectedPriceBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Planned — not yet available in production.** Returns the Buybox Offer Expected Price (BOEP) for a batch of seller SKUs.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getBuyboxOfferExpectedPriceBatch({ body: {} });
  // TODO: Handle 'response' of type GetBuyboxOfferExpectedPriceBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetBuyboxOfferExpectedPriceBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getBuyboxOfferExpectedPriceBatch({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBuyboxOfferExpectedPriceBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetBuyboxOfferExpectedPriceBatchRequest](src/models/get-buybox-offer-expected-price-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getBuyboxOfferExpectedPriceBatch(request)`

- **OnSuccess**: <code>[GetBuyboxOfferExpectedPriceBatchResponse](src/models/get-buybox-offer-expected-price-batch-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetBuyboxOfferExpectedPriceBatchError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getBuyboxOfferExpectedPriceBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBuyboxOfferExpectedPriceBatchResponse, ProductPricing.GetBuyboxOfferExpectedPriceBatchError&gt;</code>, with `result.value` of type <code>[GetBuyboxOfferExpectedPriceBatchResponse](src/models/get-buybox-offer-expected-price-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCompetitivePricing(request?: ProductPricing.GetCompetitivePricingRequest, options?: RequestOptions): ApiPromise&lt;GetPricingResponse, ProductPricing.GetCompetitivePricingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns competitive pricing information for seller offer listings identified by seller SKU or Walmart Item ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getCompetitivePricing();
  // TODO: Handle 'response' of type GetPricingResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetCompetitivePricingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getCompetitivePricing().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPricingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>itemType?</code> | <code>[ItemType](src/models/item-type.ts)</code> | Indicates whether Walmart Item ID values or seller SKU values are used to identify the requested items. Defaults to `Sku` when omitted.<br>**Default**: "Sku" |
| <code>skus?</code> | <code>string[]</code> | Seller SKUs that identify the items to return. Supports up to 20 values. |
| <code>walmartItemIds?</code> | <code>string[]</code> | Walmart Item IDs that identify the items to return. Supports up to 20 values. |
| <code>customerType?</code> | <code>[CustomerType](src/models/customer-type.ts)</code> | Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getCompetitivePricing(request)`

- **OnSuccess**: <code>[GetPricingResponse](src/models/get-pricing-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetCompetitivePricingError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getCompetitivePricing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPricingResponse, ProductPricing.GetCompetitivePricingError&gt;</code>, with `result.value` of type <code>[GetPricingResponse](src/models/get-pricing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCompetitiveSummary(request: ProductPricing.GetCompetitiveSummaryRequest, options?: RequestOptions): ApiPromise&lt;CompetitiveSummaryBatchResponse, ProductPricing.GetCompetitiveSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Planned — not yet available in production.** Returns competitive summary information, including featured buying options and lowest-priced offers, for a batch of Walmart Item IDs.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getCompetitiveSummary({ body: {} });
  // TODO: Handle 'response' of type CompetitiveSummaryBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetCompetitiveSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getCompetitiveSummary({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CompetitiveSummaryBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CompetitiveSummaryBatchRequest](src/models/competitive-summary-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getCompetitiveSummary(request)`

- **OnSuccess**: <code>[CompetitiveSummaryBatchResponse](src/models/competitive-summary-batch-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetCompetitiveSummaryError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getCompetitiveSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CompetitiveSummaryBatchResponse, ProductPricing.GetCompetitiveSummaryError&gt;</code>, with `result.value` of type <code>[CompetitiveSummaryBatchResponse](src/models/competitive-summary-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getItemOffers(request: ProductPricing.GetItemOffersRequest, options?: RequestOptions): ApiPromise&lt;GetOffersResponse, ProductPricing.GetItemOffersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the lowest-priced offers for a Walmart item with the specified item condition.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getItemOffers({
    itemId: "some example string",
    itemCondition: ConditionTypeProductPricing.New,
  });
  // TODO: Handle 'response' of type GetOffersResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetItemOffersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing
  .getItemOffers({ itemId: "some example string", itemCondition: ConditionTypeProductPricing.New })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOffersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>itemId</code> | <code>string</code> | Walmart Item ID that identifies the item. |
| <code>itemCondition</code> | <code>[ConditionTypeProductPricing](src/models/condition-type-product-pricing.ts)</code> | Filters the offer listings based on item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. |
| <code>customerType?</code> | <code>[CustomerType](src/models/customer-type.ts)</code> | Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getItemOffers(request)`

- **OnSuccess**: <code>[GetOffersResponse](src/models/get-offers-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetItemOffersError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getItemOffers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOffersResponse, ProductPricing.GetItemOffersError&gt;</code>, with `result.value` of type <code>[GetOffersResponse](src/models/get-offers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getItemOffersBatch(request: ProductPricing.GetItemOffersBatchRequestParams, options?: RequestOptions): ApiPromise&lt;GetItemOffersBatchResponse, ProductPricing.GetItemOffersBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns offer information for up to 20 Walmart Item ID requests. Each response entry contains an HTTP status for its corresponding item request.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getItemOffersBatch({ body: {} });
  // TODO: Handle 'response' of type GetItemOffersBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetItemOffersBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getItemOffersBatch({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetItemOffersBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetItemOffersBatchRequest](src/models/get-item-offers-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getItemOffersBatch(request)`

- **OnSuccess**: <code>[GetItemOffersBatchResponse](src/models/get-item-offers-batch-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetItemOffersBatchError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getItemOffersBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetItemOffersBatchResponse, ProductPricing.GetItemOffersBatchError&gt;</code>, with `result.value` of type <code>[GetItemOffersBatchResponse](src/models/get-item-offers-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListingOffers(request: ProductPricing.GetListingOffersRequest, options?: RequestOptions): ApiPromise&lt;GetOffersResponse, ProductPricing.GetListingOffersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the lowest-priced offers for a single SKU listing, based on SKU and item condition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getListingOffers({
    sellerSku: "some example string",
    itemCondition: ConditionTypeProductPricing.New,
  });
  // TODO: Handle 'response' of type GetOffersResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetListingOffersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing
  .getListingOffers({ sellerSku: "some example string", itemCondition: ConditionTypeProductPricing.New })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOffersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerSku</code> | <code>string</code> | Seller SKU that identifies the item in the specified marketplace. The `SellerSKU` value is qualified by the seller's `SellerId`. |
| <code>itemCondition</code> | <code>[ConditionTypeProductPricing](src/models/condition-type-product-pricing.ts)</code> | Filters the offer listings based on item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. |
| <code>customerType?</code> | <code>[CustomerType](src/models/customer-type.ts)</code> | Indicates whether to request `Consumer` or `Business` offers. The default is `Consumer`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getListingOffers(request)`

- **OnSuccess**: <code>[GetOffersResponse](src/models/get-offers-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetListingOffersError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getListingOffers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOffersResponse, ProductPricing.GetListingOffersError&gt;</code>, with `result.value` of type <code>[GetOffersResponse](src/models/get-offers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListingOffersBatch(request: ProductPricing.GetListingOffersBatchRequestParams, options?: RequestOptions): ApiPromise&lt;GetListingOffersBatchResponse, ProductPricing.GetListingOffersBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns offer information for up to 20 seller SKU requests. Each response entry contains an HTTP status for its corresponding seller SKU request.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getListingOffersBatch({ body: {} });
  // TODO: Handle 'response' of type GetListingOffersBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetListingOffersBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getListingOffersBatch({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetListingOffersBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetListingOffersBatchRequest](src/models/get-listing-offers-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getListingOffersBatch(request)`

- **OnSuccess**: <code>[GetListingOffersBatchResponse](src/models/get-listing-offers-batch-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetListingOffersBatchError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getListingOffersBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetListingOffersBatchResponse, ProductPricing.GetListingOffersBatchError&gt;</code>, with `result.value` of type <code>[GetListingOffersBatchResponse](src/models/get-listing-offers-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPricing(request?: ProductPricing.GetPricingRequest, options?: RequestOptions): ApiPromise&lt;GetPricingResponse, ProductPricing.GetPricingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns pricing information for the seller's listings, identified by seller SKU or Walmart Item ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productPricing.getPricing();
  // TODO: Handle 'response' of type GetPricingResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductPricing.GetPricingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productPricing.getPricing().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPricingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>itemType?</code> | <code>[ItemType](src/models/item-type.ts)</code> | Indicates whether Walmart Item ID values or seller SKU values are used to identify the requested items. Defaults to `Sku` when omitted.<br>**Default**: "Sku" |
| <code>skus?</code> | <code>string[]</code> | Seller SKUs that identify the items to return. Supports up to 20 values. |
| <code>walmartItemIds?</code> | <code>string[]</code> | Walmart Item IDs that identify the items to return. Supports up to 20 values. |
| <code>itemCondition?</code> | <code>[ConditionTypeProductPricing](src/models/condition-type-product-pricing.ts)</code> | Filters the offer listings based on item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. |
| <code>offerType?</code> | <code>[OfferCustomerType](src/models/offer-customer-type.ts)</code> | Filters pricing information by business-to-consumer (`B2C`) or business-to-business (`B2B`) offer type. Default is `B2C`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productPricing.getPricing(request)`

- **OnSuccess**: <code>[GetPricingResponse](src/models/get-pricing-response.ts)</code>
- **OnError**: throws <code>[ProductPricing.GetPricingError](src/resources/product-pricing.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productPricing.getPricing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPricingResponse, ProductPricing.GetPricingError&gt;</code>, with `result.value` of type <code>[GetPricingResponse](src/models/get-pricing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProductFees

> Source: [ProductFees](src/resources/product-fees.ts)

<details>
<summary><code>getMyFeesEstimateForItem(request: ProductFees.GetMyFeesEstimateForItemRequest, options?: RequestOptions): ApiPromise&lt;GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the estimated fees for an item identified by Walmart Item ID, based on the pricing and fulfillment information provided in the request.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productFees.getMyFeesEstimateForItem({
    walmartItemId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type GetMyFeesEstimateResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductFees.GetMyFeesEstimateForItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productFees
  .getMyFeesEstimateForItem({ walmartItemId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMyFeesEstimateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>walmartItemId</code> | <code>string</code> | Walmart Item ID of the item. |
| <code>body</code> | <code>[GetMyFeesEstimateRequest](src/models/get-my-fees-estimate-request.ts)</code> | Pricing and fulfillment information used to estimate fees for the item. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productFees.getMyFeesEstimateForItem(request)`

- **OnSuccess**: <code>[GetMyFeesEstimateResponse](src/models/get-my-fees-estimate-response.ts)</code>
- **OnError**: throws <code>[ProductFees.GetMyFeesEstimateForItemError](src/resources/product-fees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productFees.getMyFeesEstimateForItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForItemError&gt;</code>, with `result.value` of type <code>[GetMyFeesEstimateResponse](src/models/get-my-fees-estimate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMyFeesEstimateForSku(request: ProductFees.GetMyFeesEstimateForSkuRequest, options?: RequestOptions): ApiPromise&lt;GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForSkuError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the estimated fees for a seller listing identified by seller SKU using the pricing and fulfillment information provided in the request.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productFees.getMyFeesEstimateForSku({
    sellerSku: "some example string",
    marketplaceId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type GetMyFeesEstimateResponse
} catch (err) {
  // TODO: Handle 'err' of type ProductFees.GetMyFeesEstimateForSkuError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productFees
  .getMyFeesEstimateForSku({
    sellerSku: "some example string",
    marketplaceId: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMyFeesEstimateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sellerSku</code> | <code>string</code> | Seller SKU for the listing. Scoped to the authenticated seller. |
| <code>marketplaceId</code> | <code>string</code> | Marketplace identifier. |
| <code>body</code> | <code>[GetMyFeesEstimateRequest](src/models/get-my-fees-estimate-request.ts)</code> | Pricing and fulfillment information used to estimate fees for the listing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productFees.getMyFeesEstimateForSku(request)`

- **OnSuccess**: <code>[GetMyFeesEstimateResponse](src/models/get-my-fees-estimate-response.ts)</code>
- **OnError**: throws <code>[ProductFees.GetMyFeesEstimateForSkuError](src/resources/product-fees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productFees.getMyFeesEstimateForSku(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMyFeesEstimateResponse, ProductFees.GetMyFeesEstimateForSkuError&gt;</code>, with `result.value` of type <code>[GetMyFeesEstimateResponse](src/models/get-my-fees-estimate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMyFeesEstimates(request: ProductFees.GetMyFeesEstimatesRequest, options?: RequestOptions): ApiPromise&lt;FeesEstimateResult[], ProductFees.GetMyFeesEstimatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns estimated Walmart fees for multiple items identified by Walmart Item ID or seller SKU.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productFees.getMyFeesEstimates({
    body: [
      {
        idType: IdType.WalmartItemId,
        idValue: "some example string",
        feesEstimateRequest: {
          marketplaceId: "some example string",
          isWalmartFulfilled: true,
          priceToEstimateFees: { listingPrice: { currencyCode: "some example string", amount: 1.5 } },
        },
      },
    ],
  });
  // TODO: Handle 'response' of type FeesEstimateResult[]
} catch (err) {
  // TODO: Handle 'err' of type ProductFees.GetMyFeesEstimatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productFees
  .getMyFeesEstimates({
    body: [
      {
        idType: IdType.WalmartItemId,
        idValue: "some example string",
        feesEstimateRequest: {
          marketplaceId: "some example string",
          isWalmartFulfilled: true,
          priceToEstimateFees: { listingPrice: { currencyCode: "some example string", amount: 1.5 } },
        },
      },
    ],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FeesEstimateResult[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[FeesEstimateByIdRequest](src/models/fees-estimate-by-id-request.ts)[]</code> | Fee estimate requests for items identified by Walmart Item ID or seller SKU, including pricing and fulfillment information. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productFees.getMyFeesEstimates(request)`

- **OnSuccess**: <code>[FeesEstimateResult](src/models/fees-estimate-result.ts)[]</code>
- **OnError**: throws <code>[ProductFees.GetMyFeesEstimatesError](src/resources/product-fees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productFees.getMyFeesEstimates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FeesEstimateResult[], ProductFees.GetMyFeesEstimatesError&gt;</code>, with `result.value` of type <code>[FeesEstimateResult](src/models/fees-estimate-result.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProductTypeDefinitions

> Source: [ProductTypeDefinitions](src/resources/product-type-definitions.ts)

<details>
<summary><code>getDefinitionsProductType(request: ProductTypeDefinitions.GetDefinitionsProductTypeRequest, options?: RequestOptions): ApiPromise&lt;ProductTypeDefinition, ProductTypeDefinitions.GetDefinitionsProductTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the attribute JSON Schema for one product type. Validates the product type exists against the live taxonomy (404 otherwise).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productTypeDefinitions.getDefinitionsProductType({
    productType: "some example string",
  });
  // TODO: Handle 'response' of type ProductTypeDefinition
} catch (err) {
  // TODO: Handle 'err' of type ProductTypeDefinitions.GetDefinitionsProductTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productTypeDefinitions
  .getDefinitionsProductType({ productType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProductTypeDefinition
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>productType</code> | <code>string</code> | - |
| <code>sellerId?</code> | <code>string</code> | - |
| <code>locale?</code> | <code>string</code> | -<br>**Default**: "en_US" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productTypeDefinitions.getDefinitionsProductType(request)`

- **OnSuccess**: <code>[ProductTypeDefinition](src/models/product-type-definition.ts)</code>
- **OnError**: throws <code>[ProductTypeDefinitions.GetDefinitionsProductTypeError](src/resources/product-type-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productTypeDefinitions.getDefinitionsProductType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProductTypeDefinition, ProductTypeDefinitions.GetDefinitionsProductTypeError&gt;</code>, with `result.value` of type <code>[ProductTypeDefinition](src/models/product-type-definition.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaxonomy(request?: ProductTypeDefinitions.GetTaxonomyRequest, options?: RequestOptions): ApiPromise&lt;Taxonomy, ProductTypeDefinitions.GetTaxonomyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the category -> product-type-group -> product-type hierarchy, or the subset under one category when `category` is supplied.

**Consolidation.** Replaces four V3 operations with one V4 endpoint: `items.getTaxonomyResponse`, `utilities.getTaxonomyResponse` (duplicate full-tree reads), `utilities.getDepartmentList` (call this with no `category`), and `utilities.getCategories` (call this with `category` set to the department/category name — the taxonomy has no separate numeric department id, so the name is the identifier).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productTypeDefinitions.getTaxonomy();
  // TODO: Handle 'response' of type Taxonomy
} catch (err) {
  // TODO: Handle 'err' of type ProductTypeDefinitions.GetTaxonomyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productTypeDefinitions.getTaxonomy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Taxonomy
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>string</code> | Scope the response to one category (matches `TaxonomyCategory.category`). |
| <code>locale?</code> | <code>string</code> | -<br>**Default**: "en_US" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productTypeDefinitions.getTaxonomy(request)`

- **OnSuccess**: <code>[Taxonomy](src/models/taxonomy.ts)</code>
- **OnError**: throws <code>[ProductTypeDefinitions.GetTaxonomyError](src/resources/product-type-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productTypeDefinitions.getTaxonomy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Taxonomy, ProductTypeDefinitions.GetTaxonomyError&gt;</code>, with `result.value` of type <code>[Taxonomy](src/models/taxonomy.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchDefinitionsProductTypes(request?: ProductTypeDefinitions.SearchDefinitionsProductTypesRequest, options?: RequestOptions): ApiPromise&lt;ProductTypeList, ProductTypeDefinitions.SearchDefinitionsProductTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists product types from the Walmart Item Classification taxonomy, optionally narrowed by `keywords` (substring search) or `itemName` (model-backed product-type recommendation for a free-text title).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.productTypeDefinitions.searchDefinitionsProductTypes();
  // TODO: Handle 'response' of type ProductTypeList
} catch (err) {
  // TODO: Handle 'err' of type ProductTypeDefinitions.SearchDefinitionsProductTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.productTypeDefinitions.searchDefinitionsProductTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ProductTypeList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>keywords?</code> | <code>string</code> | - |
| <code>itemName?</code> | <code>string</code> | - |
| <code>locale?</code> | <code>string</code> | -<br>**Default**: "en_US" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.productTypeDefinitions.searchDefinitionsProductTypes(request)`

- **OnSuccess**: <code>[ProductTypeList](src/models/product-type-list.ts)</code>
- **OnError**: throws <code>[ProductTypeDefinitions.SearchDefinitionsProductTypesError](src/resources/product-type-definitions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.productTypeDefinitions.searchDefinitionsProductTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ProductTypeList, ProductTypeDefinitions.SearchDefinitionsProductTypesError&gt;</code>, with `result.value` of type <code>[ProductTypeList](src/models/product-type-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReportSchedules

> Source: [ReportSchedules](src/resources/report-schedules.ts)

<details>
<summary><code>cancelReportSchedule(request: ReportSchedules.CancelReportScheduleRequest, options?: RequestOptions): ApiPromise&lt;CancelReportScheduleResponse, ReportSchedules.CancelReportScheduleError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reportSchedules.cancelReportSchedule({ scheduleId: "some example string" });
  // TODO: Handle 'response' of type CancelReportScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type ReportSchedules.CancelReportScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportSchedules
  .cancelReportSchedule({ scheduleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelReportScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduleId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportSchedules.cancelReportSchedule(request)`

- **OnSuccess**: <code>[CancelReportScheduleResponse](src/models/cancel-report-schedule-response.ts)</code>
- **OnError**: throws <code>[ReportSchedules.CancelReportScheduleError](src/resources/report-schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportSchedules.cancelReportSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelReportScheduleResponse, ReportSchedules.CancelReportScheduleError&gt;</code>, with `result.value` of type <code>[CancelReportScheduleResponse](src/models/cancel-report-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReportSchedule(request: ReportSchedules.CreateReportScheduleRequest, options?: RequestOptions): ApiPromise&lt;CreateReportScheduleResponse, ReportSchedules.CreateReportScheduleError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reportSchedules.createReportSchedule({
    body: { reportType: "some example string", period: PeriodCreateReportScheduleSpecification.Pt5M },
  });
  // TODO: Handle 'response' of type CreateReportScheduleResponse
} catch (err) {
  // TODO: Handle 'err' of type ReportSchedules.CreateReportScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportSchedules
  .createReportSchedule({
    body: { reportType: "some example string", period: PeriodCreateReportScheduleSpecification.Pt5M },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateReportScheduleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateReportScheduleSpecification](src/models/create-report-schedule-specification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportSchedules.createReportSchedule(request)`

- **OnSuccess**: <code>[CreateReportScheduleResponse](src/models/create-report-schedule-response.ts)</code>
- **OnError**: throws <code>[ReportSchedules.CreateReportScheduleError](src/resources/report-schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportSchedules.createReportSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateReportScheduleResponse, ReportSchedules.CreateReportScheduleError&gt;</code>, with `result.value` of type <code>[CreateReportScheduleResponse](src/models/create-report-schedule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReportSchedule(request: ReportSchedules.GetReportScheduleRequest, options?: RequestOptions): ApiPromise&lt;ReportSchedule, ReportSchedules.GetReportScheduleError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reportSchedules.getReportSchedule({ scheduleId: "some example string" });
  // TODO: Handle 'response' of type ReportSchedule
} catch (err) {
  // TODO: Handle 'err' of type ReportSchedules.GetReportScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportSchedules
  .getReportSchedule({ scheduleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReportSchedule
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduleId</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportSchedules.getReportSchedule(request)`

- **OnSuccess**: <code>[ReportSchedule](src/models/report-schedule.ts)</code>
- **OnError**: throws <code>[ReportSchedules.GetReportScheduleError](src/resources/report-schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportSchedules.getReportSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReportSchedule, ReportSchedules.GetReportScheduleError&gt;</code>, with `result.value` of type <code>[ReportSchedule](src/models/report-schedule.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReportSchedules(request?: ReportSchedules.GetReportSchedulesRequest, options?: RequestOptions): ApiPromise&lt;GetReportSchedulesResponse, ReportSchedules.GetReportSchedulesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reportSchedules.getReportSchedules();
  // TODO: Handle 'response' of type GetReportSchedulesResponse
} catch (err) {
  // TODO: Handle 'err' of type ReportSchedules.GetReportSchedulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportSchedules.getReportSchedules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReportSchedulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>reportTypes?</code> | <code>[ReportTypeVariantJxnhoq](src/models/report-type-variant-jxnhoq.ts)[]</code> | Filter by report type. Values are Walmart Partner Reporting Platform enum names. Runtime availability is CCM-controlled; consult PRP docs for current PROD-enabled types. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportSchedules.getReportSchedules(request)`

- **OnSuccess**: <code>[GetReportSchedulesResponse](src/models/get-report-schedules-response.ts)</code>
- **OnError**: throws <code>[ReportSchedules.GetReportSchedulesError](src/resources/report-schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportSchedules.getReportSchedules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReportSchedulesResponse, ReportSchedules.GetReportSchedulesError&gt;</code>, with `result.value` of type <code>[GetReportSchedulesResponse](src/models/get-report-schedules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sales

> Source: [Sales](src/resources/sales.ts)

<details>
<summary><code>getOrderMetrics(request: Sales.GetOrderMetricsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sales.GetOrderMetricsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sales.getOrderMetrics({
    marketplaceIds: ["some example string"],
    interval: "some example string",
    granularity: Granularity.Hour,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sales.GetOrderMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sales
  .getOrderMetrics({
    marketplaceIds: ["some example string"],
    interval: "some example string",
    granularity: Granularity.Hour,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This specifies the marketplace in which the order was placed. Only one marketplace can be specified |
| <code>interval</code> | <code>string</code> | A time interval used for selecting order metrics. This takes the form of two dates separated by two hyphens (first date is inclusive; second date is exclusive). Dates are in ISO8601 format and must represent absolute time (either Z notation or offset notation). Example: 2018-09-01T00:00:00-07:00--2018-09-04T00:00:00-07:00 requests order metrics for Sept 1st, 2nd and 3rd in the -07:00 zone. |
| <code>granularity</code> | <code>[Granularity](src/models/granularity.ts)</code> | The granularity of the grouping of order metrics, based on a unit of time. Specifying granularity=Hour results in a successful request only if the interval specified is less than or equal to 30 days from now. For all other granularities, the interval specified must be less or equal to 2 years from now. Specifying granularity=Total results in order metrics that are aggregated over the entire interval that you specify. If the interval start and end date don’t align with the specified granularity, the head and tail end of the response interval will contain partial data. Example: Day to get a daily breakdown of the request interval, where the day boundary is defined by the granularityTimeZone. |
| <code>granularityTimeZone?</code> | <code>string</code> | An IANA-compatible time zone for determining the day boundary. Required when specifying a granularity value greater than Hour. The granularityTimeZone value must align with the offset of the specified interval value. For example, if the interval value uses Z notation, then granularityTimeZone must be UTC. If the interval value uses an offset, then granularityTimeZone must be an IANA-compatible time zone that matches the offset. Example: US/Pacific to compute day boundaries, accounting for daylight time savings, for US/Pacific zone. |
| <code>buyerType?</code> | <code>[BuyerType](src/models/buyer-type.ts)</code> | Filters the results by the buyer type that you specify, B2B (business to business) or B2C (business to customer). Example: B2B, if you want the response to include order metrics for only B2B buyers. |
| <code>fulfillmentNetwork?</code> | <code>string</code> | Filters the results by the fulfillment network that you specify, MFN (merchant fulfillment network) or AFN (marketplace fulfillment network). Do not include this filter if you want the response to include order metrics for all fulfillment networks. Example: AFN, if you want the response to include order metrics for only the marketplace fulfillment network. |
| <code>firstDayOfWeek?</code> | <code>[FirstDayOfWeek](src/models/first-day-of-week.ts)</code> | Specifies the day that the week starts on when granularity=Week, either Monday or Sunday. Default: Monday. Example: Sund |
| <code>asin?</code> | <code>string</code> | Filters the results by the ASIN that you specify. Specifying both ASIN and SKU returns an error. Do not include this filter if you want the response to include order metrics for all ASINs. Example: B0792R1RSN, if you want the response to include order metrics for only ASIN B0792R1RSN. |
| <code>sku?</code> | <code>string</code> | Filters the results by the SKU that you specify. Specifying both ASIN and SKU returns an error. Do not include this filter if you want the response to include order metrics for all SKUs. Example: TestSKU, if you want the response to include order metrics for only SKU TestSKU. |
| <code>spApiProgram?</code> | <code>string</code> | Filters the results by the program that you specify. Do not include this filter if you want the response to inclu |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sales.getOrderMetrics(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sales.GetOrderMetricsError](src/resources/sales.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sales.getOrderMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sales.GetOrderMetricsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Messaging

> Source: [Messaging](src/resources/messaging.ts)

<details>
<summary><code>createWarranty(request: Messaging.CreateWarrantyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateWarrantyError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createWarranty({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateWarrantyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createWarranty({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createWarranty(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateWarrantyError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createWarranty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateWarrantyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAttributes(request: Messaging.GetAttributesRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.GetAttributesError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.getAttributes({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.GetAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .getAttributes({ spApiOrderId: "some example string", marketplaceIds: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.getAttributes(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.GetAttributesError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.getAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.GetAttributesError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmCustomizationDetails(request: Messaging.ConfirmCustomizationDetailsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.ConfirmCustomizationDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.confirmCustomizationDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.ConfirmCustomizationDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .confirmCustomizationDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.confirmCustomizationDetails(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.ConfirmCustomizationDetailsError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.confirmCustomizationDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.ConfirmCustomizationDetailsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConfirmDeliveryDetails(request: Messaging.CreateConfirmDeliveryDetailsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmDeliveryDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createConfirmDeliveryDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateConfirmDeliveryDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createConfirmDeliveryDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createConfirmDeliveryDetails(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateConfirmDeliveryDetailsError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createConfirmDeliveryDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmDeliveryDetailsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConfirmOrderDetails(request: Messaging.CreateConfirmOrderDetailsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmOrderDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createConfirmOrderDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateConfirmOrderDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createConfirmOrderDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createConfirmOrderDetails(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateConfirmOrderDetailsError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createConfirmOrderDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmOrderDetailsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConfirmServiceDetails(request: Messaging.CreateConfirmServiceDetailsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmServiceDetailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createConfirmServiceDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateConfirmServiceDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createConfirmServiceDetails({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createConfirmServiceDetails(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateConfirmServiceDetailsError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createConfirmServiceDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateConfirmServiceDetailsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDigitalAccessKey(request: Messaging.CreateDigitalAccessKeyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateDigitalAccessKeyError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createDigitalAccessKey({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateDigitalAccessKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createDigitalAccessKey({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createDigitalAccessKey(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateDigitalAccessKeyError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createDigitalAccessKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateDigitalAccessKeyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLegalDisclosure(request: Messaging.CreateLegalDisclosureRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateLegalDisclosureError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createLegalDisclosure({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateLegalDisclosureError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createLegalDisclosure({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createLegalDisclosure(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateLegalDisclosureError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createLegalDisclosure(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateLegalDisclosureError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUnexpectedProblem(request: Messaging.CreateUnexpectedProblemRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.CreateUnexpectedProblemError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.createUnexpectedProblem({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.CreateUnexpectedProblemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .createUnexpectedProblem({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.createUnexpectedProblem(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.CreateUnexpectedProblemError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.createUnexpectedProblem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.CreateUnexpectedProblemError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessagingActionsForOrder(request: Messaging.GetMessagingActionsForOrderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.GetMessagingActionsForOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.getMessagingActionsForOrder({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.GetMessagingActionsForOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .getMessagingActionsForOrder({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This specifies the order for which you want a list of available message types. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.getMessagingActionsForOrder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.GetMessagingActionsForOrderError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.getMessagingActionsForOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.GetMessagingActionsForOrderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendInvoice(request: Messaging.SendInvoiceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Messaging.SendInvoiceError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.messaging.sendInvoice({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Messaging.SendInvoiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.messaging
  .sendInvoice({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
    body: { key: {} },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | A marketplace order identifier. This identifies the order for which a message is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This identifies the marketplace in which the order was placed. You can only specify one market |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.messaging.sendInvoice(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Messaging.SendInvoiceError](src/resources/messaging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.messaging.sendInvoice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Messaging.SendInvoiceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Notifications

> Source: [Notifications](src/resources/notifications.ts)

<details>
<summary><code>createDestination(request: Notifications.CreateDestinationRequest, options?: RequestOptions): ApiPromise&lt;Channel, Notifications.CreateDestinationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.createDestination({ body: { key: {} } });
  // TODO: Handle 'response' of type Channel
} catch (err) {
  // TODO: Handle 'err' of type Notifications.CreateDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications.createDestination({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Channel
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.createDestination(request)`

- **OnSuccess**: <code>[Channel](src/models/channel.ts)</code>
- **OnError**: throws <code>[Notifications.CreateDestinationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.createDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Channel, Notifications.CreateDestinationError&gt;</code>, with `result.value` of type <code>[Channel](src/models/channel.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSubscription(request: Notifications.CreateSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notifications.CreateSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.createSubscription({
    notificationType: "some example string",
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notifications.CreateSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .createSubscription({ notificationType: "some example string", body: { key: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notificationType</code> | <code>string</code> | The type of notification. Must be one of: EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH. |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.createSubscription(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notifications.CreateSubscriptionError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.createSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notifications.CreateSubscriptionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDestination(request: Notifications.DeleteDestinationRequest, options?: RequestOptions): ApiPromise&lt;Channel, Notifications.DeleteDestinationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.deleteDestination({ destinationId: "some example string" });
  // TODO: Handle 'response' of type Channel
} catch (err) {
  // TODO: Handle 'err' of type Notifications.DeleteDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .deleteDestination({ destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Channel
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>destinationId</code> | <code>string</code> | The identifier for the destination that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.deleteDestination(request)`

- **OnSuccess**: <code>[Channel](src/models/channel.ts)</code>
- **OnError**: throws <code>[Notifications.DeleteDestinationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.deleteDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Channel, Notifications.DeleteDestinationError&gt;</code>, with `result.value` of type <code>[Channel](src/models/channel.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriptionById(request: Notifications.DeleteSubscriptionByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notifications.DeleteSubscriptionByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.deleteSubscriptionById({
    subscriptionId: "some example string",
    notificationType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notifications.DeleteSubscriptionByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .deleteSubscriptionById({ subscriptionId: "some example string", notificationType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | The identifier for the subscription that you want to delete. |
| <code>notificationType</code> | <code>string</code> | The type of notification. Must be one of: EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.deleteSubscriptionById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notifications.DeleteSubscriptionByIdError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.deleteSubscriptionById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notifications.DeleteSubscriptionByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDestination(request: Notifications.GetDestinationRequest, options?: RequestOptions): ApiPromise&lt;Channel, Notifications.GetDestinationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.getDestination({ destinationId: "some example string" });
  // TODO: Handle 'response' of type Channel
} catch (err) {
  // TODO: Handle 'err' of type Notifications.GetDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .getDestination({ destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Channel
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>destinationId</code> | <code>string</code> | The identifier generated when you created the destination. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.getDestination(request)`

- **OnSuccess**: <code>[Channel](src/models/channel.ts)</code>
- **OnError**: throws <code>[Notifications.GetDestinationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.getDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Channel, Notifications.GetDestinationError&gt;</code>, with `result.value` of type <code>[Channel](src/models/channel.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDestinations(options?: RequestOptions): ApiPromise&lt;ChannelList, Notifications.GetDestinationsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.getDestinations();
  // TODO: Handle 'response' of type ChannelList
} catch (err) {
  // TODO: Handle 'err' of type Notifications.GetDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications.getDestinations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ChannelList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.getDestinations()`

- **OnSuccess**: <code>[ChannelList](src/models/channel-list.ts)</code>
- **OnError**: throws <code>[Notifications.GetDestinationsError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.getDestinations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ChannelList, Notifications.GetDestinationsError&gt;</code>, with `result.value` of type <code>[ChannelList](src/models/channel-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscription(request: Notifications.GetSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notifications.GetSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.getSubscription({ notificationType: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notifications.GetSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .getSubscription({ notificationType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notificationType</code> | <code>string</code> | The type of notification. Must be one of: EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH. |
| <code>payloadVersion?</code> | <code>string</code> | The version of the payload object to be used in the notification. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.getSubscription(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notifications.GetSubscriptionError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.getSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notifications.GetSubscriptionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionById(request: Notifications.GetSubscriptionByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notifications.GetSubscriptionByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.getSubscriptionById({
    subscriptionId: "some example string",
    notificationType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notifications.GetSubscriptionByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .getSubscriptionById({ subscriptionId: "some example string", notificationType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | The identifier for the subscription that you want to get. |
| <code>notificationType</code> | <code>string</code> | The type of notification. Must be one of: EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.getSubscriptionById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notifications.GetSubscriptionByIdError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.getSubscriptionById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notifications.GetSubscriptionByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendTestNotification(request: Notifications.SendTestNotificationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Notifications.SendTestNotificationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.notifications.sendTestNotification({
    notificationType: "some example string",
    body: { key: {} },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Notifications.SendTestNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .sendTestNotification({ notificationType: "some example string", body: { key: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notificationType</code> | <code>string</code> | The type of notification. Must be one of: EMAIL, WEBHOOKS, SMS, PULL, MOBILE_PUSH. |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.sendTestNotification(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Notifications.SendTestNotificationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.sendTestNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Notifications.SendTestNotificationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Solicitations

> Source: [Solicitations](src/resources/solicitations.ts)

<details>
<summary><code>createProductReviewAndSellerFeedbackSolicitation(request: Solicitations.CreateProductReviewAndSellerFeedbackSolicitationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Solicitations.CreateProductReviewAndSellerFeedbackSolicitationError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.solicitations.createProductReviewAndSellerFeedbackSolicitation({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Solicitations.CreateProductReviewAndSellerFeedbackSolicitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.solicitations
  .createProductReviewAndSellerFeedbackSolicitation({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | An SP-API order identifier. This specifies the order for which a solicitation is sent. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This specifies the marketplace in which the order was placed. Only one marketplace can be spec |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.solicitations.createProductReviewAndSellerFeedbackSolicitation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Solicitations.CreateProductReviewAndSellerFeedbackSolicitationError](src/resources/solicitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.solicitations.createProductReviewAndSellerFeedbackSolicitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Solicitations.CreateProductReviewAndSellerFeedbackSolicitationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSolicitationActionsForOrder(request: Solicitations.GetSolicitationActionsForOrderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Solicitations.GetSolicitationActionsForOrderError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.solicitations.getSolicitationActionsForOrder({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Solicitations.GetSolicitationActionsForOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.solicitations
  .getSolicitationActionsForOrder({
    spApiOrderId: "some example string",
    marketplaceIds: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>spApiOrderId</code> | <code>string</code> | An SP-API order identifier. This specifies the order for which you want a list of available solicitation types. |
| <code>marketplaceIds</code> | <code>string[]</code> | A marketplace identifier. This specifies the marketplace in which the order was placed. Only one marketplace can be spec |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.solicitations.getSolicitationActionsForOrder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Solicitations.GetSolicitationActionsForOrderError](src/resources/solicitations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.solicitations.getSolicitationActionsForOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Solicitations.GetSolicitationActionsForOrderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sellers

> Source: [Sellers](src/resources/sellers.ts)

<details>
<summary><code>getAccount(options?: RequestOptions): ApiPromise&lt;SellerAccount, Sellers.GetAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the authenticated seller's account information including
business name, email, account status, and seller type.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sellers.getAccount();
  // TODO: Handle 'response' of type SellerAccount
} catch (err) {
  // TODO: Handle 'err' of type Sellers.GetAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sellers.getAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SellerAccount
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sellers.getAccount()`

- **OnSuccess**: <code>[SellerAccount](src/models/seller-account.ts)</code>
- **OnError**: throws <code>[Sellers.GetAccountError](src/resources/sellers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sellers.getAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SellerAccount, Sellers.GetAccountError&gt;</code>, with `result.value` of type <code>[SellerAccount](src/models/seller-account.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketplaceParticipations(options?: RequestOptions): ApiPromise&lt;GetMarketplaceParticipationsResponse, Sellers.GetMarketplaceParticipationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of marketplaces the authenticated seller participates in
(e.g. Walmart US, Walmart Canada, Walmart Mexico).


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sellers.getMarketplaceParticipations();
  // TODO: Handle 'response' of type GetMarketplaceParticipationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Sellers.GetMarketplaceParticipationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sellers.getMarketplaceParticipations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMarketplaceParticipationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sellers.getMarketplaceParticipations()`

- **OnSuccess**: <code>[GetMarketplaceParticipationsResponse](src/models/get-marketplace-participations-response.ts)</code>
- **OnError**: throws <code>[Sellers.GetMarketplaceParticipationsError](src/resources/sellers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sellers.getMarketplaceParticipations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMarketplaceParticipationsResponse, Sellers.GetMarketplaceParticipationsError&gt;</code>, with `result.value` of type <code>[GetMarketplaceParticipationsResponse](src/models/get-marketplace-participations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Shipping

> Source: [Shipping](src/resources/shipping.ts)

<details>
<summary><code>cancelShipment2(request: Shipping.CancelShipment2Request, options?: RequestOptions): ApiPromise&lt;CancelShipmentResponseShipping, Shipping.CancelShipment2Error&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.cancelShipment2({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type CancelShipmentResponseShipping
} catch (err) {
  // TODO: Handle 'err' of type Shipping.CancelShipment2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping.cancelShipment2({ shipmentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelShipmentResponseShipping
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | Identifier of the shipment to cancel. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.cancelShipment2(request)`

- **OnSuccess**: <code>[CancelShipmentResponseShipping](src/models/cancel-shipment-response-shipping.ts)</code>
- **OnError**: throws <code>[Shipping.CancelShipment2Error](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.cancelShipment2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelShipmentResponseShipping, Shipping.CancelShipment2Error&gt;</code>, with `result.value` of type <code>[CancelShipmentResponseShipping](src/models/cancel-shipment-response-shipping.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccessPoints(request: Shipping.GetAccessPointsRequest, options?: RequestOptions): ApiPromise&lt;GetAccessPointsResponse, Shipping.GetAccessPointsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.getAccessPoints({
    accessPointTypes: "some example string",
    countryCode: "some example string",
    postalCode: "some example string",
  });
  // TODO: Handle 'response' of type GetAccessPointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.GetAccessPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .getAccessPoints({
    accessPointTypes: "some example string",
    countryCode: "some example string",
    postalCode: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAccessPointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPointTypes</code> | <code>string</code> | Comma-separated list of access point types to include. |
| <code>countryCode</code> | <code>string</code> | ISO 3166-1 alpha-2 country code (e.g. US, CA, MX). |
| <code>postalCode</code> | <code>string</code> | Postal code to search around. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.getAccessPoints(request)`

- **OnSuccess**: <code>[GetAccessPointsResponse](src/models/get-access-points-response.ts)</code>
- **OnError**: throws <code>[Shipping.GetAccessPointsError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.getAccessPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAccessPointsResponse, Shipping.GetAccessPointsError&gt;</code>, with `result.value` of type <code>[GetAccessPointsResponse](src/models/get-access-points-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdditionalInputs(request: Shipping.GetAdditionalInputsRequest, options?: RequestOptions): ApiPromise&lt;GetAdditionalInputsResponse, Shipping.GetAdditionalInputsError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.getAdditionalInputs({
    rateId: "some example string",
    requestToken: "some example string",
  });
  // TODO: Handle 'response' of type GetAdditionalInputsResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.GetAdditionalInputsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .getAdditionalInputs({ rateId: "some example string", requestToken: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAdditionalInputsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>rateId</code> | <code>string</code> | rateId returned by a prior getRates response. |
| <code>requestToken</code> | <code>string</code> | requestToken returned by a prior getRates response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.getAdditionalInputs(request)`

- **OnSuccess**: <code>[GetAdditionalInputsResponse](src/models/get-additional-inputs-response.ts)</code>
- **OnError**: throws <code>[Shipping.GetAdditionalInputsError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.getAdditionalInputs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAdditionalInputsResponse, Shipping.GetAdditionalInputsError&gt;</code>, with `result.value` of type <code>[GetAdditionalInputsResponse](src/models/get-additional-inputs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRates(request: Shipping.GetRatesRequestParams, options?: RequestOptions): ApiPromise&lt;GetRatesResponse, Shipping.GetRatesError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.getRates({
    body: {
      shipTo: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      shipFrom: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      packages: [
        {
          dimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
          weight: { value: 1.5, unit: UnitWeight.Oz },
          packageClientReferenceId: "some example string",
        },
      ],
      channelDetails: { channelType: ChannelType.WalmartMarketplace },
    },
  });
  // TODO: Handle 'response' of type GetRatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.GetRatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .getRates({
    body: {
      shipTo: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      shipFrom: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      packages: [
        {
          dimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
          weight: { value: 1.5, unit: UnitWeight.Oz },
          packageClientReferenceId: "some example string",
        },
      ],
      channelDetails: { channelType: ChannelType.WalmartMarketplace },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[GetRatesRequest](src/models/get-rates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.getRates(request)`

- **OnSuccess**: <code>[GetRatesResponse](src/models/get-rates-response.ts)</code>
- **OnError**: throws <code>[Shipping.GetRatesError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.getRates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRatesResponse, Shipping.GetRatesError&gt;</code>, with `result.value` of type <code>[GetRatesResponse](src/models/get-rates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShipmentDocuments(request: Shipping.GetShipmentDocumentsRequest, options?: RequestOptions): ApiPromise&lt;GetShipmentDocumentsResponse, Shipping.GetShipmentDocumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the label, customs, and other printable documents
associated with a previously-purchased shipment.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.getShipmentDocuments({ shipmentId: "some example string" });
  // TODO: Handle 'response' of type GetShipmentDocumentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.GetShipmentDocumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .getShipmentDocuments({ shipmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetShipmentDocumentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shipmentId</code> | <code>string</code> | Identifier of the shipment whose documents to retrieve. |
| <code>packageClientReferenceId?</code> | <code>string</code> | Optional package-level reference id to retrieve documents<br>for a specific package within a multi-package shipment. |
| <code>format?</code> | <code>[FormatShipping](src/models/format-shipping.ts)</code> | Requested document format (defaults to PDF). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.getShipmentDocuments(request)`

- **OnSuccess**: <code>[GetShipmentDocumentsResponse](src/models/get-shipment-documents-response.ts)</code>
- **OnError**: throws <code>[Shipping.GetShipmentDocumentsError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.getShipmentDocuments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetShipmentDocumentsResponse, Shipping.GetShipmentDocumentsError&gt;</code>, with `result.value` of type <code>[GetShipmentDocumentsResponse](src/models/get-shipment-documents-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTracking(request: Shipping.GetTrackingRequest, options?: RequestOptions): ApiPromise&lt;GetTrackingResponse, Shipping.GetTrackingError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.getTracking({ trackingId: "some example string" });
  // TODO: Handle 'response' of type GetTrackingResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.GetTrackingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping.getTracking({ trackingId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTrackingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trackingId</code> | <code>string</code> | Tracking identifier returned by purchaseShipment. |
| <code>carrierId?</code> | <code>string</code> | Optional carrier identifier for defense-in-depth validation<br>against TNT's resolved carrier. Not required by TNT itself<br>-- omit unless you specifically want mismatch protection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.getTracking(request)`

- **OnSuccess**: <code>[GetTrackingResponse](src/models/get-tracking-response.ts)</code>
- **OnError**: throws <code>[Shipping.GetTrackingError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.getTracking(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTrackingResponse, Shipping.GetTrackingError&gt;</code>, with `result.value` of type <code>[GetTrackingResponse](src/models/get-tracking-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>oneClickShipment(request: Shipping.OneClickShipmentRequestParams, options?: RequestOptions): ApiPromise&lt;OneClickShipmentResponse, Shipping.OneClickShipmentError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.oneClickShipment({
    body: {
      shipTo: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      shipFrom: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      packages: [
        {
          dimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
          weight: { value: 1.5, unit: UnitWeight.Oz },
          packageClientReferenceId: "some example string",
        },
      ],
      serviceSelection: {},
      requestedDocumentSpecification: { format: FormatShipping.Pdf, size: {}, dpi: Dpi._203 },
      channelDetails: { channelType: ChannelType.WalmartMarketplace },
    },
  });
  // TODO: Handle 'response' of type OneClickShipmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.OneClickShipmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .oneClickShipment({
    body: {
      shipTo: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      shipFrom: {
        name: "some example string",
        addressLine1: "some example string",
        city: "some example string",
        stateOrRegion: "some example string",
        postalCode: "some example string",
        countryCode: "US",
      },
      packages: [
        {
          dimensions: { length: 1.5, width: 1.5, height: 1.5, unit: Unit.Inches },
          weight: { value: 1.5, unit: UnitWeight.Oz },
          packageClientReferenceId: "some example string",
        },
      ],
      serviceSelection: {},
      requestedDocumentSpecification: { format: FormatShipping.Pdf, size: {}, dpi: Dpi._203 },
      channelDetails: { channelType: ChannelType.WalmartMarketplace },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type OneClickShipmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[OneClickShipmentRequest](src/models/one-click-shipment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.oneClickShipment(request)`

- **OnSuccess**: <code>[OneClickShipmentResponse](src/models/one-click-shipment-response.ts)</code>
- **OnError**: throws <code>[Shipping.OneClickShipmentError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.oneClickShipment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;OneClickShipmentResponse, Shipping.OneClickShipmentError&gt;</code>, with `result.value` of type <code>[OneClickShipmentResponse](src/models/one-click-shipment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>purchaseShipment(request: Shipping.PurchaseShipmentRequestParams, options?: RequestOptions): ApiPromise&lt;PurchaseShipmentResponse, Shipping.PurchaseShipmentError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shipping.purchaseShipment({
    body: {
      requestToken: "some example string",
      rateId: "some example string",
      requestedDocumentSpecification: { format: FormatShipping.Pdf, size: {}, dpi: Dpi._203 },
    },
  });
  // TODO: Handle 'response' of type PurchaseShipmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Shipping.PurchaseShipmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .purchaseShipment({
    body: {
      requestToken: "some example string",
      rateId: "some example string",
      requestedDocumentSpecification: { format: FormatShipping.Pdf, size: {}, dpi: Dpi._203 },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PurchaseShipmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[PurchaseShipmentRequest](src/models/purchase-shipment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.purchaseShipment(request)`

- **OnSuccess**: <code>[PurchaseShipmentResponse](src/models/purchase-shipment-response.ts)</code>
- **OnError**: throws <code>[Shipping.PurchaseShipmentError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.purchaseShipment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PurchaseShipmentResponse, Shipping.PurchaseShipmentError&gt;</code>, with `result.value` of type <code>[PurchaseShipmentResponse](src/models/purchase-shipment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitNdrFeedback(request: Shipping.SubmitNdrFeedbackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Shipping.SubmitNdrFeedbackError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.shipping.submitNdrFeedback({
    body: { sellerTrackingId: "some example string", ndrAction: NdrAction.ReturnToOrigin },
  });
} catch (err) {
  // TODO: Handle 'err' of type Shipping.SubmitNdrFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shipping
  .submitNdrFeedback({
    body: { sellerTrackingId: "some example string", ndrAction: NdrAction.ReturnToOrigin },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[SubmitNdrFeedbackRequest](src/models/submit-ndr-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shipping.submitNdrFeedback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Shipping.SubmitNdrFeedbackError](src/resources/shipping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shipping.submitNdrFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Shipping.SubmitNdrFeedbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SupplySourceApi

> Source: [SupplySourceApi](src/resources/supply-source-api.ts)

<details>
<summary><code>createSupplySource(request: SupplySourceApi.CreateSupplySourceRequestParams, options?: RequestOptions): ApiPromise&lt;CreateSupplySourceResponse, SupplySourceApi.CreateSupplySourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new supply source (fulfillment center). Returns only the
`supplySourceId` and `supplySourceCode` of the newly created resource.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.supplySourceApi.createSupplySource({
    body: { supplySourceCode: "some example string", address: {} },
  });
  // TODO: Handle 'response' of type CreateSupplySourceResponse
} catch (err) {
  // TODO: Handle 'err' of type SupplySourceApi.CreateSupplySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.supplySourceApi
  .createSupplySource({ body: { supplySourceCode: "some example string", address: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSupplySourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateSupplySourceRequest](src/models/create-supply-source-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.supplySourceApi.createSupplySource(request)`

- **OnSuccess**: <code>[CreateSupplySourceResponse](src/models/create-supply-source-response.ts)</code>
- **OnError**: throws <code>[SupplySourceApi.CreateSupplySourceError](src/resources/supply-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.supplySourceApi.createSupplySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSupplySourceResponse, SupplySourceApi.CreateSupplySourceError&gt;</code>, with `result.value` of type <code>[CreateSupplySourceResponse](src/models/create-supply-source-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSupplySource(request: SupplySourceApi.GetSupplySourceRequest, options?: RequestOptions): ApiPromise&lt;SupplySource, SupplySourceApi.GetSupplySourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the supply source (fulfillment center) identified by
`supplySourceId`.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.supplySourceApi.getSupplySource({ supplySourceId: "some example string" });
  // TODO: Handle 'response' of type SupplySource
} catch (err) {
  // TODO: Handle 'err' of type SupplySourceApi.GetSupplySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.supplySourceApi
  .getSupplySource({ supplySourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SupplySource
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>supplySourceId</code> | <code>string</code> | The unique identifier of the supply source. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.supplySourceApi.getSupplySource(request)`

- **OnSuccess**: <code>[SupplySource](src/models/supply-source.ts)</code>
- **OnError**: throws <code>[SupplySourceApi.GetSupplySourceError](src/resources/supply-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.supplySourceApi.getSupplySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SupplySource, SupplySourceApi.GetSupplySourceError&gt;</code>, with `result.value` of type <code>[SupplySource](src/models/supply-source.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSupplySources(options?: RequestOptions): ApiPromise&lt;SupplySource[], SupplySourceApi.ListSupplySourcesError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.supplySourceApi.listSupplySources();
  // TODO: Handle 'response' of type SupplySource[]
} catch (err) {
  // TODO: Handle 'err' of type SupplySourceApi.ListSupplySourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.supplySourceApi.listSupplySources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SupplySource[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.supplySourceApi.listSupplySources()`

- **OnSuccess**: <code>[SupplySource](src/models/supply-source.ts)[]</code>
- **OnError**: throws <code>[SupplySourceApi.ListSupplySourcesError](src/resources/supply-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.supplySourceApi.listSupplySources().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SupplySource[], SupplySourceApi.ListSupplySourcesError&gt;</code>, with `result.value` of type <code>[SupplySource](src/models/supply-source.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSupplySource(request: SupplySourceApi.UpdateSupplySourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SupplySourceApi.UpdateSupplySourceError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.supplySourceApi.updateSupplySource({ supplySourceId: "some example string", body: {} });
} catch (err) {
  // TODO: Handle 'err' of type SupplySourceApi.UpdateSupplySourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.supplySourceApi
  .updateSupplySource({ supplySourceId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>supplySourceId</code> | <code>string</code> | The unique identifier of the supply source to update. |
| <code>body</code> | <code>[UpdateSupplySourceRequest](src/models/update-supply-source-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.supplySourceApi.updateSupplySource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SupplySourceApi.UpdateSupplySourceError](src/resources/supply-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.supplySourceApi.updateSupplySource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SupplySourceApi.UpdateSupplySourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSupplySourceStatus(request: SupplySourceApi.UpdateSupplySourceStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SupplySourceApi.UpdateSupplySourceStatusError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.supplySourceApi.updateSupplySourceStatus({
    supplySourceId: "some example string",
    body: { status: StatusShippingManagement.Active },
  });
} catch (err) {
  // TODO: Handle 'err' of type SupplySourceApi.UpdateSupplySourceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.supplySourceApi
  .updateSupplySourceStatus({
    supplySourceId: "some example string",
    body: { status: StatusShippingManagement.Active },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>supplySourceId</code> | <code>string</code> | The unique identifier of the supply source. |
| <code>body</code> | <code>[UpdateSupplySourceStatusRequest](src/models/update-supply-source-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.supplySourceApi.updateSupplySourceStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SupplySourceApi.UpdateSupplySourceStatusError](src/resources/supply-source-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.supplySourceApi.updateSupplySourceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SupplySourceApi.UpdateSupplySourceStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ShippingTemplateApi

> Source: [ShippingTemplateApi](src/resources/shipping-template-api.ts)

<details>
<summary><code>createShippingTemplate(request: ShippingTemplateApi.CreateShippingTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;ShippingTemplate, ShippingTemplateApi.CreateShippingTemplateError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shippingTemplateApi.createShippingTemplate({
    body: {
      name: "Template trial 23234",
      type: "CUSTOM",
      rateModelType: "PER_SHIPMENT_PRICING",
      status: "ACTIVE",
      shippingMethods: [
        {
          shipMethod: "VALUE",
          status: "ACTIVE",
          configurations: [
            {
              regions: [{ regionCode: "C", regionName: "48 State" }],
              addressTypes: ["STREET"],
              transitTime: 6,
              perShippingCharge: {
                unitOfMeasure: "LB",
                shippingAndHandling: { amount: "0", currencyCode: "USD" },
                chargePerWeight: { amount: "0", currencyCode: "USD" },
              },
            },
            {
              regions: [{ regionCode: "H", regionName: "AK and HI" }],
              addressTypes: ["STREET"],
              transitTime: 6,
              perShippingCharge: {
                unitOfMeasure: "LB",
                shippingAndHandling: { amount: "0", currencyCode: "USD" },
                chargePerWeight: { amount: "0", currencyCode: "USD" },
              },
            },
          ],
        },
      ],
    },
  });
  // TODO: Handle 'response' of type ShippingTemplate
} catch (err) {
  // TODO: Handle 'err' of type ShippingTemplateApi.CreateShippingTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shippingTemplateApi
  .createShippingTemplate({
    body: {
      name: "Template trial 23234",
      type: "CUSTOM",
      rateModelType: "PER_SHIPMENT_PRICING",
      status: "ACTIVE",
      shippingMethods: [
        {
          shipMethod: "VALUE",
          status: "ACTIVE",
          configurations: [
            {
              regions: [{ regionCode: "C", regionName: "48 State" }],
              addressTypes: ["STREET"],
              transitTime: 6,
              perShippingCharge: {
                unitOfMeasure: "LB",
                shippingAndHandling: { amount: "0", currencyCode: "USD" },
                chargePerWeight: { amount: "0", currencyCode: "USD" },
              },
            },
            {
              regions: [{ regionCode: "H", regionName: "AK and HI" }],
              addressTypes: ["STREET"],
              transitTime: 6,
              perShippingCharge: {
                unitOfMeasure: "LB",
                shippingAndHandling: { amount: "0", currencyCode: "USD" },
                chargePerWeight: { amount: "0", currencyCode: "USD" },
              },
            },
          ],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ShippingTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateShippingTemplateRequest](src/models/create-shipping-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shippingTemplateApi.createShippingTemplate(request)`

- **OnSuccess**: <code>[ShippingTemplate](src/models/shipping-template.ts)</code>
- **OnError**: throws <code>[ShippingTemplateApi.CreateShippingTemplateError](src/resources/shipping-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shippingTemplateApi.createShippingTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ShippingTemplate, ShippingTemplateApi.CreateShippingTemplateError&gt;</code>, with `result.value` of type <code>[ShippingTemplate](src/models/shipping-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteShippingTemplate(request: ShippingTemplateApi.DeleteShippingTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ShippingTemplateApi.DeleteShippingTemplateError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.shippingTemplateApi.deleteShippingTemplate({ shippingTemplateId: "428871066991362049" });
} catch (err) {
  // TODO: Handle 'err' of type ShippingTemplateApi.DeleteShippingTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shippingTemplateApi
  .deleteShippingTemplate({ shippingTemplateId: "428871066991362049" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shippingTemplateId</code> | <code>string</code> | The unique identifier of the shipping template to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shippingTemplateApi.deleteShippingTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ShippingTemplateApi.DeleteShippingTemplateError](src/resources/shipping-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shippingTemplateApi.deleteShippingTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ShippingTemplateApi.DeleteShippingTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getShippingTemplateById(request: ShippingTemplateApi.GetShippingTemplateByIdRequest, options?: RequestOptions): ApiPromise&lt;ShippingTemplate, ShippingTemplateApi.GetShippingTemplateByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the shipping template identified by `shipping-template-id`.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shippingTemplateApi.getShippingTemplateById({
    shippingTemplateId: "2024061999000006586",
  });
  // TODO: Handle 'response' of type ShippingTemplate
} catch (err) {
  // TODO: Handle 'err' of type ShippingTemplateApi.GetShippingTemplateByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shippingTemplateApi
  .getShippingTemplateById({ shippingTemplateId: "2024061999000006586" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ShippingTemplate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shippingTemplateId</code> | <code>string</code> | The unique identifier of the shipping template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shippingTemplateApi.getShippingTemplateById(request)`

- **OnSuccess**: <code>[ShippingTemplate](src/models/shipping-template.ts)</code>
- **OnError**: throws <code>[ShippingTemplateApi.GetShippingTemplateByIdError](src/resources/shipping-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shippingTemplateApi.getShippingTemplateById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ShippingTemplate, ShippingTemplateApi.GetShippingTemplateByIdError&gt;</code>, with `result.value` of type <code>[ShippingTemplate](src/models/shipping-template.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listShippingTemplates(request?: ShippingTemplateApi.ListShippingTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListShippingTemplatesResponse, ShippingTemplateApi.ListShippingTemplatesError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.shippingTemplateApi.listShippingTemplates();
  // TODO: Handle 'response' of type ListShippingTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type ShippingTemplateApi.ListShippingTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shippingTemplateApi.listShippingTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListShippingTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageSize?</code> | <code>number</code> | Maximum number of shipping templates to return per page.<br>**Default**: 100 |
| <code>nextToken?</code> | <code>string</code> | Pagination token returned in `payload.nextToken` from the previous response. Use it to retrieve the next page of shipping templates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shippingTemplateApi.listShippingTemplates(request)`

- **OnSuccess**: <code>[ListShippingTemplatesResponse](src/models/list-shipping-templates-response.ts)</code>
- **OnError**: throws <code>[ShippingTemplateApi.ListShippingTemplatesError](src/resources/shipping-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shippingTemplateApi.listShippingTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListShippingTemplatesResponse, ShippingTemplateApi.ListShippingTemplatesError&gt;</code>, with `result.value` of type <code>[ListShippingTemplatesResponse](src/models/list-shipping-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateShippingTemplate(request: ShippingTemplateApi.UpdateShippingTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ShippingTemplateApi.UpdateShippingTemplateError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.shippingTemplateApi.updateShippingTemplate({
    shippingTemplateId: "334225920760668161",
    body: {
      name: "some example string",
      type: "some example string",
      rateModelType: "some example string",
      status: "some example string",
      shippingMethods: [
        {
          shipMethod: "some example string",
          status: "some example string",
          configurations: [
            {
              regions: [{ regionCode: "some example string" }],
              addressTypes: ["some example string"],
              transitTime: 1,
            },
          ],
        },
      ],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type ShippingTemplateApi.UpdateShippingTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.shippingTemplateApi
  .updateShippingTemplate({
    shippingTemplateId: "334225920760668161",
    body: {
      name: "some example string",
      type: "some example string",
      rateModelType: "some example string",
      status: "some example string",
      shippingMethods: [
        {
          shipMethod: "some example string",
          status: "some example string",
          configurations: [
            {
              regions: [{ regionCode: "some example string" }],
              addressTypes: ["some example string"],
              transitTime: 1,
            },
          ],
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>shippingTemplateId</code> | <code>string</code> | The unique identifier of the shipping template to update. |
| <code>body</code> | <code>[CreateShippingTemplateRequest](src/models/create-shipping-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.shippingTemplateApi.updateShippingTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ShippingTemplateApi.UpdateShippingTemplateError](src/resources/shipping-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.shippingTemplateApi.updateShippingTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ShippingTemplateApi.UpdateShippingTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Uploads

> Source: [Uploads](src/resources/uploads.ts)

<details>
<summary><code>createUploadDestinationForResource(request: Uploads.CreateUploadDestinationForResourceRequest, options?: RequestOptions): ApiPromise&lt;CreateUploadDestinationResponse, Uploads.CreateUploadDestinationForResourceError&gt;</code></summary>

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

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.uploads.createUploadDestinationForResource({
    resource: Resource.Feeds,
    contentType: ContentTypeUploadsFeedDocuments.TextXmlCharsetUtf8,
    marketplaceIds: ["some example string"],
    contentMd5: "some example string",
  });
  // TODO: Handle 'response' of type CreateUploadDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Uploads.CreateUploadDestinationForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.uploads
  .createUploadDestinationForResource({
    resource: Resource.Feeds,
    contentType: ContentTypeUploadsFeedDocuments.TextXmlCharsetUtf8,
    marketplaceIds: ["some example string"],
    contentMd5: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateUploadDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resource</code> | <code>[Resource](src/models/resource.ts)</code> | The resource type for the upload destination (e.g. feeds) |
| <code>contentType</code> | <code>[ContentTypeUploadsFeedDocuments](src/models/content-type-uploads-feed-documents.ts)</code> | MIME type of the content to be uploaded |
| <code>marketplaceIds</code> | <code>string[]</code> | - |
| <code>contentMd5</code> | <code>string</code> | MD5 hash of the content to be uploaded, encoded as base64 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.uploads.createUploadDestinationForResource(request)`

- **OnSuccess**: <code>[CreateUploadDestinationResponse](src/models/create-upload-destination-response.ts)</code>
- **OnError**: throws <code>[Uploads.CreateUploadDestinationForResourceError](src/resources/uploads.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.uploads.createUploadDestinationForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateUploadDestinationResponse, Uploads.CreateUploadDestinationForResourceError&gt;</code>, with `result.value` of type <code>[CreateUploadDestinationResponse](src/models/create-upload-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[WalmartApIsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

