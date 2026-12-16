# Walmart APIs: business rules

291 rules (128 loud, 163 silent), each taken from the API definition or the docs. A loud rule makes the API refuse the request; a silent one gives a result with no error. Each line: when it applies → what the API does, then what the app must do, the source and the rule's id.

- Rules for every request: `every-request.md` (32 rules).
- Rules for jobs the API runs on its own (renewals, retries, webhooks it sends): `background.md` (1 rule).
- Rules by operation: the file below, one section per operation, headed with its route. A rule on several operations is listed under each.
- Business context, for what no one operation's rules carry (a workflow across operations, another system such as one to migrate from, the product's UI): the docs pages in `business-context/`, copied as they are and listed at the end. When the request touches what a page covers, read the page whole and plan from it, with the rules of every operation its steps call.

| Operation | File | Rules |
|---|---|---|
| `POST /v4/auth/token` (`createToken`) | `operations/authorization.md` | 26 |
| `GET /v4/catalog/items` (`searchCatalogItems`) | `operations/catalog.md` | 3 |
| `GET /v4/catalog/items/{gtin}` (`getCatalogItem`) | `operations/catalog.md` | 2 |
| `GET /data-kiosk/v4/queries` (`getQueries`) | `operations/datakiosk.md` | 1 |
| `POST /data-kiosk/v4/queries` (`createQuery`) | `operations/datakiosk.md` | 1 |
| `GET /data-kiosk/v4/queries/{queryId}` (`getQuery`) | `operations/datakiosk.md` | 2 |
| `GET /data-kiosk/v4/documents/{documentId}` (`getDocument`) | `operations/datakiosk.md` | 3 |
| `GET /v4/feeds` (`getFeeds`) | `operations/feeds.md` | 3 |
| `POST /v4/feeds` (`createFeed`) | `operations/feeds.md` | 4 |
| `GET /v4/feeds/{feed-id}` (`getFeed`) | `operations/feeds.md` | 3 |
| `DELETE /v4/feeds/{feed-id}` (`cancelFeed`) | `operations/feeds.md` | 3 |
| `GET /v4/feeds/{feed-id}/document` (`getFeedDocument`) | `operations/feeds.md` | 2 |
| `GET /v4/fulfillment/inbound/plans` (`listInboundPlans`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans` (`createInboundPlan`) | `operations/wfsinbound.md` | 6 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}` (`getInboundPlan`) | `operations/wfsinbound.md` | 5 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/boxes` (`listInboundPlanBoxes`) | `operations/wfsinbound.md` | 1 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/cancel` (`cancelInboundPlan`) | `operations/wfsinbound.md` | 4 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/items` (`listInboundPlanItems`) | `operations/wfsinbound.md` | 1 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/name` (`updateInboundPlanName`) | `operations/wfsinbound.md` | 1 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/pallets` (`listInboundPlanPallets`) | `operations/wfsinbound.md` | 1 |
| `GET /v4/fulfillment/inbound/operations/{operation-id}` (`getInboundOperationStatus`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/eligibility/item-preview` (`getItemEligibilityPreview`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options` (`listDeliveryWindowOptions`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options` (`generateDeliveryWindowOptions`) | `operations/wfsinbound.md` | 4 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-window-options/{delivery-window-option-id}/confirm` (`confirmDeliveryWindowOptions`) | `operations/wfsinbound.md` | 7 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-cancel` (`cancelSelfShipAppointment`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots` (`getSelfShipAppointmentSlots`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots` (`generateSelfShipAppointmentSlots`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/self-ship-appointment-slots/{slot-id}/schedule` (`scheduleSelfShipAppointment`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/boxes` (`listPackingGroupBoxes`) | `operations/wfsinbound.md` | 1 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-groups/{packing-group-id}/items` (`listPackingGroupItems`) | `operations/wfsinbound.md` | 1 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-information` (`setPackingInformation`) | `operations/wfsinbound.md` | 6 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/packing-options` (`listPackingOptions`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options` (`generatePackingOptions`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/packing-options/{packing-option-id}/confirm` (`confirmPackingOption`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`listPlacementOptions`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options` (`generatePlacementOptions`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/placement-options/{placement-option-id}/confirm` (`confirmPlacementOption`) | `operations/wfsinbound.md` | 6 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/transportation-options` (`listTransportationOptions`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options` (`generateTransportationOptions`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/transportation-options/confirm` (`confirmTransportationOptions`) | `operations/wfsinbound.md` | 5 |
| `GET /v4/fulfillment/inbound/items/compliance` (`listItemComplianceDetails`) | `operations/wfsinbound.md` | 1 |
| `PUT /v4/fulfillment/inbound/items/compliance` (`updateItemComplianceDetails`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/items/labels` (`createMarketplaceItemLabels`) | `operations/wfsinbound.md` | 4 |
| `GET /v4/fulfillment/inbound/items/prep-details` (`listPrepDetails`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/items/prep-details` (`setPrepDetails`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/items/prep-instructions` (`getPrepInstructions`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}` (`getShipment`) | `operations/wfsinbound.md` | 4 |
| `GET /v4/fulfillment/inbound/shipments/{shipment-id}/bill-of-lading` (`getBillOfLading`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/shipments/{shipment-id}/labels` (`getLabels`) | `operations/wfsinbound.md` | 6 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/items` (`listShipmentItems`) | `operations/wfsinbound.md` | 4 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/name` (`updateShipmentName`) | `operations/wfsinbound.md` | 1 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/pallets` (`listShipmentPallets`) | `operations/wfsinbound.md` | 1 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/source-address` (`updateShipmentSourceAddress`) | `operations/wfsinbound.md` | 2 |
| `PUT /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/tracking-details` (`updateShipmentTrackingDetails`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/boxes` (`listShipmentBoxes`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews` (`listShipmentContentUpdatePreviews`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews` (`generateShipmentContentUpdatePreviews`) | `operations/wfsinbound.md` | 6 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}` (`getShipmentContentUpdatePreview`) | `operations/wfsinbound.md` | 2 |
| `POST /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/content-update-previews/{content-update-preview-id}/confirm` (`confirmShipmentContentUpdatePreview`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/plans/{plan-id}/shipments/{shipment-id}/delivery-challan-document` (`getDeliveryChallanDocument`) | `operations/wfsinbound.md` | 2 |
| `GET /v4/fulfillment/inbound/shipments/{shipment-id}/items` (`getShipmentItemsByShipmentId`) | `operations/wfsinbound.md` | 3 |
| `GET /v4/fulfillment/inbound/shipments` (`getShipments`) | `operations/wfsinbound.md` | 7 |
| `GET /v4/fulfillment/inbound/shipment-items` (`getShipmentItems`) | `operations/wfsinbound.md` | 3 |
| `POST /v4/fulfillment/outbound/orders/preview` (`getFulfillmentPreview`) | `operations/fulfillmentoutbound.md` | 2 |
| `GET /v4/fulfillment/outbound/orders` (`listAllFulfillmentOrders`) | `operations/fulfillmentoutbound.md` | 1 |
| `POST /v4/fulfillment/outbound/orders` (`createFulfillmentOrder`) | `operations/fulfillmentoutbound.md` | 2 |
| `GET /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}` (`getFulfillmentOrder`) | `operations/fulfillmentoutbound.md` | 1 |
| `PUT /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}` (`updateFulfillmentOrder`) | `operations/fulfillmentoutbound.md` | 3 |
| `PUT /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}/cancel` (`cancelFulfillmentOrder`) | `operations/fulfillmentoutbound.md` | 2 |
| `GET /v4/fulfillment/outbound/orders/{seller-fulfillment-order-id}/shipments` (`getFulfillmentOrderShipments`) | `operations/fulfillmentoutbound.md` | 2 |
| `GET /v4/inventory/items` (`getInventorySummaries`) | `operations/inventory.md` | 5 |
| `GET /v4/inventory/items/{sku}` (`getInventoryForSku`) | `operations/inventory.md` | 5 |
| `PUT /v4/inventory/items/{sku}` (`updateInventoryForSku`) | `operations/inventory.md` | 3 |
| `POST /v4/inventory/items/bulk` (`bulkUpdateInventory`) | `operations/inventory.md` | 3 |
| `GET /v4/inventory/items/wfs` (`getWfsInventoryItems`) | `operations/wfsinventory.md` | 4 |
| `GET /v4/items/listings/{seller-id}/{sku}` (`getListingsItem`) | `operations/listingsitems.md` | 4 |
| `PUT /v4/items/listings/{seller-id}/{sku}` (`putListingsItem`) | `operations/listingsitems.md` | 5 |
| `DELETE /v4/items/listings/{seller-id}/{sku}` (`deleteListingsItem`) | `operations/listingsitems.md` | 4 |
| `PATCH /v4/items/listings/{seller-id}/{sku}` (`patchListingsItem`) | `operations/listingsitems.md` | 6 |
| `GET /v4/items/listings/{seller-id}` (`searchListingsItems`) | `operations/listingsitems.md` | 7 |
| `GET /listings/v4/restrictions` (`getListingsRestrictions`) | `operations/listingsrestrictions.md` | 1 |
| `POST /mfn/v4/shipments` (`createShipment`) | `operations/merchantfulfillment.md` | 1 |
| `GET /v4/orders` (`getOrders`) | `operations/orders.md` | 9 |
| `GET /v4/orders/{purchase-order-id}` (`getOrder`) | `operations/orders.md` | 3 |
| `POST /v4/orders/{purchase-order-id}/acknowledge` (`acknowledgeOrder`) | `operations/orders.md` | 3 |
| `POST /v4/orders/{purchase-order-id}/shipping` (`shipOrderLines`) | `operations/orders.md` | 4 |
| `POST /v4/orders/{purchase-order-id}/cancel` (`cancelOrderLines`) | `operations/orders.md` | 6 |
| `POST /v4/orders/{purchase-order-id}/refund` (`refundOrderLines`) | `operations/orders.md` | 1 |
| `POST /v4/orders/{purchase-order-id}/multi-package-shipping` (`shipOrderMultiPackage`) | `operations/orders.md` | 2 |
| `GET /v4/orders/{purchase-order-id}/regulated-info` (`getOrderRegulatedInfo`) | `operations/orders.md` | 1 |
| `PATCH /v4/orders/{purchase-order-id}/regulated-info` (`updateVerificationStatus`) | `operations/orders.md` | 3 |
| `GET /v4/orders/{purchase-order-id}/items` (`getOrderItems`) | `operations/orders.md` | 2 |
| `GET /v4/orders/{purchase-order-id}/buyer-info` (`getOrderBuyerInfo`) | `operations/orders.md` | 2 |
| `GET /v4/orders/{purchase-order-id}/address` (`getOrderAddress`) | `operations/orders.md` | 1 |
| `POST /v4/orders/{purchase-order-id}/shipment-status` (`updateShipmentStatus`) | `operations/orders.md` | 2 |
| `POST /v4/orders/{purchase-order-id}/deliver` (`deliverOrderLines`) | `operations/orders.md` | 3 |
| `GET /v4/payments/settlement-periods` (`listSettlementPeriods`) | `operations/settlement.md` | 1 |
| `GET /v4/payments/settlement-details` (`listSettlementDetails`) | `operations/settlement.md` | 4 |
| `GET /v4/payments/transactions` (`searchTransactions`) | `operations/settlement.md` | 1 |
| `GET /v4/payments/reports/reconciliation-reports/{reconciliation-report-id}` (`downloadReconciliationReport`) | `operations/reconciliation.md` | 3 |
| `GET /v4/payments/reports/reconciliation/date-list` (`listReconciliationDates`) | `operations/reconciliation.md` | 2 |
| `GET /v4/payments/reports` (`checkDownloadReportByPeriod`) | `operations/reconciliation.md` | 2 |
| `GET /v4/payments/reports/summary-reports/new/{summary-report-id}` (`downloadNewReport`) | `operations/reports.md` | 3 |
| `GET /v4/payments/reports/summary-reports/legacy/{summary-report-id}` (`downloadOldReport`) | `operations/reports.md` | 3 |
| `GET /v4/reports` (`getReports`) | `operations/reports.md` | 4 |
| `POST /v4/reports` (`createReport`) | `operations/reports.md` | 4 |
| `GET /v4/reports/{report-id}` (`getReport`) | `operations/reports.md` | 5 |
| `DELETE /v4/reports/{report-id}` (`cancelReport`) | `operations/reports.md` | 1 |
| `GET /v4/reports/documents/{document-id}` (`getReportDocument`) | `operations/reports.md` | 5 |
| `POST /v4/payments/payouts` (`initiateFasterPayout`) | `operations/payouts.md` | 2 |
| `PUT /v4/payments/payout-settings` (`configureAutoPayout`) | `operations/payouts.md` | 2 |
| `GET /v4/payments/disputes/eligibility` (`checkDisputeEligibility`) | `operations/disputes.md` | 1 |
| `GET /v4/payments/final-payout-cases/status` (`getFinalPayoutCaseStatus`) | `operations/finalpayout.md` | 1 |
| `PUT /v4/payments/final-payout-cases/status` (`updateFinalPayoutCaseStatus`) | `operations/finalpayout.md` | 2 |
| `GET /v4/payments/finances/financial-event-groups` (`listFinancialEventGroups`) | `operations/finances.md` | 1 |
| `GET /v4/payments/finances/financial-event-groups/{event-group-id}/financial-events` (`listFinancialEventsByGroupId`) | `operations/finances.md` | 1 |
| `GET /v4/payments/finances/financial-events` (`listFinancialEvents`) | `operations/finances.md` | 2 |
| `GET /v4/payments/finances/orders/{order-id}/financial-events` (`listFinancialEventsByOrderId`) | `operations/finances.md` | 5 |
| `GET /v4/pricing/products/price` (`getPricing`) | `operations/productpricing.md` | 4 |
| `GET /v4/pricing/products/competitive-price` (`getCompetitivePricing`) | `operations/productpricing.md` | 4 |
| `GET /v4/pricing/products/listings/{seller-sku}/offers` (`getListingOffers`) | `operations/productpricing.md` | 4 |
| `GET /v4/pricing/products/items/{item-id}/offers` (`getItemOffers`) | `operations/productpricing.md` | 4 |
| `POST /v4/pricing/product-batches/item-offers` (`getItemOffersBatch`) | `operations/productpricing.md` | 5 |
| `POST /v4/pricing/product-batches/listing-offers` (`getListingOffersBatch`) | `operations/productpricing.md` | 5 |
| `POST /v4/pricing/product-batches/items/competitive-summary` (`getCompetitiveSummary`) | `operations/productpricing.md` | 2 |
| `POST /v4/pricing/product-batches/offer/buybox-offer-expected-price` (`getBuyboxOfferExpectedPriceBatch`) | `operations/productpricing.md` | 2 |
| `POST /products/fees/v4/feesEstimate` (`getMyFeesEstimates`) | `operations/productfees.md` | 4 |
| `POST /products/fees/v4/items/{WalmartItemId}/feesEstimate` (`getMyFeesEstimateForItem`) | `operations/productfees.md` | 4 |
| `POST /products/fees/v4/listings/{SellerSKU}/feesEstimate` (`getMyFeesEstimateForSKU`) | `operations/productfees.md` | 4 |
| `GET /definitions/v4/productTypes` (`searchDefinitionsProductTypes`) | `operations/producttypedefinitions.md` | 2 |
| `GET /definitions/v4/productTypes/{productType}` (`getDefinitionsProductType`) | `operations/producttypedefinitions.md` | 1 |
| `GET /definitions/v4/taxonomy` (`getTaxonomy`) | `operations/producttypedefinitions.md` | 1 |
| `GET /v4/reports/report-schedules` (`getReportSchedules`) | `operations/reportschedules.md` | 2 |
| `POST /v4/reports/report-schedules` (`createReportSchedule`) | `operations/reportschedules.md` | 4 |
| `DELETE /v4/reports/report-schedules/{schedule-id}` (`cancelReportSchedule`) | `operations/reportschedules.md` | 1 |
| `GET /sales/v4/orderMetrics` (`getOrderMetrics`) | `operations/sales.md` | 12 |
| `GET /messaging/v4/orders/{sp-apiOrderId}` (`getMessagingActionsForOrder`) | `operations/messaging.md` | 1 |
| `GET /messaging/v4/orders/{sp-apiOrderId}/attributes` (`GetAttributes`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmCustomizationDetails` (`confirmCustomizationDetails`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmDeliveryDetails` (`createConfirmDeliveryDetails`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmOrderDetails` (`createConfirmOrderDetails`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/confirmServiceDetails` (`createConfirmServiceDetails`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/digitalAccessKey` (`createDigitalAccessKey`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/invoice` (`sendInvoice`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/legalDisclosure` (`createLegalDisclosure`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/unexpectedProblem` (`createUnexpectedProblem`) | `operations/messaging.md` | 1 |
| `POST /messaging/v4/orders/{sp-apiOrderId}/messages/warranty` (`CreateWarranty`) | `operations/messaging.md` | 1 |
| `GET /v4/notifications/destinations` (`getDestinations`) | `operations/notifications.md` | 1 |
| `POST /v4/notifications/destinations` (`createDestination`) | `operations/notifications.md` | 1 |
| `GET /v4/notifications/destinations/{destination-id}` (`getDestination`) | `operations/notifications.md` | 1 |
| `DELETE /v4/notifications/destinations/{destination-id}` (`deleteDestination`) | `operations/notifications.md` | 1 |
| `GET /v4/notifications/subscriptions/{notification-type}` (`getSubscription`) | `operations/notifications.md` | 2 |
| `POST /v4/notifications/subscriptions/{notification-type}` (`createSubscription`) | `operations/notifications.md` | 2 |
| `POST /v4/notifications/{notification-type}/test-notification` (`sendTestNotification`) | `operations/notifications.md` | 3 |
| `GET /v4/notifications/{notification-type}/subscriptions/{subscription-id}` (`getSubscriptionById`) | `operations/notifications.md` | 2 |
| `DELETE /v4/notifications/{notification-type}/subscriptions/{subscription-id}` (`deleteSubscriptionById`) | `operations/notifications.md` | 3 |
| `GET /solicitations/v4/orders/{sp-apiOrderId}` (`getSolicitationActionsForOrder`) | `operations/solicitations.md` | 1 |
| `POST /solicitations/v4/orders/{sp-apiOrderId}/solicitations/productReviewAndSellerFeedback` (`createProductReviewAndSellerFeedbackSolicitation`) | `operations/solicitations.md` | 1 |
| `GET /v4/sellers/marketplace-participations` (`getMarketplaceParticipations`) | `operations/sellers.md` | 1 |
| `GET /v4/sellers/account` (`getAccount`) | `operations/sellers.md` | 1 |
| `POST /v4/fulfillment/shipping/shipment-rates` (`getRates`) | `operations/shipping.md` | 5 |
| `POST /v4/fulfillment/shipping/shipments` (`purchaseShipment`) | `operations/shipping.md` | 5 |
| `POST /v4/fulfillment/shipping/shipments/oneClickShipment` (`oneClickShipment`) | `operations/shipping.md` | 6 |
| `GET /v4/fulfillment/shipping/tracking-events` (`getTracking`) | `operations/shipping.md` | 2 |
| `GET /v4/fulfillment/shipping/shipments/{shipment-id}/documents` (`getShipmentDocuments`) | `operations/shipping.md` | 4 |
| `PUT /v4/fulfillment/shipping/shipments/{shipment-id}/cancel` (`PutcancelShipment`) | `operations/shipping.md` | 3 |
| `GET /v4/fulfillment/shipping/shipments/additional-input-schemas` (`getAdditionalInputs`) | `operations/shipping.md` | 1 |
| `GET /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}` (`getSupplySource`) | `operations/supplysource.md` | 2 |
| `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}` (`updateSupplySource`) | `operations/supplysource.md` | 2 |
| `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}/status` (`updateSupplySourceStatus`) | `operations/supplysource.md` | 5 |
| `GET /v4/fulfillment/shipping-configuration/supply-sources` (`listSupplySources`) | `operations/supplysource.md` | 4 |
| `POST /v4/fulfillment/shipping-configuration/supply-sources` (`createSupplySource`) | `operations/supplysource.md` | 2 |
| `GET /v4/fulfillment/shipping-configuration/shipping-templates` (`listShippingTemplates`) | `operations/shippingtemplate.md` | 3 |
| `POST /v4/fulfillment/shipping-configuration/shipping-templates` (`createShippingTemplate`) | `operations/shippingtemplate.md` | 3 |
| `GET /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`getShippingTemplateById`) | `operations/shippingtemplate.md` | 1 |
| `PUT /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`updateShippingTemplate`) | `operations/shippingtemplate.md` | 5 |
| `DELETE /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`deleteShippingTemplate`) | `operations/shippingtemplate.md` | 1 |
| `POST /uploads/v4/uploadDestinations/{resource}` (`createUploadDestinationForResource`) | `operations/uploads.md` | 4 |

| Business context page | Covers |
|---|---|
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/authorization.md` | V3 to V4 token endpoint mapping, keeping V3 tokens for V3 calls, and moving Delegated Access sellers to OAuth |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/behavior-changes.md` | Index of every V3 to V4 behaviour change (BC IDs) with severity and page |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/conventions.md` | V3 to V4 changes that apply to every call: auth and tokens, hosts, headers, market selection, pagination, errors, retries, data types, async patterns, V4 operations to avoid, using the V4 SDK |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/feeds.md` | Migrating V3 feed submissions (item, inventory, lag time, WFS convert) and feed status to V4 Feeds; V3 to V4 feed type names |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/finding-v3-calls.md` | Finding raw-HTTP Walmart V3 calls, webhook receivers, pollers and stored V3 ids in C#, Python and TypeScript codebases |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/global-marketplace.md` | Migrating Walmart Global Marketplace (cross-border, WM_MARKET) V3 code: market selection per token and global schema differences |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/index.md` | Walmart Marketplace V3 to V4 migration: entry page, page list, the agent procedure (inventory, plan, migrate per workflow, verify, report) and how to raise behaviour changes |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/inventory.md` | Migrating V3 inventory (single and multi-node, WFS) and lag-time calls to V4 Inventory |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/items.md` | Migrating V3 item, catalog search, retire, taxonomy and item-spec calls to V4 Listings, Catalog and Product Type Definitions |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/new-in-v4.md` | V4-only capabilities with no V3 counterpart, and V4 operations not to use (unsupported, planned, deprecated) |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/no-v4-equivalent.md` | Every V3 call with no V4 equivalent, why it stays on V3, and which ones the V4 SDK wraps as V3 operations |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/notifications.md` | Migrating V3 webhook subscriptions to V4 notification destinations and subscriptions, and why it is blocked |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/orders.md` | Migrating V3 order calls (list, get, acknowledge, ship, cancel, refund, return refunds) to V4 Orders: field and value mappings and behaviour changes |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/payments.md` | Migrating V3 recon and settlement report calls to V4 Payments; tax forms and statements that stay on V3 |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/pricing.md` | V3 price, promotion, repricer and incentive calls: why they stay on V3, and the V4 read-only pricing alternatives |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/reports.md` | Migrating V3 on-request reports, report schedules and the WFS inventory log to V4 Reports |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/shipping-labels.md` | Migrating V3 Ship with Walmart label calls to the V4 Shipping API (rates, purchase, documents, cancel) |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/shipping-settings.md` | Migrating V3 ship nodes, shipping templates and partner profile to V4 supply sources, shipping templates and seller account |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/stay-on-v3.md` | V3 returns and other V3 areas that stay on V3 |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/wfs-inbound.md` | Migrating V3 WFS inbound shipments to the V4 inbound plan workflow (packing, placement, transport, labels, tracking) |
| `business-context/(developer-resources)/(versioning)/migrate-to-v4/walmart-v3-to-v4/wfs-outbound.md` | Migrating V3 WFS multichannel fulfillment orders to V4 outbound fulfillment orders |
