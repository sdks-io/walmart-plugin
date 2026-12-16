---
title: "Walmart V3 → V4: Feeds (bulk uploads) and feed status"
---

# Feeds (bulk uploads) and feed status: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

V3 feed submissions that have a V4 route (item setup/maintenance, inventory, lag time, WFS conversion) and feed
status polling. **Price, promotion and rich-media feeds stay on V3** (see [pricing.md](pricing.md)).

**Poll a feed with the same API version you submitted it on.** A feed submitted to V3 is tracked with V3
`GET /v3/feeds/{feedId}`, and a V4 feed with V4 `getFeed`. Nothing in the V4 spec says V4 can read V3-submitted
feeds, so treat this as a precaution: store the API version next to every persisted feed id.

**Counts and the result document id exist only when a feed is `DONE`.** `feedProcessingSummary` and
`resultFeedDocumentId` are absent while `RECEIVED`/`IN_PROGRESS` and on `ERROR`. Null-guard them.

**Submission:** `POST /v4/feeds?feedType=<V4 type>` (`createFeed`). Through the SDK it is **multipart only**:
`feedType`, `file` (the feed bytes) and `contentType`. **Always set `contentType`** to match the bytes:
`application/json; charset=UTF-8`, `text/xml; charset=UTF-8` or `text/tab-separated-values; charset=UTF-8`.
If you omit it, V4 infers the type from the part's Content-Type, and the SDK sends bytes (V3 code often sent
`application/octet-stream`, which V4 doesn't accept). Where V3 sent a JSON or XML **request body** (lag time),
send those same bytes as the `file`. The V4 spec also describes a JSON `{ "feedData": … }` variant, but none of
the SDKs expose it. The response is **202** with `feedId`. Poll `getFeed` until `processingStatus` is `DONE` or `ERROR`.

Don't use `uploads.createUploadDestinationForResource` for feeds: `createFeed` takes the file directly and has no
upload-destination parameter.

