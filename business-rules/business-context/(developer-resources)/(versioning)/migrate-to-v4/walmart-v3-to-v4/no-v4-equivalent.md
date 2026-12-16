---
title: "Walmart V3 → V4: V3 calls that stay on V3"
---

# V3 calls with no V4 equivalent (stay on V3)

Walmart's policy: **if V4 doesn't offer a capability yet, keep using V3 for it.** V3 and V4 run side by side.

For every call listed here:

1. **Leave it on V3.** Keep its V3 host, `WM_SEC.ACCESS_TOKEN` header and V3 token flow ([authorization.md](authorization.md)).
2. **Keep calling it over raw HTTP.** The V4 SDK has V4 operations only; it has no V3 operations and no V3 token option.
3. **Record it in the migration report** as "stays on V3", with the reason below. If the codebase relied on it as part of a flow you migrated, raise it as a behaviour change.
4. Never point it at a "closest V4 capability" unless the user approves; those are listed for information, not as replacements.

## Individual operations

| V3 call | Area page | Why | Closest V4 capability (not a drop-in) |
|---|---|---|---|
| `POST /v3/fulfillment/return-orders/{orderId}/cancel` <br>`_supplement_live_docs:cancelReturnFulfillment` | [wfs-outbound.md](wfs-outbound.md) | MCS customer return orders are not in V4. | — |
| `POST /v3/fulfillment/return-orders` <br>`_supplement_live_docs:createReturnFulfillment` | [wfs-outbound.md](wfs-outbound.md) | MCS customer return orders are not in V4. | — |
| `GET /v3/settings/shipping/account` <br>`_supplement_live_docs:getAccountLevelSettings` | [shipping-settings.md](shipping-settings.md) | No account-level shipping settings in V4 (also its POST/PUT siblings). | — |
| `GET /v3/items/gtin-exemption/status` <br>`_supplement_live_docs:getGtinExemption` | [items.md](items.md) | No GTIN-exemption API. | — |
| `GET /v3/report/wfs/inventoryReconciliationReport` <br>`_supplement_live_docs:getInventoryReconciliationReport` | [wfs-inbound.md](wfs-inbound.md) | No WFS inventory reconciliation endpoint in V4. | `createReport`: reportType INVENTORY_RECON (unconfirmed equivalence). |
| `GET /v3/fulfillment/orders-fulfillments/channel-details` <br>`_supplement_live_docs:getMcsSellerOrderChannelIds` | [wfs-outbound.md](wfs-outbound.md) | MCS sales-channel onboarding is not in V4. | — |
| `GET /v3/fulfillment/return-orders` <br>`_supplement_live_docs:getReturnOrdersStatus` | [wfs-outbound.md](wfs-outbound.md) | MCS customer return orders are not in V4. | — |
| `POST /v3/fulfillment/orders-fulfillments/channel-details` <br>`_supplement_live_docs:mcsSellerOnboarding` | [wfs-outbound.md](wfs-outbound.md) | MCS sales-channel onboarding is not in V4. | — |
| `PUT /v3/fulfillment/orders-fulfillments/channel-details` <br>`_supplement_live_docs:updateMcsSellerOnboarding` | [wfs-outbound.md](wfs-outbound.md) | MCS sales-channel onboarding is not in V4. | — |
| `GET /v3/token/detail` <br>`authorization:getTokenDetail` | [authorization.md](authorization.md) | No token introspection in V4; scopes are fixed at grant time and returned in the token response. | — |
| `GET /v3/feeds/{feedId}/errorReport` <br>`feeds:getFeedErrorReport` | [feeds.md](feeds.md) | V3 serves this only for FITMENT_ACES / FITMENT_PIES feeds, and V4 has no fitment feed types. | `createReport`: reportType FITMENT_ACES_COVERAGE / FITMENT_MISSING_ATTR report on fitment data, not on a feed. |
| `DELETE /v3/fulfillment/carrier-rate-quote/{shipmentId}` <br>`fulfillment:voidCarrierRateQuote` | [wfs-inbound.md](wfs-inbound.md) | V4 transportation quotes expose quote.voidableUntil but there is no void operation; whether cancelInboundPlan voids carrier charges is undocumented. Keep the V3 call and raise it; don't substitute plan cancellation. | — |
| `POST /v3/items/onhold/search` <br>`fulfillment:wercsFeedback` | [wfs-inbound.md](wfs-inbound.md) | No hazmat on-hold search in V4 (listItemComplianceDetails returns tax data, not hazmat holds). | — |
| `GET /v3/items/count` <br>`items:getCountByStatus` | [items.md](items.md) | No count-by-status endpoint. | `searchListingsItems`: numberOfResults with a publishedStatus/lifecycleStatus filter gives the same count, one query per status. |
| `POST /v3/items/associations` <br>`items:getItemAssociations` | [items.md](items.md) | No V4 operation returns shipping-template / ship-node associations per item. | — |
| `GET /v3/items/groups/count` <br>`items:getVariantCount` | [items.md](items.md) | No variant-group count endpoint. | — |
| `GET /v3/lagtime` <br>`lagtime:getLagTime` | [inventory.md](inventory.md) | No V4 read returns fulfillment lag time. | `createReport`: reportType LAGTIME (async, all SKUs). |
| `GET /v3/webhooks/eventTypes` <br>`notifications:getEventTypes` | [notifications.md](notifications.md) | No event-type catalogue in V4; notification-type is a delivery channel. | — |
| `GET /v3/report/payment/performance` <br>`payment_reports:getPartnerPerformance` | [payments.md](payments.md) | No performance report in this API in V4. | — |
| `GET /v3/report/payment/statement` <br>`payment_reports:getPartnerStatement` | [payments.md](payments.md) | No payment statement report in the V4 spec. | `listSettlementDetails`: Walmart's draft portal mapping lists this, marked 'to be confirmed'. |
| `GET /v1/settings/downloadtaxformprofile` <br>`payments:downloadTaxForm` | [payments.md](payments.md) | No tax-form API in V4. | — |
| `GET /v3/settings/entitymatchprofile` <br>`payments:getEntityMatch` | [payments.md](payments.md) | No entity-match profile API in V4. | — |
| `GET /v1/settings/gettaxformprofile` <br>`payments:getTaxForms` | [payments.md](payments.md) | No tax-form API in V4. | `getAnnualStatementOpts`: Annual statement opt-in only; not tax forms. |
| `GET /v3/price/incentives` <br>`price:GET /v3/price/incentives` | [pricing.md](pricing.md) | No incentives read API. | `createReport`: reportType INCENTIVES / WALMART_FUNDED_INCENTIVES (async, bulk). |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`price:POST /v3/feeds?feedType=PRICE_AND_PROMOTION` | [pricing.md](pricing.md) | Price and promotion feeds stay on V3. | — |
| `POST /v3/price/getPricingInsights` <br>`price:PricingInsights` | [pricing.md](pricing.md) | No synchronous pricing-insights call. | `createReport`: reportType PRICING_INSIGHTS (async, bulk).<br>`getCompetitivePricing`: Competitive price per SKU / item id; different fields. |
| `POST /v3/repricer/strategy` <br>`price:createStrategy` | [pricing.md](pricing.md) | No repricer API in V4. | — |
| `DELETE /v3/repricer/strategy/{strategyCollectionId}` <br>`price:deleteStrategy` | [pricing.md](pricing.md) | No repricer API in V4. | — |
| `GET /v3/price/incentives` <br>`price:getAllIncentives` | [pricing.md](pricing.md) | Global marketplace incentives read; no V4 equivalent. | — |
| `POST /v3/repricerFeeds` <br>`price:getRepricerFeed` | [pricing.md](pricing.md) | No repricer API in V4. | — |
| `GET /v3/repricer/strategies` <br>`price:getStrategies` | [pricing.md](pricing.md) | No repricer API in V4. | — |
| `POST /v3/cppreference` <br>`price:optCapProgramInPrice` | [pricing.md](pricing.md) | No CAP (competitive adjustment program) opt-in in V4. | — |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`price:priceAndPromotionBulkUploads` | [pricing.md](pricing.md) | Global operationId of the PRICE_AND_PROMOTION feed; stays on V3. | — |
| `POST /v3/feeds` <br>`price:priceBulkUploads` | [pricing.md](pricing.md) | Price feeds stay on V3 (portal mapping: price updates stay on V3). | — |
| `POST /v3/feeds?feedType=INCENTIVE_ENROLLMENT` <br>`price:reducedReferralFeeIncentivesEnrollment` | [pricing.md](pricing.md) | Feed type INCENTIVE_ENROLLMENT has no V4 equivalent. | — |
| `PUT /v3/price` <br>`price:updatePrice` | [pricing.md](pricing.md) | Walmart's V4 migration mapping keeps price updates on V3. | `createFeed`: feedType PRICING_FEED exists in V4, but the portal does not list it as the replacement and its document format is undefined. Don't use it without the user's decision. |
| `PUT /v3/repricer/strategy/{strategyCollectionId}` <br>`price:updateStrategy` | [pricing.md](pricing.md) | No repricer API in V4. | — |
| `POST /v3/price` <br>`price:updateSyncPrice` | [pricing.md](pricing.md) | Price updates stay on V3 (portal mapping). | — |
| `PUT /v3/price/incentives/wfpreference` <br>`price:updateWalmartFundedIncentivesEnrollmentStatus` | [pricing.md](pricing.md) | No incentives enrollment API. | — |
| `POST /v3/feeds?feedType=WALMART_FUNDED_INCENTIVES_ENROLLMENT` <br>`price:walmartFundedIncentivesEnrollment` | [pricing.md](pricing.md) | Feed type WALMART_FUNDED_INCENTIVES_ENROLLMENT has no V4 equivalent. | — |
| `GET /v3/promo/sku/{sku}` <br>`promotion:getPromotionalPrices` | [pricing.md](pricing.md) | No promotional-price read per SKU. | `createReport`: reportType PROMO (async, all SKUs). |
| `POST /v3/feeds?feedType=PRICE_AND_PROMOTION` <br>`promotion:priceBulkUploads` | [pricing.md](pricing.md) | Promotions are not in V4 yet. | — |
| `POST /v3/feeds` <br>`promotion:updateBulkPromotionalPrice` | [pricing.md](pricing.md) | Promotions are not in V4 yet. | — |
| `PUT /v3/price` <br>`promotion:updatePromotionalPrices` | [pricing.md](pricing.md) | Promotions are not in V4 yet (portal mapping). | `createFeed`: feedType PRICE_PROMO exists but is not confirmed as the replacement. |
| `POST /v3/price` <br>`promotion:updateSyncPromotionalPrices` | [pricing.md](pricing.md) | Promotions are not in V4 yet. | — |
| `GET /v3/returns` <br>`returns:GetReturns` | [stay-on-v3.md](stay-on-v3.md) | Global operationId; reading returns stays on V3. | — |
| `POST /v3/returns/{returnOrderId}/refund` <br>`returns:RefundRequest` | [stay-on-v3.md](stay-on-v3.md) | Global return refund; see BC-ORD-18 for the partial V4 route. | — |
| `POST /v3/feeds` <br>`returns:bulkItemOverrideFeed` | [stay-on-v3.md](stay-on-v3.md) | No RETURNS_OVERRIDES feed type in V4. | — |
| `GET /v3/returns` <br>`returns:getReturns` | [stay-on-v3.md](stay-on-v3.md) | Reading returns stays on V3 (portal mapping). | — |
| `GET /v3/returns/cursor` <br>`returns:returnOrderCursor` | [stay-on-v3.md](stay-on-v3.md) | Global returns cursor; stays on V3. | — |
| `GET /v3/items/assets` <br>`richMedia:getAllAssets` | [items.md](items.md) | Rich media is not in V4 yet. | — |
| `POST /v3/feeds?feedType=OMNI_RICH_MEDIA` <br>`richMedia:richMediaOperation` | [items.md](items.md) | Rich media is not in V4 yet (portal mapping); keep the V3 OMNI_RICH_MEDIA feed. | — |
| `POST /v3/settings/shipping/3plshipnodes` <br>`settings:associate3PFulfillmentCenter` | [shipping-settings.md](shipping-settings.md) | No 3PL association API in V4. | — |
| `GET /v3/settings/shipping/3plproviders` <br>`settings:get3PFulfillmentProviders` | [shipping-settings.md](shipping-settings.md) | No 3PL provider list in V4. | — |
| `GET /v3/settings/shipping/carriers` <br>`settings:getCarrierMethods` | [shipping-settings.md](shipping-settings.md) | No carrier-method list in V4. | — |
| `GET /v3/settings/shipping/shipnodes/coverage` <br>`settings:getCoverageForFulfillmentCenters` | [shipping-settings.md](shipping-settings.md) | No ship-node coverage API in V4. | — |
| `GET /v3/settings/shippingprofile` <br>`settings:getShippingConfigurations` | [shipping-settings.md](shipping-settings.md) | No shipping-profile read in V4. | — |
| `GET /v3/settings/shipping/templates/activationStatus` <br>`settings:getShippingTemplateActivationStatus` | [shipping-settings.md](shipping-settings.md) | No template activation-status read in V4. | — |
| `POST /v3/shipping/multi-package/labels` <br>`ship_with_walmart:createLabelMPS` | [shipping-labels.md](shipping-labels.md) | Multi-package labels stay on V3 (portal mapping). | — |
| `GET /v3/shipping/labels/carriers/{carrierShortName}/package-types` <br>`ship_with_walmart:getCarrierPackageTypes` | [shipping-labels.md](shipping-labels.md) | No package-type list in V4. | — |
| `GET /v3/shipping/labels/carriers` <br>`ship_with_walmart:getCarriers` | [shipping-labels.md](shipping-labels.md) | No carrier list in V4; carriers come back per rate. | — |
| `GET /v3/shipping/labels/purchase-orders/{purchaseOrderId}` <br>`ship_with_walmart:getLabel` | [shipping-labels.md](shipping-labels.md) | Label lookup by purchase order stays on V3 (portal mapping). | — |
| `GET /v3/shipping/scan-form` <br>`ship_with_walmart:getScanFormByManifestId` | [shipping-labels.md](shipping-labels.md) | Scan forms stay on V3. | — |
| `GET /v3/shipping/ship-nodes/{shipNodeId}/ship-on-date` <br>`ship_with_walmart:getShipOnDate` | [shipping-labels.md](shipping-labels.md) | No ship-on-date API in V4. | — |
| `POST /v3/shipping/scan-form` <br>`ship_with_walmart:scanForm` | [shipping-labels.md](shipping-labels.md) | Scan forms stay on V3. Walmart still has to confirm that V3 scan forms accept labels bought through V4. | `createReport`: reportType SWW_EOD_SCAN_FORMS (a report, not a scan form). |
| `POST /v3/feeds` <br>`simplified_shipping_settings:bulkMigrateOffersForSimplifiedShippingSettings` | [shipping-settings.md](shipping-settings.md) | Not in V4 yet. | — |
| `POST /v3/settings/shipping/simplifiedshippingsettings/account` <br>`simplified_shipping_settings:createSimplifiedShippingSettings` | [shipping-settings.md](shipping-settings.md) | Not in V4 yet. | — |
| `GET /v3/settings/shipping/simplifiedshippingsettings` <br>`simplified_shipping_settings:getSimplifiedShippingSettings` | [shipping-settings.md](shipping-settings.md) | Simplified shipping settings are not in V4 yet. | — |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/fulfillmentcenter` <br>`simplified_shipping_settings:updateFCLevelSimplifiedShippingSettings` | [shipping-settings.md](shipping-settings.md) | Not in V4 yet. | — |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/account` <br>`simplified_shipping_settings:updateSimplifiedShippingSettings` | [shipping-settings.md](shipping-settings.md) | Not in V4 yet. | — |
| `GET /v3/utilities/apiStatus` <br>`utilities:getApiPlatformStatus` | [items.md](items.md) | No API status endpoint. | — |

