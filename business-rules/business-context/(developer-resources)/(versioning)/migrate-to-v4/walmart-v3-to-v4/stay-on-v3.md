---
title: "Walmart V3 → V4: Returns and other V3 areas that stay on V3"
---

# Returns and other V3 areas that stay on V3: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Returns reading and overrides, and whole V3 API areas with no V4 counterpart. See [no-v4-equivalent.md](no-v4-equivalent.md) for the full list.


### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/returns` <br>`getReturns` | Reading returns stays on V3 (portal mapping). | — |
| `GET /v3/returns` <br>`GetReturns` | Global operationId; reading returns stays on V3. | — |
| `GET /v3/returns/cursor` <br>`returnOrderCursor` | Global returns cursor; stays on V3. | — |
| `POST /v3/returns/{returnOrderId}/refund` <br>`RefundRequest` | Global return refund; see BC-ORD-18 for the partial V4 route. | — |
| `POST /v3/feeds` <br>`bulkItemOverrideFeed` | No RETURNS_OVERRIDES feed type in V4. | — |

