<!-- Generated file — do not edit; regenerated with the SDK. -->

# Feeds — operations

Accessor: `client.feeds` · Source: `src/resources/feeds.ts` · 5 operations · Request and error types: namespace `Feeds`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `walmart-apis`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelFeed

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelFeed(request: Feeds.CancelFeedRequest, options?: RequestOptions): ApiPromise<CancelFeedResponse, Feeds.CancelFeedError>`
- **Wire**: `DELETE /v4/feeds/{feed-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelFeedResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Feeds.CancelFeedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feeds.CancelFeedRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `feedId` | `path` | `feed-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelFeedResponse` | `cancelFeedResponseSchema` | `src/models/cancel-feed-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### createFeed

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createFeed(request: Feeds.CreateFeedRequest, options?: RequestOptions): ApiPromise<CreateFeedResponse, Feeds.CreateFeedError>`
- **Wire**: `POST /v4/feeds`
- **Auth**: `sellerAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFeedResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Feeds.CreateFeedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feeds.CreateFeedRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `feedType` | `query` | `FeedTypeCreateFeed` | yes |
| `file` | `form` | `FileInput` | yes |
| `contentType` | `form` | `ContentType` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FeedTypeCreateFeed` | `feedTypeCreateFeedSchema` | `src/models/feed-type-create-feed.ts` |
| `ContentType` | `contentTypeSchema` | `src/models/content-type.ts` |
| `CreateFeedResponse` | `createFeedResponseSchema` | `src/models/create-feed-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getFeed

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFeed(request: Feeds.GetFeedRequest, options?: RequestOptions): ApiPromise<Feed, Feeds.GetFeedError>`
- **Wire**: `GET /v4/feeds/{feed-id}`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Feed`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Feeds.GetFeedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feeds.GetFeedRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `feedId` | `path` | `feed-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Feed` | `feedSchema` | `src/models/feed.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getFeedDocument

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFeedDocument(request: Feeds.GetFeedDocumentRequest, options?: RequestOptions): ApiPromise<BinaryContent, Feeds.GetFeedDocumentError>`
- **Wire**: `GET /v4/feeds/{feed-id}/document`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BinaryContent` — an unread `stream` the caller owns: buffer it with `new Response(…)`, read it with a reader or `for await`, or release it with `stream.cancel()`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Feeds.GetFeedDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [404] `ErrorList` · `"errorList4"` [429] `ErrorList` · `"errorList5"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feeds.GetFeedDocumentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `feedId` | `path` | `feed-id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

### getFeeds

- **Server**: `defaultCatalogItems` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFeeds(request?: Feeds.GetFeedsRequest, options?: RequestOptions): ApiPromise<GetFeedsResponse, Feeds.GetFeedsError>`
- **Wire**: `GET /v4/feeds`
- **Auth**: `sellerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFeedsResponse`
- **Error**: `WalmartApIsError` with `kind: "api"`, an instance of `Feeds.GetFeedsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorList"` [400] `ErrorList` · `"errorList2"` [403] `ErrorList` · `"errorList3"` [429] `ErrorList` · `"errorList4"` [500] `ErrorList` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feeds.GetFeedsRequest` (6):

| Field | Channel | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- |
| `feedTypes` | `query` | `FeedType[]` | no | — | `csv` |
| `feedStatuses` | `query` | `FeedStatus[]` | no | — | `csv` |
| `createdSince` | `query` | `Date` (date-time) | no | — | — |
| `createdUntil` | `query` | `Date` (date-time) | no | — | — |
| `pageSize` | `query` | `number` | no | `10` | — |
| `nextToken` | `query` | `string` | no | — | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `FeedType` | `feedTypeSchema` | `src/models/feed-type.ts` |
| `FeedStatus` | `feedStatusSchema` | `src/models/feed-status.ts` |
| `GetFeedsResponse` | `getFeedsResponseSchema` | `src/models/get-feeds-response.ts` |
| `ErrorList` | `errorListSchema` | `src/models/error-list.ts` |

