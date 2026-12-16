# Feeds

## `GET /v4/feeds` (`getFeeds`)

- **loud**, auth/-: The token lacks the feeds read scope → outcome not stated. **Do:** Request the seller-api:feeds:read scope for the token used to read feeds. Also: `getFeed`, `getFeedDocument`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `getFeeds.2`)*
- **silent**, state/values: The feed is not DONE (RECEIVED, IN_PROGRESS or ERROR) → feedProcessingSummary and resultFeedDocumentId are absent, and an ERROR feed carries no error reason. **Do:** Null-guard feedProcessingSummary and resultFeedDocumentId and read them only when processingStatus is DONE. Also: `getFeed`. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `getFeed.1`)*
- **silent**, -/lists: Feeds were submitted through the V3 API → They are not in the V4 feed list. **Do:** Keep the V3 feed list call for feeds submitted on V3 and merge its results with getFeeds. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `getFeeds.1`)*

## `POST /v4/feeds` (`createFeed`)

- **loud**, -/errors: contentType is omitted and the file part's Content-Type is application/octet-stream → outcome not stated. **Do:** Always send contentType as application/json, text/xml or text/tab-separated-values with charset UTF-8 so the server never infers application/octet-stream. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `createFeed.3`)*
- **loud**, auth/-: The token lacks the feeds write scope → outcome not stated. **Do:** Request the seller-api:feeds:write scope for the token used to submit or cancel feeds. Also: `cancelFeed`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `createFeed.4`)*
- **silent**, -/side-effects: A feed is submitted → 202 The feed is accepted and processed asynchronously. **Do:** Store the returned feedId and poll getFeed until processingStatus is DONE or ERROR. Also: `getFeed`. *(spec `spec/walmart-apis.json`; docs `content/(items-and-inventory)/listings/bulk-operations.mdx`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `createFeed.1`)*
- **silent**, -/values: contentType is not sent → The content type is inferred from the file part's Content-Type header. **Do:** Always send contentType matching the file bytes. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `createFeed.2`)*

## `GET /v4/feeds/{feed-id}` (`getFeed`)

- **loud**, auth/-: The token lacks the feeds read scope → outcome not stated. **Do:** Request the seller-api:feeds:read scope for the token used to read feeds. Also: `getFeeds`, `getFeedDocument`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `getFeeds.2`)*
- **silent**, -/side-effects: A feed is submitted → 202 The feed is accepted and processed asynchronously. **Do:** Store the returned feedId and poll getFeed until processingStatus is DONE or ERROR. Also: `createFeed`. *(spec `spec/walmart-apis.json`; docs `content/(items-and-inventory)/listings/bulk-operations.mdx`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `createFeed.1`)*
- **silent**, state/values: The feed is not DONE (RECEIVED, IN_PROGRESS or ERROR) → feedProcessingSummary and resultFeedDocumentId are absent, and an ERROR feed carries no error reason. **Do:** Null-guard feedProcessingSummary and resultFeedDocumentId and read them only when processingStatus is DONE. Also: `getFeeds`. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md`; `getFeed.1`)*

## `DELETE /v4/feeds/{feed-id}` (`cancelFeed`)

- **loud**, account-config/-: A seller calls cancelFeed → outcome not stated. **Do:** Do not rely on cancelFeed; let a submitted feed finish and correct it with a new feed. *(spec `spec/walmart-apis.json`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md`; `cancelFeed.1`)*
- **loud**, state/-: The feed has already reached DONE or ERROR → outcome not stated. **Do:** Cancel a feed only while its processingStatus is RECEIVED or IN_PROGRESS. *(spec `spec/walmart-apis.json`; `cancelFeed.2`)*
- **loud**, auth/-: The token lacks the feeds write scope → outcome not stated. **Do:** Request the seller-api:feeds:write scope for the token used to submit or cancel feeds. Also: `createFeed`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `createFeed.4`)*

## `GET /v4/feeds/{feed-id}/document` (`getFeedDocument`)

- **loud**, auth/-: The authenticated seller does not own the feed → outcome not stated. **Do:** Request feed documents only for feed IDs your own seller account submitted. *(spec `spec/walmart-apis.json`; `getFeedDocument.1`)*
- **loud**, auth/-: The token lacks the feeds read scope → outcome not stated. **Do:** Request the seller-api:feeds:read scope for the token used to read feeds. Also: `getFeeds`, `getFeed`. *(docs `content/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md`; `getFeeds.2`)*