## Whole V3 APIs with no V4 counterpart

Every operation in these V3 APIs stays on V3.

### `advertising`

Advertising (Sponsored Search / SEM) is not in V4 yet.

| V3 call |
|---|
| `DELETE /v3/advertising/sem/campaigns/{campaignId}` |
| `GET /v3/advertising/sem/campaigns/{campaignId}` |
| `GET /v3/advertising/sem/item-issues/issue-types` |
| `GET /v3/advertising/sem/items/recommendations` |
| `GET /v3/advertising/wsr/attribution/tag-templates/{templateType}` |
| `POST /v3/advertising/sem/billing-history` |
| `POST /v3/advertising/sem/campaigns` |
| `POST /v3/advertising/sem/campaigns/performance-summary` |
| `POST /v3/advertising/sem/campaigns/recommendations/search` |
| `POST /v3/advertising/sem/campaigns/{campaignId}/item-level-summary` |
| `POST /v3/advertising/sem/item-issues/search` |
| `POST /v3/advertising/sem/items/eligibility` |
| `POST /v3/advertising/wsr/attribution/item-report` |
| `POST /v3/advertising/wsr/attribution/performance-report` |
| `PUT /v3/advertising/sem/campaigns/{campaignId}` |
| `PUT /v3/advertising/sem/campaigns/{campaignId}/stop` |