**Feed file contents:** the V4 spec does not define the structure of feed documents ("structure varies by
feedType"). Keep the code that builds the V3 feed file or JSON unchanged, change only the submission call
and the feed type, and record BC-FEED-01 in the report.

**Feed type names change.** Translate them with the [feedType table](#value-feedtype). Never send a V3 name to V4.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/feeds` <br>`getAllFeedStatuses` | `GET /v4/feeds` (`getFeeds`) | direct | medium | [BC-FEED-03](#bc-feed-03) |
| `GET /v3/feeds/{feedId}` <br>`getFeedItemStatus` | `GET /v4/feeds/{feed-id}` (`getFeed`) | direct | medium | [BC-FEED-02](#bc-feed-02), [BC-FEED-03](#bc-feed-03), [BC-FEED-06](#bc-feed-06) |
| `POST /v3/feeds` <br>`itemBulkUploads` | `POST /v4/feeds` (`createFeed`) | feed | medium | [BC-FEED-01](#bc-feed-01), [BC-FEED-04](#bc-feed-04), [BC-FEED-05](#bc-feed-05) |
| `POST /v3/feeds` <br>`POST /v3/feeds` | `POST /v4/feeds` (`createFeed`) | feed | medium | [BC-FEED-01](#bc-feed-01), [BC-INV-06](inventory.md#bc-inv-06) |
| `POST /v3/feeds` <br>`updateBulkInventory` | `POST /v4/feeds` (`createFeed`) | feed | medium | [BC-FEED-01](#bc-feed-01), [BC-FEED-07](#bc-feed-07), [BC-INV-06](inventory.md#bc-inv-06) |
| `POST /v3/feeds` <br>`updateLagTimeBulk` | `POST /v4/feeds` (`createFeed`) | feed | medium | [BC-FEED-01](#bc-feed-01), [BC-INV-07](inventory.md#bc-inv-07) |
| `POST /v3/feeds` <br>`convertItemForWfs` | `POST /v4/feeds` (`createFeed`) | feed | medium | [BC-FEED-01](#bc-feed-01) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/feeds/{feedId}/errorReport` <br>`getFeedErrorReport` | V3 serves this only for FITMENT_ACES / FITMENT_PIES feeds, and V4 has no fitment feed types. | `createReport`: reportType FITMENT_ACES_COVERAGE / FITMENT_MISSING_ATTR report on fitment data, not on a feed. |

## `getAllFeedStatuses`: `GET /v3/feeds`

- **V4:** `GET /v4/feeds`, operation `getFeeds` (feeds). SDK: TS `client.feeds.getFeeds` · Py `client.feeds.get_feeds` · C# `client.Feeds.GetFeeds`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-03](#bc-feed-03)

If this list must include feeds still submitted on V3 (price, promotion, rich media and other stay-on-V3
types), the V4 list won't contain them: keep the V3 list call for those too, merge the results, and raise it.
The Global Marketplace V3 call also takes `feedType` and `feedStatus` filters. They become `feedTypes` and
`feedStatuses`, but **the V4 `feedTypes` filter accepts only 9 values** (LISTINGS_FEED, INVENTORY_FEED,
PRICING_FEED, PRICE_PROMO, ITEM_SETUP_FEED, ORDER_ACKNOWLEDGEMENT_FEED, ORDER_FULFILLMENT_FEED,
ORDER_CANCELLATION_FEED, RETIRE_ITEM_FEED). For any other type, filter client-side on `feeds[].feedType`.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedId` | **none** | Use getFeed; V3 accepted several ids, so make one getFeed call per id. |
| `limit` | `pageSize` | Set it explicitly: V3 defaulted to 50, V4 defaults to 10 (max 100). |
| `offset` | `nextToken` | opaque token (see conventions) |
| *(new)* | `feedTypes` | New for US code (Global V3 had feedType); only 9 types are filterable, see note. |
| *(new)* | `feedStatuses` | New for US code (Global V3 had feedStatus); values via the feedStatus table. |
| *(new)* | `createdSince` | New filter. |
| *(new)* | `createdUntil` | New filter. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `totalResults` | **none** | [BC-FEED-03](#bc-feed-03) |
| `offset` | `nextToken` | opaque token (see conventions) |
| `limit` | **none** | Not returned. |
| `results.feed[]` | `feeds[]` |  | Fields: see [field set `feed_summary`](#fields-feed-summary) below, relative to these roots.

## `getFeedItemStatus`: `GET /v3/feeds/{feedId}`

- **V4:** `GET /v4/feeds/{feed-id}`, operation `getFeed` (feeds). SDK: TS `client.feeds.getFeed` · Py `client.feeds.get_feed` · C# `client.Feeds.GetFeed`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-02](#bc-feed-02), [BC-FEED-03](#bc-feed-03), [BC-FEED-06](#bc-feed-06)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedId` | `feed-id` |  |
| `includeDetails` | **none** | [BC-FEED-02](#bc-feed-02) |
| `offset` | **none** | [BC-FEED-02](#bc-feed-02) |
| `limit` | **none** | [BC-FEED-02](#bc-feed-02) |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` |  |
| `feedStatus` | `processingStatus` | values: [feedStatus](#value-feedstatus) |
| `itemsReceived` | `feedProcessingSummary.totalRecordCount` | Present only when DONE. |
| `itemsSucceeded` | `feedProcessingSummary.successCount` | Present only when DONE. |
| `itemsFailed` | `feedProcessingSummary.errorCount` | Present only when DONE. |
| `itemsProcessing` | **none** | [BC-FEED-03](#bc-feed-03); No progress counts while processing; counts appear only when DONE. |
| *(new)* | `resultFeedDocumentId` | Present only when DONE; see BC-FEED-02. |
| `ingestionErrors` | **none** | [BC-FEED-06](#bc-feed-06) |
| `itemDetails` | **none** | [BC-FEED-02](#bc-feed-02) |
| `offset` | **none** | No item paging. |
| `limit` | **none** | No item paging. |

## `itemBulkUploads`: `POST /v3/feeds`

- **V4:** `POST /v4/feeds`, operation `createFeed` (feeds). SDK: TS `client.feeds.createFeed` · Py `client.feeds.create_feed` · C# `client.Feeds.CreateFeed`
- **Kind:** feed; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-01](#bc-feed-01), [BC-FEED-04](#bc-feed-04), [BC-FEED-05](#bc-feed-05)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | `feedType` | values: [feedType](#value-feedtype) |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `file` | `file` | Same file bytes; always set contentType. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` | V4 returns 202. |
| `additionalAttributes` | **none** | Not returned. |
| `errors` | **none** | Submission errors are now RFC 9457 error responses. |

## `POST /v3/feeds`: `POST /v3/feeds`

- **V4:** `POST /v4/feeds`, operation `createFeed` (feeds). SDK: TS `client.feeds.createFeed` · Py `client.feeds.create_feed` · C# `client.Feeds.CreateFeed`
- **Kind:** feed; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-01](#bc-feed-01), [BC-INV-06](inventory.md#bc-inv-06)

V3 `inventory` (spec 1.4, single node, JSON or XML) and `MP_INVENTORY` (spec 1.5, multi-node, JSON) both become INVENTORY_FEED; V4 must tell the formats apart from the file (BC-FEED-01). Walmart's portal mapping instead routes bulk inventory to `inventory.bulkUpdateInventory` ("bulk update replaces the feed"), which takes at most 10 SKU/node entries per call. See BC-INV-06.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | `feedType` | values: [feedType](#value-feedtype) |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `file` | `file` | Same file bytes; always set contentType. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` | V4 returns 202. |
| `additionalAttributes` | **none** | Not returned. |
| `errors` | **none** | Submission errors are now RFC 9457 error responses. |

## `updateBulkInventory`: `POST /v3/feeds`

- **V4:** `POST /v4/feeds`, operation `createFeed` (feeds). SDK: TS `client.feeds.createFeed` · Py `client.feeds.create_feed` · C# `client.Feeds.CreateFeed`
- **Kind:** feed; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-01](#bc-feed-01), [BC-FEED-07](#bc-feed-07), [BC-INV-06](inventory.md#bc-inv-06)

Global marketplace operationId for the inventory feed. The portal maps it to inventory.bulkUpdateInventory; see BC-INV-06.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | `feedType` | values: [feedType](#value-feedtype) |
| `shipNode` | **none** | [BC-FEED-07](#bc-feed-07) |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `file` | `file` | Same file bytes; always set contentType. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` | V4 returns 202. |
| `additionalAttributes` | **none** | Not returned. |
| `errors` | **none** | Submission errors are now RFC 9457 error responses. |

## `updateLagTimeBulk`: `POST /v3/feeds`

- **V4:** `POST /v4/feeds`, operation `createFeed` (feeds). SDK: TS `client.feeds.createFeed` · Py `client.feeds.create_feed` · C# `client.Feeds.CreateFeed`
- **Kind:** feed; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-01](#bc-feed-01), [BC-INV-07](inventory.md#bc-inv-07)

V3 sent a JSON or XML request body. Send the same bytes as the `file` with feedType=LAG_TIME and contentType `application/json; charset=UTF-8` or `text/xml; charset=UTF-8`. Walmart's portal mapping instead sends lag time as fulfillmentLag on inventory updates; see BC-INV-07.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | `feedType` | lagtime → LAG_TIME. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `lagTimeHeader` | `file` | The whole V3 body, serialized unchanged, is the file. |
| `lagTime[]` | `file` | The whole V3 body, serialized unchanged, is the file. |
| *(new)* | `contentType` | JSON or XML, matching the body. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` |  |

## `convertItemForWfs`: `POST /v3/feeds`

- **V4:** `POST /v4/feeds`, operation `createFeed` (feeds). SDK: TS `client.feeds.createFeed` · Py `client.feeds.create_feed` · C# `client.Feeds.CreateFeed`
- **Kind:** feed; **confidence:** medium
- **Behaviour changes to raise:** [BC-FEED-01](#bc-feed-01)

feedType OMNI_WFS → OMNI_WFS_CONVERT. Always set contentType.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `feedType` | `feedType` | OMNI_WFS → OMNI_WFS_CONVERT. |

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `file` | `file` | Same file bytes; always set contentType. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` | V4 returns 202. |
| `additionalAttributes` | **none** | Not returned. |
| `errors` | **none** | Submission errors are now RFC 9457 error responses. |

## Fields: feed-summary

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `feedId` | `feedId` |  |
| `feedType` | `feedType` | V4 returns V4 type names; translate before comparing with stored V3 names. |
| `feedStatus` | `processingStatus` | values: [feedStatus](#value-feedstatus) |
| `feedDate` | `createdAt` | epoch ms → ISO-8601 |
| `modifiedDtm` | `processingCompletedAt` | epoch ms → ISO-8601; confidence: low; Only set when processing finished; V4 also has processingStartedAt. |
| `itemsReceived` | `feedProcessingSummary.totalRecordCount` | Present only when DONE. |
| `itemsSucceeded` | `feedProcessingSummary.successCount` | Present only when DONE. |
| `itemsFailed` | `feedProcessingSummary.errorCount` | Present only when DONE. |
| `itemsProcessing` | **none** | [BC-FEED-03](#bc-feed-03); No progress counts while processing. |
| `feedSource` | **none** | [BC-FEED-03](#bc-feed-03) |
| `partnerId` | **none** | Implied by the token. |
| `batchId` | **none** | [BC-FEED-03](#bc-feed-03) |
| *(new)* | `resultFeedDocumentId` | New; see BC-FEED-02. |
| *(new)* | `feedProcessingSummary.warningCount` | New; present only when DONE. |
| *(new)* | `marketplaceId` | New: the market the feed was submitted to. |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: feedStatus

| V3 value | V4 value | Note |
|---|---|---|
| `RECEIVED` | `RECEIVED` | |
| `INPROGRESS` | `IN_PROGRESS` | |
| `PROCESSED` | `DONE` | |
| `ERROR` | `ERROR` | |

### Value: feedType

V3 feed types (some lower-case) → V4 createFeed feedType. A type mapped to none can't be submitted to V4: see BC-FEED-04.

| V3 value | V4 value | Note |
|---|---|---|
| `MP_ITEM` | **none** | None until confirmed: candidates ITEM_SETUP, ITEM_SETUP_FEED, LISTINGS_FEED. See BC-FEED-05. |
| `item` | **none** | Legacy V3 item spec 3.2; same candidates as MP_ITEM, and V4 may not accept 3.2 files at all. See BC-FEED-05. |
| `MP_MAINTENANCE` | `ITEM_MAINTENANCE` | confidence: medium; V4 also has WFS_ITEM_MAINTENANCE, and V3 calls MP_MAINTENANCE the 'WFS Maintenance spec'. Confirm for WFS items. |
| `MP_WFS_ITEM` | `WFS_ITEM_SETUP` | confidence: medium |
| `MP_ITEM_MATCH` | `ITEM_MATCH` | confidence: medium; WFS_ITEM_MATCH also exists; confirm for WFS items. |
| `OMNI_WFS` | `OMNI_WFS_CONVERT` | confidence: high; V3: 'Convert an existing item to WFS … feed type: OMNI_WFS'. OMNI_WFS_SETUP also exists (purpose undocumented). |
| `SKU_TEMPLATE_MAP` | `SKU_TEMPLATE_MAP` | |
| `RETIRE_ITEM` | `RETIRE_ITEM_FEED` | confidence: medium |
| `inventory` | `INVENTORY_FEED` | confidence: medium |
| `MP_INVENTORY` | `INVENTORY_FEED` | confidence: medium |
| `price` | **none** | Stays on V3 (portal). V4 PRICING_FEED exists but is not the documented replacement. |
| `PRICE_AND_PROMOTION` | **none** | Stays on V3 (portal). V4 PRICE_PROMO exists but is not the documented replacement. |
| `promo` | **none** | Stays on V3 (portal). |
| `lagtime` | `LAG_TIME` | confidence: medium |
| `OMNI_RICH_MEDIA` | **none** | Rich media stays on V3 (portal). V4 RICH_MEDIA exists but is not the documented replacement. |
| `SHIPPING_OVERRIDES` | **none** | |
| `FITMENT_ACES` | **none** | |
| `FITMENT_PIES` | **none** | |
| `CPT_SELLER_ELIGIBILITY` | **none** | |
| `RETURNS_OVERRIDES` | **none** | |
| `WALMART_FUNDED_INCENTIVES_ENROLLMENT` | **none** | |
| `INCENTIVE_ENROLLMENT` | **none** | |
| `PROGRAM_ACTIONS` | **none** | |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-FEED-01

**Feed document format is not specified for V4** — ℹ️ changed

- **V3:** Each feed type has a documented file schema (item spec 3.2/4.x, inventory 1.4/1.5, lag time…).
- **V4:** createFeed takes the file bytes (multipart; the SDK has no JSON variant); the spec says only "structure varies by feedType".
- **Impact:** The V3 files are assumed valid for the matching V4 types. Until confirmed, a feed may be rejected or partly processed.
- **Agent action:** Keep the V3 file builder unchanged and raise it as an open question for the user (and Walmart).

### BC-FEED-02

**Per-item feed results not available as JSON** — ⚠️ lossy

- **V3:** GET /v3/feeds/{id}?includeDetails=true returns per-item ingestionStatus and errors (paged).
- **V4:** getFeed returns counts and resultFeedDocumentId only when DONE. The spec says resultFeedDocumentId is to be used with GET /v4/feeds/{feed-id}/document, but describes that endpoint as downloading 'the raw feed document' with the original filename; the result document's format is undefined.
- **Impact:** Per-SKU error reporting and retry-only-failed-items logic lose their inputs until Walmart confirms what getFeedDocument returns.
- **Agent action:** Stop and raise it. Don't parse getFeedDocument output as item results without confirmation.

### BC-FEED-03

**Feed totals, progress and metadata dropped** — ⚠️ lossy

- **V3:** totalResults, feedSource, batchId, and live item counts (itemsProcessing etc.) on every status.
- **V4:** No totals, source or batch id; counts only once a feed is DONE.
- **Impact:** Progress displays, totals and grouping by batch break; reading counts before DONE hits null.
- **Agent action:** Raise it if the code reads these fields; null-guard the counts.

### BC-FEED-04

**Some V3 feed types stay on V3** — 🛑 blocking

- **V3:** SHIPPING_OVERRIDES, FITMENT_ACES, FITMENT_PIES, CPT_SELLER_ELIGIBILITY, RETURNS_OVERRIDES, WALMART_FUNDED_INCENTIVES_ENROLLMENT, INCENTIVE_ENROLLMENT, PROGRAM_ACTIONS (no V4 type); price, PRICE_AND_PROMOTION, promo, OMNI_RICH_MEDIA (V4 types exist but Walmart keeps these on V3).
- **V4:** No documented V4 route.
- **Impact:** These uploads keep running on V3 with a V3 token.
- **Agent action:** Keep the existing V3 call as it is and list it in the report as staying on V3. The SDK's V3 submitFeed sends the file part as 'fileName' while the V3 spec documents 'file', so don't switch a working raw call to it without testing.

### BC-FEED-05

**Item setup feed type is undetermined** — 🛑 blocking

- **V3:** MP_ITEM (and legacy item, spec 3.2).
- **V4:** Candidates ITEM_SETUP, ITEM_SETUP_FEED and LISTINGS_FEED, none described. ITEM_SETUP matches the family used for the other item types (ITEM_MAINTENANCE, ITEM_MATCH); ITEM_SETUP_FEED is the only one the getFeeds filter accepts; LISTINGS_FEED is the spec's own example.
- **Impact:** Submitting under the wrong type may be rejected or processed differently.
- **Agent action:** Stop and raise it. Don't pick a default.

### BC-FEED-06

**A failed feed carries no reason** — ⚠️ lossy

- **V3:** Feed-level ingestionErrors (DATA_ERROR, SYSTEM_ERROR, TIMEOUT_ERROR + code) on every feed status, even without includeDetails.
- **V4:** A feed in ERROR has no error field, no counts and no result document id.
- **Impact:** Alerting or logging on why a feed failed loses its input.
- **Agent action:** Raise it if the code reads ingestionErrors.

### BC-FEED-07

**Global single-node inventory feeds lose the shipNode parameter** — ⚠️ lossy

- **V3:** Global inventory feed takes a shipNode query parameter for single-node (spec 1.4) files.
- **V4:** createFeed has no ship-node parameter.
- **Impact:** A single-node feed may apply to a different (default) node.
- **Agent action:** Stop and raise it if the code sends shipNode.

