---
title: "Walmart V3 → V4: New in V4"
---

# New in V4

V4 capabilities with no V3 counterpart. **Don't adopt them as part of the migration** unless the user asks: they change behaviour. Mention the relevant ones in the report as opportunities.

Read [conventions.md](conventions.md) for auth, pagination and errors before using any of them.

## Orders

| Operation | Call | What it does |
|---|---|---|
| `shipOrderMultiPackage` (orders) | `POST /v4/orders/{purchase-order-id}/multi-package-shipping` | Ship one order across several packages in one call (replaces V3 quantity-split statuses; see BC-ORD-17). |
| `deliverOrderLines` (orders) | `POST /v4/orders/{purchase-order-id}/deliver` | Record delivery per line (quantity, tracking, timestamp); starts invoicing and return windows. For sellers who deliver themselves. |
| `updateShipmentStatus` (orders) | `POST /v4/orders/{purchase-order-id}/shipment-status` | Report pickup / in-transit milestones (READY_FOR_PICKUP, PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY). |
| `getOrderRegulatedInfo` (orders) | `GET /v4/orders/{purchase-order-id}/regulated-info` | Age / identity verification requirements for regulated items. |
| `updateVerificationStatus` (orders) | `PATCH /v4/orders/{purchase-order-id}/regulated-info` | Record the verification outcome at delivery (APPROVED / REJECTED). |

## Listings and catalog

| Operation | Call | What it does |
|---|---|---|
| `putListingsItem` (listings-items) | `PUT /v4/items/listings/{seller-id}/{sku}` | Create or fully replace one listing synchronously by SKU (V3 needed an item feed). |
| `patchListingsItem` (listings-items) | `PATCH /v4/items/listings/{seller-id}/{sku}` | JSON-patch individual listing attributes (add/replace/delete). Attribute paths follow the product-type schema. |
| `getCatalogItem` (catalog-items) | `GET /v4/catalog/items/{gtin}` | One Walmart catalog item with identifiers, images, product types, sales ranks, relationships. |
| `searchDefinitionsProductTypes` (product-type-definitions) | `GET /definitions/v4/productTypes` | Find product types by keyword, or get a recommended type for an item title. |

## Pricing (read-only)

| Operation | Call | What it does |
|---|---|---|
| `getPricing` (pricing) | `GET /v4/pricing/products/price` | Your prices by seller SKU or Walmart item id. |
| `getCompetitivePricing` (pricing) | `GET /v4/pricing/products/competitive-price` | Competitive prices for your offers. |
| `getListingOffers` (pricing) | `GET /v4/pricing/products/listings/{seller-sku}/offers` | Lowest-priced offers for one of your SKUs. |
| `getItemOffers` (pricing) | `GET /v4/pricing/products/items/{item-id}/offers` | Lowest-priced offers for a Walmart item. |
| `getItemOffersBatch` (pricing) | `POST /v4/pricing/product-batches/item-offers` | Batch of up to 20 item-offer lookups (per-entry status). |
| `getListingOffersBatch` (pricing) | `POST /v4/pricing/product-batches/listing-offers` | Batch of up to 20 listing-offer lookups (per-entry status). |

## Fees

| Operation | Call | What it does |
|---|---|---|
| `getMyFeesEstimateForSKU` (product-fees) | `POST /products/fees/v4/listings/{SellerSKU}/feesEstimate` | Estimated Walmart fees for a SKU at a given price and fulfillment. |
| `getMyFeesEstimateForItem` (product-fees) | `POST /products/fees/v4/items/{WalmartItemId}/feesEstimate` | Same, by Walmart item id. |
| `getMyFeesEstimates` (product-fees) | `POST /products/fees/v4/feesEstimate` | Batch fee estimates. |

## Shipping

| Operation | Call | What it does |
|---|---|---|
| `getTracking` (shipping) | `GET /v4/fulfillment/shipping/tracking-events` | Tracking status, events and proof of delivery by tracking id. |
| `getAccessPoints` (shipping) | `GET /v4/fulfillment/shipping/access-points` | Nearby carrier pickup / drop-off points. |
| `submitNdrFeedback` (shipping) | `POST /v4/fulfillment/shipping/ndr-feedback` | Tell the carrier how to handle a non-delivery (return, reattempt, redirect). |
| `getAdditionalInputs` (shipping) | `GET /v4/fulfillment/shipping/shipments/additional-input-schemas` | JSON Schema of extra carrier/service inputs (e.g. customs) needed before purchase. |

## WFS

| Operation | Call | What it does |
|---|---|---|
| `getItemEligibilityPreview` (fulfillment-inbound) | `GET /v4/fulfillment/inbound/eligibility/item-preview` | Check whether an item is eligible for a program before planning. |
| `getPrepInstructions` (fulfillment-inbound-prep) | `GET /v4/fulfillment/inbound/items/prep-instructions` | Prep requirements per SKU. |
| `listPrepDetails` (fulfillment-inbound-prep) | `GET /v4/fulfillment/inbound/items/prep-details` | Read prep details per MSKU. |
| `setPrepDetails` (fulfillment-inbound-prep) | `POST /v4/fulfillment/inbound/items/prep-details` | Set prep details per MSKU. |
| `createMarketplaceItemLabels` (fulfillment-inbound-prep) | `POST /v4/fulfillment/inbound/items/labels` | Item labels for a list of MSKUs. |
| `listItemComplianceDetails` (fulfillment-inbound-prep) | `GET /v4/fulfillment/inbound/items/compliance` | Read compliance (tax: HSN code, GST/cess rates) details per MSKU. |
| `updateItemComplianceDetails` (fulfillment-inbound-prep) | `PUT /v4/fulfillment/inbound/items/compliance` | Update compliance details for an MSKU. |
| `updateFulfillmentOrder` (fulfillment-outbound) | `PUT /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}` | Update an INCOMPLETE fulfillment order or release it for shipment. |