### `assortment_recommendations`

Not in V4 yet. The ASSORTMENT_RECOMMENDATIONS report type exists in both versions.

| V3 call |
|---|
| `GET /v3/growth/assortment/recommendations/trends` |
| `GET /v3/growth/assortment/recommendations/variants` |
| `POST /v3/growth/assortment/recommendations` |
| `POST /v3/growth/assortment/recommendations/categorization/counts` |
| `PUT /v3/growth/assortment/recommendations/rejections` |

### `claims`

Shipment-protection claims are not in V4 yet.

| V3 call |
|---|
| `GET /v3/claims/shipment-protection` |
| `GET /v3/claims/shipment-protection/claim/{claimNumber}` |
| `GET /v3/claims/shipment-protection/claim/{claimNumber}/history` |
| `PATCH /v3/claims/shipment-protection/claim/{claimNumber}` |
| `POST /v3/claims/shipment-protection/claim` |
| `POST /v3/claims/shipment-protection/claim/{claimNumber}/documents` |

### `disputes`

Duplicate-item disputes are not in V4. Walmart's draft mapping points to outbound-payments.checkDisputeEligibility, which the V4 spec says always returns 501.

| V3 call |
|---|
| `POST /v3/items/dispute/duplicates/contest` |
| `POST /v3/items/dispute/duplicates/status` |

