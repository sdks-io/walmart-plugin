---
title: "Walmart V3 → V4: Prices, promotions and repricing"
---

# Prices, promotions and repricing: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

**Price and promotion writes stay on V3.** Walmart's V4 migration mapping lists price updates, repricer, incentives
and promotions as "stay on V3 / not in V4 yet". Leave every V3 price/promotion write (single-SKU and feeds) on V3,
including its V3 token and its V3 feed-status polling.

V4 adds **read** operations for prices, offers and competitive prices; see [new-in-v4.md](new-in-v4.md).
The V4 feed types `PRICING_FEED` and `PRICE_PROMO` exist in the spec, but they are not the documented replacement.
Don't switch to them without the user's decision.


### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `PUT /v3/price` <br>`updatePrice` | Walmart's V4 migration mapping keeps price updates on V3. | `createFeed`: feedType PRICING_FEED exists in V4, but the portal does not list it as the replacement and its document format is undefined. Don't use it without the user's decision. |
| `POST /v3/price` <br>`updateSyncPrice` | Price updates stay on V3 (portal mapping). | — |
| `POST /v3/feeds` <br>`priceBulkUploads` | Price feeds stay on V3 (portal mapping: price updates stay on V3). | — |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`POST /v3/feeds?feedType=PRICE_AND_PROMOTION` | Price and promotion feeds stay on V3. | — |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`priceAndPromotionBulkUploads` | Global operationId of the PRICE_AND_PROMOTION feed; stays on V3. | — |
| `PUT /v3/price` <br>`updatePromotionalPrices` | Promotions are not in V4 yet (portal mapping). | `createFeed`: feedType PRICE_PROMO exists but is not confirmed as the replacement. |
| `POST /v3/price` <br>`updateSyncPromotionalPrices` | Promotions are not in V4 yet. | — |
| `POST /v3/feeds` <br>`updateBulkPromotionalPrice` | Promotions are not in V4 yet. | — |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`priceBulkUploads` | Promotions are not in V4 yet. | — |
| `POST /v3/repricer/strategy` <br>`createStrategy` | No repricer API in V4. | — |
| `PUT /v3/repricer/strategy/{strategyCollectionId}` <br>`updateStrategy` | No repricer API in V4. | — |
| `DELETE /v3/repricer/strategy/{strategyCollectionId}` <br>`deleteStrategy` | No repricer API in V4. | — |
| `GET /v3/repricer/strategies` <br>`getStrategies` | No repricer API in V4. | — |
| `POST /v3/repricerFeeds` <br>`getRepricerFeed` | No repricer API in V4. | — |
| `POST /v3/cppreference` <br>`optCapProgramInPrice` | No CAP (competitive adjustment program) opt-in in V4. | — |
| `POST /v3/price/getPricingInsights` <br>`PricingInsights` | No synchronous pricing-insights call. | `createReport`: reportType PRICING_INSIGHTS (async, bulk).<br>`getCompetitivePricing`: Competitive price per SKU / item id; different fields. |
| `GET /v3/price/incentives` <br>`GET /v3/price/incentives` | No incentives read API. | `createReport`: reportType INCENTIVES / WALMART_FUNDED_INCENTIVES (async, bulk). |
| `PUT /v3/price/incentives/wfpreference` <br>`updateWalmartFundedIncentivesEnrollmentStatus` | No incentives enrollment API. | — |
| `POST /v3/feeds?feedType=WALMART_FUNDED_INCENTIVES_ENROLLMENT` <br>`walmartFundedIncentivesEnrollment` | Feed type WALMART_FUNDED_INCENTIVES_ENROLLMENT has no V4 equivalent. | — |
| `POST /v3/feeds?feedType=INCENTIVE_ENROLLMENT` <br>`reducedReferralFeeIncentivesEnrollment` | Feed type INCENTIVE_ENROLLMENT has no V4 equivalent. | — |
| `GET /v3/price/incentives` <br>`getAllIncentives` | Global marketplace incentives read; no V4 equivalent. | — |
| `GET /v3/promo/sku/{sku}` <br>`getPromotionalPrices` | No promotional-price read per SKU. | `createReport`: reportType PROMO (async, all SKUs). |

