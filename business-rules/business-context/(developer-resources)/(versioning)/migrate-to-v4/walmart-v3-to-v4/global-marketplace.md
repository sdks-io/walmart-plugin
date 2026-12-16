---
title: "Walmart V3 → V4: Global Marketplace (cross-border) codebases"
---

# Global Marketplace codebases

Use this page when the V3 code calls Walmart's **Global Marketplace** (cross-border sellers). You can recognize it by the `WM_MARKET` and `WM_GLOBAL_VERSION` headers on V3 calls. Read [conventions.md](conventions.md) first.

## What changes

| | V3 Global | V4 |
|---|---|---|
| Market selection | `WM_MARKET` header on every call (plus `WM_GLOBAL_VERSION`) | One market per **token**: send `x-o-tenant` on the token request. Operations that take `marketplaceIds` (listings, catalog, uploads, inbound eligibility) must name the same market. |
| Several markets | One token, a different `WM_MARKET` per call | One token (and one SDK client) **per market**. Cache tokens per tenant. |
| Discovering markets | n/a | `sellers.getMarketplaceParticipations` lists the markets the seller is active in. |
| Market ids | `WM_MARKET` values | The V4 spec only documents `WALMART_US`; it links a marketplace-ID list it doesn't include. **Don't invent ids for other markets: raise it.** |

Steps:
1. Remove `WM_MARKET` and `WM_GLOBAL_VERSION` from V4 calls.
2. Map each `WM_MARKET` value the code uses to a V4 tenant / marketplace id. If the value isn't documented, stop and raise it (BC-GLB-01 below).
3. Restructure token handling so each market has its own token and client.

## Field mapping for global operations

The domain pages map fields from the **US** V3 specs. For most shared operations, the global V3 shapes have the same field names. The operations below have **structurally different** request or response schemas in the global V3 spec. When migrating them, read the V3 field names from the codebase (or the global V3 spec), match them to the US field rows by meaning, and mark any field you can't match confidently with `TODO(v4-migration)` in the report.

| V3 call | V3 API | Differs in |
|---|---|---|
| `PUT /v3/advertising/sem/campaigns/{campaignId}` | `advertising` | request |
| `POST /v3/advertising/sem/campaigns` | `advertising` | request |
| `POST /v3/growth/assortment/recommendations` | `assortment_recommendations` | response |
| `PUT /v3/growth/assortment/recommendations/rejections` | `assortment_recommendations` | request |
| `POST /v3/items/dispute/duplicates/status` | `disputes` | request and response |
| `POST /v3/items/dispute/duplicates/contest` | `disputes` | request and response |
| `GET /v3/feeds` | `feeds` | response |
| `GET /v3/feeds/{feedId}` | `feeds` | response |
| `GET /v3/insights/sellerIncentives` | `insights` | response |
| `GET /v3/inventory` | `inventory` | response |
| `PUT /v3/inventory` | `inventory` | request and response |
| `POST /v3/feeds` | `inventory` | request and response |
| `POST /v3/feeds` | `lagtime` | request and response |
| `GET /v3/lagtime` | `lagtime` | response |
| `GET /v3/reports/reportRequests` | `on_request_reports` | response |
| `POST /v3/reports/reportRequests` | `on_request_reports` | response |
| `GET /v3/reports/reportRequests/{requestId}` | `on_request_reports` | response |
| `GET /v3/reports/downloadReport` | `on_request_reports` | response |
| `GET /v3/reports/schedules` | `on_request_reports` | response |
| `GET /v3/reports/schedules/{scheduleId}` | `on_request_reports` | response |
| `PUT /v3/reports/schedules/{scheduleId}` | `on_request_reports` | response |
| `PUT /v3/repricer/strategy/{strategyCollectionId}` | `price` | request |
| `POST /v3/price` | `price` | request and response |
| `POST /v3/repricerFeeds` | `price` | request |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` | `price` | request |
| `POST /v3/feeds?feedType=WALMART_FUNDED_INCENTIVES_ENROLLMENT` | `price` | request |
| `POST /v3/feeds?feedType=INCENTIVE_ENROLLMENT` | `price` | request |
| `GET /v3/price/incentives` | `price` | response |
| `POST /v3/price` | `promotion` | request and response |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` | `promotion` | request and response |
| `GET /v3/promo/sku/{sku}` | `promotion` | response |
| `POST /v3/returns/{returnOrderId}/refund` | `returns` | request and response |
| `GET /v3/returns` | `returns` | response |
| `POST /v3/shipping/labels` | `ship_with_walmart` | request and response |
| `POST /v3/shipping/labels/shipping-estimates` | `ship_with_walmart` | response |
| `GET /v3/shipping/labels/purchase-orders/{purchaseOrderId}` | `ship_with_walmart` | response |
| `GET /v3/shipping/labels/carriers` | `ship_with_walmart` | response |
| `DELETE /v3/shipping/labels/carriers/{carrierShortName}/trackings/{trackingNo}` | `ship_with_walmart` | response |
| `GET /v3/shipping/labels/carriers/{carrierShortName}/package-types` | `ship_with_walmart` | response |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/fulfillmentcenter` | `simplified_shipping_settings` | request and response |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/account` | `simplified_shipping_settings` | request and response |
| `POST /v3/settings/shipping/simplifiedshippingsettings/account` | `simplified_shipping_settings` | request and response |
| `POST /v3/feeds` | `simplified_shipping_settings` | request |
| `GET /v3/settings/shipping/simplifiedshippingsettings` | `simplified_shipping_settings` | response |

Operations that exist only in the global V3 spec are covered on the domain pages: `inventory:updateBulkInventory` and `price:priceAndPromotionBulkUploads` (feeds), `ship_with_walmart:createLabelMPS`, `price:getAllIncentives`, and the global returns operations (`GetReturns`, `RefundRequest`, `returnOrderCursor`) are in [no-v4-equivalent.md](no-v4-equivalent.md).

## Behaviour changes

### BC-GLB-01

**Market ids for non-US markets are not documented** — 🛑 blocking

- **V3:** `WM_MARKET` selects the market per call.
- **V4:** The market is bound to the token (`x-o-tenant`) and `marketplaceIds`; only `WALMART_US` is documented.
- **Impact:** Cross-border calls can't be pointed at the right market without the official id list.
- **Agent action:** Stop and raise it for every non-US market the code uses.

### BC-GLB-02

**One token per market** — ℹ️ changed

- **V3:** One token for every market.
- **V4:** A token is issued for one market; `MARKETPLACE_AMBIGUOUS` is returned if none is chosen.
- **Impact:** Token caching, client construction and concurrency change.
- **Agent action:** Raise it as informational; key token caches and SDK clients by market.