### `insights`

Listing-quality and seller-performance insights are not in V4. Walmart's draft mapping lists sales.getOrderMetrics and Data Kiosk as partial; neither is a drop-in (Data Kiosk's query language is not finalized). Some metrics exist as report types (OTD, CANCELLATION, DELIVERY_DEFECT, LISTING_QUALITY).

| V3 call |
|---|
| `GET /v3/insights/items/listingQuality/count` |
| `GET /v3/insights/items/listingQuality/score` |
| `GET /v3/insights/items/unpublished/counts` |
| `GET /v3/insights/items/unpublished/items` |
| `GET /v3/insights/performance/cancellations/report` |
| `GET /v3/insights/performance/cancellations/summary` |
| `GET /v3/insights/performance/itemNotReceived/report` |
| `GET /v3/insights/performance/itemNotReceived/summary` |
| `GET /v3/insights/performance/lateShipment/report` |
| `GET /v3/insights/performance/lateShipment/summary` |
| `GET /v3/insights/performance/negativeFeedback/report` |
| `GET /v3/insights/performance/negativeFeedback/summary` |
| `GET /v3/insights/performance/otd/report` |
| `GET /v3/insights/performance/otd/summary` |
| `GET /v3/insights/performance/refunds/report` |
| `GET /v3/insights/performance/refunds/summary` |
| `GET /v3/insights/performance/returns/report` |
| `GET /v3/insights/performance/returns/summary` |
| `GET /v3/insights/performance/srr/report` |
| `GET /v3/insights/performance/srr/summary` |
| `GET /v3/insights/performance/sss/cma/report` |
| `GET /v3/insights/performance/sss/cma/summary` |
| `GET /v3/insights/performance/sss/ots/report` |
| `GET /v3/insights/performance/sss/ots/summary` |
| `GET /v3/insights/performance/sss/sfla/report` |
| `GET /v3/insights/performance/sss/sfla/summary` |
| `GET /v3/insights/performance/vtr/report` |
| `GET /v3/insights/performance/vtr/summary` |
| `GET /v3/insights/prosellerbadge` |
| `GET /v3/insights/sellerIncentives` |
| `POST /v3/insights/items/listingQuality/items` |

