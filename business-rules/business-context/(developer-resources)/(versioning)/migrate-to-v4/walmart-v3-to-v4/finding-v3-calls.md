---
title: "Walmart V3 → V4: Finding V3 calls in a codebase"
---

# Finding V3 calls in a codebase

V3 has no SDK, so V3 code is raw HTTP. Codebases usually wrap it in a small client class. Find **every** call before changing anything, then build the inventory described in [index.md](index.md#step-1-inventory).

## Signals that identify V3 code

Search for these strings (case-insensitive). Any one of them marks V3 code:

| Signal | Search for |
|---|---|
| V3 hosts | `marketplace.walmartapis.com`, `sandbox.walmartapis.com` |
| V3 paths | `/v3/` (including path fragments built from constants such as `"v3"` + `"/orders"`), and `/v1/settings/` (tax forms) |
| V3 auth header | `WM_SEC.ACCESS_TOKEN` |
| Other V3 headers | `WM_SVC.NAME`, `WM_QOS.CORRELATION_ID`, `WM_CONSUMER.CHANNEL.TYPE`, `WM_MARKET`, `WM_GLOBAL_VERSION`, `WM_PARTNER_ID`, `WM_SANDBOX` |
| V3 token call | `/v3/token`, `grant_type=client_credentials` posted with Basic auth |
| V3 feed types | `feedType=` with `MP_ITEM`, `MP_MAINTENANCE`, `MP_WFS_ITEM`, `inventory`, `price`, `lagtime`, `PRICE_AND_PROMOTION`, `OMNI_WFS`, … |
| V3 payload markers | `orderLines.orderLine`, `orderLineStatuses`, `MPItemFeedHeader`, `ItemResponse`, `elements.order`, `nextCursor` |

URLs are often assembled from config. Also check configuration files (`appsettings*.json`, `application*.yml|properties`, `.env*`, `config/*.ts|py`) for the base URL and header names.

## Per language

### C#

- HTTP: `HttpClient`, `IHttpClientFactory`, `RestSharp` (`RestClient`, `RestRequest`), `Flurl`, Refit interfaces (`[Get("/v3/…")]`).
- Headers: `DefaultRequestHeaders.Add("WM_SEC.ACCESS_TOKEN", …)`, `request.Headers.Add(...)`, `AddHeader(...)`.
- JSON models: classes with `[JsonPropertyName("purchaseOrderId")]` / `[JsonProperty(...)]`; XML models: `[XmlRoot]`, `XmlSerializer` (V3 XML responses; V4 is JSON only).
- DI: look for typed clients registered with `services.AddHttpClient<…>()`.

### Python

- HTTP: `requests` (`requests.get/post`, `Session`), `httpx`, `aiohttp`, `urllib3`, `urllib.request`.
- Headers: dict literals with `"WM_SEC.ACCESS_TOKEN"`, `session.headers.update(...)`.
- Models: `dict` access (`resp.json()["list"]["elements"]["order"]`), `pydantic` models, `dataclasses`; XML via `xml.etree` / `lxml`.

### TypeScript / JavaScript

- HTTP: `fetch`, `axios` (`axios.create({ baseURL })`, interceptors that add headers), `got`, `node-fetch`, `superagent`.
- Headers: `headers: { 'WM_SEC.ACCESS_TOKEN': … }`, axios `defaults.headers`, interceptors.
- Models: TypeScript interfaces/types named after V3 payloads; `zod` schemas; XML via `xml2js` / `fast-xml-parser`.

## Also find

- **Webhook receivers** (HTTP endpoints Walmart calls). They depend on V3 event payloads and must not be changed ([notifications.md](notifications.md)).
- **Pollers and schedulers** (cron jobs, queue consumers) that call order, feed or report endpoints. They are where the async and filter changes bite ([orders.md](orders.md) BC-ORD-01, [feeds.md](feeds.md)).
- **Stored identifiers**: database columns holding V3 ids that V4 replaces (taxonomy ids, report request ids, report schedule ids, label tracking numbers without a shipmentId, inbound order ids).
- **Tests and fixtures** with recorded V3 responses. They need V4 fixtures.
