---
name: "walmart-v3-to-v4-migration"
description: "MANDATORY FIRST STEP when migrating code that calls the Walmart Marketplace V3 APIs to V4 — raw HTTP to `/v3/...` on marketplace.walmartapis.com, `POST /v3/token`, `WM_SEC.ACCESS_TOKEN` / `WM_SVC.NAME` / `WM_QOS.CORRELATION_ID` headers — in C#, Python, TypeScript or JavaScript. Also for questions such as 'what replaces this V3 call', 'which V3 calls have no V4 equivalent' or 'can this stay on V3'. Load it before reading the code to migrate: it opens the V3 → V4 migration guide that ships in this plugin, says which pages to read in which order, and hands off to the language's integrate skill and the planner for the V4 SDK code."
---

# Walmart Marketplace V3 → V4 migration

V3 has no SDK: V3 code is raw HTTP. V4 code goes through the V4 SDK this plugin ships (`walmart-apis` for TypeScript, `walmart_apis` for Python, `WalmartApIs` for C#). The SDK has **V4 operations only** — every call that stays on V3 keeps its raw-HTTP code, V3 token and V3 headers, side by side with the V4 client.

**Your job:** move endpoints and the API usage flow to V4. **Not your job:** changing what the application does. Where V4 cannot reproduce what the V3 code did, raise it with the user; don't work around it.

## Where the guide is

The migration guide is part of this plugin's business context. The plugin root is the directory holding `skills/`; from this skill's folder it is `../../..`.

```
<plugin-root>/business-rules/business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/
```

The path contains parentheses: quote it in a shell (`ls "<plugin-root>/business-rules/business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4"`). Below, `GUIDE/` stands for that folder.

## Read in this order — before the SDK map

1. **`GUIDE/index.md`**, whole. It holds the page list and the procedure (inventory → plan → migrate one workflow at a time → verify → report) and how to raise behaviour changes.
2. **`GUIDE/conventions.md`**, whole. Auth and tokens, hosts, headers, market (`x-o-tenant`), pagination, errors, retries, data types, async patterns, and SDK setup. It applies to every call.
3. **`GUIDE/finding-v3-calls.md`** to build the inventory of V3 calls in the codebase (search patterns per language, webhook receivers, pollers, stored V3 ids).
4. **The area page for each V3 call**, found by its path. Look the call up by method + path in that page's **Operation map**; every V3 operation is in exactly one area page or in `no-v4-equivalent.md`.

   | V3 call | Page |
   |---|---|
   | `POST /v3/token`, `GET /v3/token/detail` | `authorization.md` |
   | `/v3/orders/...` | `orders.md` |
   | `/v3/returns/...` | `orders.md` (return refunds) and `stay-on-v3.md` |
   | `/v3/items/...` (except `/v3/items/onhold`), `/v3/utilities/...` | `items.md` |
   | `/v3/inventory`, `/v3/inventories/...`, `/v3/lagtime`, `/v3/fulfillment/inventory`, `/v3/wfs/inventory` | `inventory.md` |
   | `/v3/feeds...` | `feeds.md`, plus the feed type's own area page (items, inventory, pricing, shipping settings) |
   | `/v3/price`, `/v3/promo`, `/v3/repricer...`, `/v3/cppreference` | `pricing.md` |
   | `/v3/reports/...`, `/v3/fulfillment/inventory-log` | `reports.md` |
   | `/v3/report/reconreport/...`, `/v3/report/payment/...`, `/v3/settings/entitymatchprofile` | `payments.md` |
   | `/v3/webhooks/...` | `notifications.md` |
   | `/v3/settings/shipping/...`, `/v3/settings/shippingprofile`, `/v3/settings/partnerprofile` | `shipping-settings.md` |
   | `/v3/shipping/...` (labels, multi-package, scan form, ship nodes) | `shipping-labels.md` |
   | `/v3/fulfillment/orders-fulfillments/...`, `/v3/fulfillment/return-orders` | `wfs-outbound.md` |
   | `/v3/fulfillment/inbound-*`, carrier, label and shipment calls, `/v3/items/onhold`, `/v3/report/wfs` | `wfs-inbound.md` |
   | any call sending `WM_MARKET` (Global Marketplace) | `global-marketplace.md` as well |
   | `/v3/advertising`, `/v3/growth`, `/v3/insights`, `/v3/seo`, `/v3/claims`, anything not found above | `no-v4-equivalent.md` |

5. **`GUIDE/no-v4-equivalent.md`** and **`GUIDE/behavior-changes.md`** to confirm what stays on V3 and to collect every behaviour change (BC id) that applies.

Read only the area pages the codebase's calls need. Then read `<plugin-root>/business-rules/rules.md`, `every-request.md` and the `operations/*.md` file for each V4 service in scope, as the integrate skill says.

## Classify every call

For each V3 call record: file and function, method and V3 path, the request fields it sets, the response fields the code reads, and the workflow it belongs to. Then classify it:

- **Migrate** — the area page maps it to a V4 operation and no behaviour change blocks it **for the fields and options this code uses**.
- **Blocked** — a 🛑 behaviour change applies to this code, or a ⚠️ lossy one touches a field or option this code sets or reads.
- **Stays on V3** — listed in `no-v4-equivalent.md`.

A behaviour change blocks a call only when its condition holds for this code. Check the condition against the fields the code actually sets and reads before keeping a call on V3: a call whose mapping is direct and whose code touches none of the affected fields is **Migrate**. Name the BC id for every Blocked call.

## Then write the V4 code with the SDK

1. Load the integrate skill for the project's language — `typescript-integrate-walmart-apis`, `python-integrate-walmart-apis` or `dotnet-integrate-walmart-apis` — and follow its plan-first workflow. It installs the SDK, has you load the getting-started skill and the SDK map, and starts the `walmart-apis-planner` agent.
2. **Tell the planner this is a V3 → V4 migration.** Pass it this skill's name (`walmart-v3-to-v4-migration`), the absolute `GUIDE/` path and your inventory. Its plan must carry the **V3 call inventory** table below, and its contract sheet covers only the calls classified Migrate.

   | File · function | V3 method + path | Guide page | Classification | V4 SDK method | BC ids | Notes (extra calls, changed ids, field conversions) |
   |---|---|---|---|---|---|---|

3. **Show the user the inventory, the classification and every applicable behaviour change (deduplicated by BC id) before editing code**, as `index.md` Step 2 says, and ask about the Blocked calls. Propose an order: client setup and auth first, then reads, then writes, one workflow at a time.
4. Take every V4 signature, request field, model and error type from the SDK map (`sdk-map.md`, `map/operations/*.md`), never from the guide or from memory. The guide gives the operation name and the field mapping; the map gives the contract.
5. Keep V3 and V4 side by side: the V3 token flow and V3 headers stay for every call that stays on V3; V4 calls use the SDK client (one per market) with no V3 headers. Delete V3 auth code only when nothing calls V3 any more.

## Report

End with what `index.md` asks for: calls migrated (V3 → V4 SDK method), calls blocked (with BC id and the question for the user), calls that stay on V3 (with the reason from `no-v4-equivalent.md`), and the behaviour changes the user must know about.