### `recommendations`

WFS recommendations are not in V4 yet.

| V3 call |
|---|
| `GET /v3/wfs/recommendation/fulfil-with-wfs` |
| `GET /v3/wfs/recommendation/restock` |
| `GET /v3/wfs/recommendation/unpublished` |
| `POST /v3/wfs/recommendation/shipment-quantity` |

### `reviews`

Reviews Accelerator is not in V4 yet.

| V3 call |
|---|
| `POST /v3/growth/reviews-accelerator/categories` |
| `POST /v3/growth/reviews-accelerator/items` |
| `PUT /v3/growth/reviews-accelerator/items/status` |

### `seo_recommendations`

SEO recommendations are not in V4 yet.

| V3 call |
|---|
| `POST /v3/seo/recommendation/getItems` |
| `POST /v3/seo/recommendation/updateItems/{itemId}/{decision}` |

### `simulations`

Sandbox-only V3 API; Walmart says to keep using it for test items and orders.

| V3 call |
|---|
| `GET /simulations/items` |
| `GET /simulations/items/{sku}` |
| `POST /simulations/items` |
| `POST /simulations/orders` |
| `POST /simulations/returns` |
| `POST /v1/simulations/orders/{purchaseOrderId}/deliver` |
| `PUT /simulations/items/{sku}` |
| `PUT /simulations/returns` |

### `wplus_bulk_enroll`

Walmart+ enrollment is not in V4 yet.

| V3 call |
|---|
| `POST /v3/feeds?feedType=PROGRAM_ACTIONS&requestType=WALMART_PLUS_SFF` |