## Payments

| Operation | Call | What it does |
|---|---|---|
| `getPaymentStatus` (outbound-payments) | `GET /v4/payments/status` | Current payout status, scheduled date and amount. |
| `getFasterPayoutEligibility` (outbound-payments) | `GET /v4/payments/payouts/eligibility` | Eligibility for an accelerated payout (the payout call itself is not supported yet). |
| `checkDownloadReportByPeriod` (outbound-payments) | `GET /v4/payments/reports` | Which recon report formats exist for a date. |
| `downloadReconciliationReport` (outbound-payments) | `GET /v4/payments/reports/reconciliation-reports/{reconciliation-report-id}` | Recon report ZIP from the MT store (Walmart's draft mapping points several V3 recon calls here; see BC-PAY-04). |

## Account and platform

| Operation | Call | What it does |
|---|---|---|
| `getMarketplaceParticipations` (sellers) | `GET /v4/sellers/marketplace-participations` | Markets the seller is active in (US, CA, MX) — use it to pick x-o-tenant values. |
| `createUploadDestinationForResource` (uploads) | `POST /uploads/v4/uploadDestinations/{resource}` | Pre-signed upload URL for large feed/report documents. |
| `cancelReport` (reports) | `DELETE /v4/reports/{report-id}` | Cancel a queued or running report. |

## V4 operations to avoid

Present in the V4 specs but not to be used by this migration.

| Operations | Why |
|---|---|
| `getQueries`, `createQuery`, `getQuery`, `cancelQuery`, `getDocument` | Query language not finalized in the spec; no V3 workflow maps here. |
| `getMessagingActionsForOrder`, `GetAttributes`, `confirmCustomizationDetails`, `createConfirmDeliveryDetails`, `createConfirmOrderDetails`, `createConfirmServiceDetails`, `createDigitalAccessKey`, `sendInvoice`, `createLegalDisclosure`, `createUnexpectedProblem`, `CreateWarranty` | No V3 counterpart; out of scope for this migration. |
| `getSolicitationActionsForOrder`, `createProductReviewAndSellerFeedbackSolicitation` | No V3 counterpart; out of scope. |
| `getOrderMetrics` | No clear V3 route (Walmart's draft mapping lists it as partial for Insights). |
| `getListingsRestrictions` | No V3 counterpart; out of scope. |
| `getEligibleShippingServices`, `createShipment`, `getShipment`, `cancelShipment`, `getLabel` | Deprecated in the V4 spec; use shipping.*. |
| `initiateFasterPayout`, `configureAutoPayout`, `checkDisputeEligibility`, `getFinalPayoutCaseStatus`, `updateFinalPayoutCaseStatus`, `listFinancialEventGroups`, `listFinancialEventsByGroupId`, `searchTransactions` | Spec: not supported, always 501. |
| `listFinancialEvents`, `listFinancialEventsByOrderId` | Spec: best-effort, key filters unsupported. |
| `getCompetitiveSummary`, `getBuyboxOfferExpectedPriceBatch` | Spec: planned, not yet available in production. |
| `cancelFeed` | Spec: not offered to sellers. |
| `getFeedDocument` | Spec calls it the raw feed document; whether it returns processing results is unconfirmed (BC-FEED-02). |

## Supporting operations

Used as steps inside migrated workflows (see the domain pages): `getOrderItems`, `getOrderBuyerInfo`, `getOrderAddress`, `purchaseShipment`, `getSupplySource`, `updateSupplySourceStatus`, `getDestination`, `deleteDestination`, `getSubscriptionById`, `getFulfillmentOrder`, `getFulfillmentOrderShipments`, `listInboundPlans`, `getInboundPlan`, `listInboundPlanBoxes`, `listInboundPlanItems`, `listInboundPlanPallets`, `updateInboundPlanName`, `generatePackingOptions`, `listPackingOptions`, `confirmPackingOption`, `listPackingGroupBoxes`, `listPackingGroupItems`, `generateDeliveryWindowOptions`, `listDeliveryWindowOptions`, `confirmDeliveryWindowOptions`, `generateSelfShipAppointmentSlots`, `getSelfShipAppointmentSlots`, `scheduleSelfShipAppointment`, `cancelSelfShipAppointment`, `getShipment`, `getShipmentItems`, `listShipmentItems`, `listShipmentBoxes`, `listShipmentPallets`, `updateShipmentName`, `updateShipmentSourceAddress`, `getBillOfLading`, `getDeliveryChallanDocument`, `listShipmentContentUpdatePreviews`, `getShipmentContentUpdatePreview`.

