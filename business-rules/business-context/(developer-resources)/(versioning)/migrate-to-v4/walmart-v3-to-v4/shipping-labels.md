---
title: "Walmart V3 → V4: Shipping labels (Ship with Walmart)"
---

# Shipping labels (Ship with Walmart): V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

Buying, fetching and voiding seller-fulfilled shipping labels. V3 "Ship with Walmart" becomes the V4 Shipping API
(`/v4/fulfillment/shipping/…`). Don't use the deprecated `/mfn/v4/…` merchant-fulfillment operations.

The V4 flow is **quote → purchase**:
1. `getRates` (full shipTo/shipFrom addresses, packages, and `channelDetails` with
   `channelType: WALMART_MARKETPLACE` and the order's `purchaseOrderId`) → `payload.requestToken` + `payload.rates[].rateId`.
2. `purchaseShipment` (`requestToken`, `rateId`, `requestedDocumentSpecification`) → `payload.shipmentId` plus the label
   documents (base64 `contents`) and tracking ids.
`oneClickShipment` does both in one call when the code already knows the carrier and service, which matches V3 `createLabel`.
Walmart's draft portal mapping names `purchaseShipment`; either works.

**Store `shipmentId`.** V4 fetches documents and cancels by `shipmentId`, not by purchase order or by carrier +
tracking number as in V3.

Label lookups by purchase order, multi-package labels (`createLabelMPS`), scan forms, carrier lists and package types
**stay on V3**.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `POST /v3/shipping/labels` <br>`createLabel` | `POST /v4/fulfillment/shipping/shipments/oneClickShipment` (`oneClickShipment`) | direct | medium | [BC-LBL-01](#bc-lbl-01), [BC-LBL-02](#bc-lbl-02), [BC-LBL-03](#bc-lbl-03), [BC-LBL-04](#bc-lbl-04) |
| `POST /v3/shipping/labels/shipping-estimates` <br>`getShippingEstimate` | `POST /v4/fulfillment/shipping/shipment-rates` (`getRates`) | direct | medium | [BC-LBL-01](#bc-lbl-01), [BC-LBL-02](#bc-lbl-02) |
| `GET /v3/shipping/labels/carriers/{carrierShortName}/trackings/{trackingNo}` <br>`getLabelByTrackingAndCarrier` | `GET /v4/fulfillment/shipping/shipments/{shipment-id}/documents` (`getShipmentDocuments`) | direct | medium | [BC-LBL-03](#bc-lbl-03) |
| `DELETE /v3/shipping/labels/carriers/{carrierShortName}/trackings/{trackingNo}` <br>`discardLabel` | `PUT /v4/fulfillment/shipping/shipments/{shipment-id}/cancel` (`cancelShipment`) | direct | medium | [BC-LBL-03](#bc-lbl-03), [BC-LBL-05](#bc-lbl-05) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `GET /v3/shipping/labels/purchase-orders/{purchaseOrderId}` <br>`getLabel` | Label lookup by purchase order stays on V3 (portal mapping). | — |
| `POST /v3/shipping/multi-package/labels` <br>`createLabelMPS` | Multi-package labels stay on V3 (portal mapping). | — |
| `POST /v3/shipping/scan-form` <br>`scanForm` | Scan forms stay on V3. Walmart still has to confirm that V3 scan forms accept labels bought through V4. | `createReport`: reportType SWW_EOD_SCAN_FORMS (a report, not a scan form). |
| `GET /v3/shipping/scan-form` <br>`getScanFormByManifestId` | Scan forms stay on V3. | — |
| `GET /v3/shipping/ship-nodes/{shipNodeId}/ship-on-date` <br>`getShipOnDate` | No ship-on-date API in V4. | — |
| `GET /v3/shipping/labels/carriers` <br>`getCarriers` | No carrier list in V4; carriers come back per rate. | — |
| `GET /v3/shipping/labels/carriers/{carrierShortName}/package-types` <br>`getCarrierPackageTypes` | No package-type list in V4. | — |

## `createLabel`: `POST /v3/shipping/labels`

- **V4:** `POST /v4/fulfillment/shipping/shipments/oneClickShipment`, operation `oneClickShipment` (shipping). SDK: TS `client.shipping.oneClickShipment` · Py `client.shipping.one_click_shipment` · C# `client.Shipping.OneClickShipment`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-LBL-01](#bc-lbl-01), [BC-LBL-02](#bc-lbl-02), [BC-LBL-03](#bc-lbl-03), [BC-LBL-04](#bc-lbl-04)

Or getRates + purchaseShipment (the route the portal mapping names). The request fields below are the same for getRates and oneClickShipment.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `purchaseOrderId` | `channelDetails.marketplaceOrderDetails.purchaseOrderId` | Also set channelDetails.channelType = WALMART_MARKETPLACE. |
| `fromAddress.contactName` | `shipFrom.name` |  |
| `fromAddress.companyName` | **none** | No company field on V4 addresses; append it to name if the carrier needs it. |
| `fromAddress.addressLine1` | `shipFrom.addressLine1` |  |
| `fromAddress.addressLine2` | `shipFrom.addressLine2` |  |
| `fromAddress.city` | `shipFrom.city` |  |
| `fromAddress.state` | `shipFrom.stateOrRegion` |  |
| `fromAddress.postalCode` | `shipFrom.postalCode` |  |
| `fromAddress.country` | `shipFrom.countryCode` |  |
| `fromAddress.phone` | `shipFrom.phone` |  |
| *(new)* | `shipTo` | [BC-LBL-01](#bc-lbl-01); Required. V3 took it from the order; get it from orders.getOrderAddress. |
| `returnAddress.contactName` | `returnTo.name` |  |
| `returnAddress.addressLine1` | `returnTo.addressLine1` |  |
| `boxDimensions.boxLength` | `packages[].dimensions.length` |  |
| `boxDimensions.boxWidth` | `packages[].dimensions.width` |  |
| `boxDimensions.boxHeight` | `packages[].dimensions.height` |  |
| `boxDimensions.boxDimensionUnit` | `packages[].dimensions.unit` | values: [dimensionUnit](#value-dimensionunit) |
| `boxDimensions.boxWeight` | `packages[].weight.value` |  |
| `boxDimensions.boxWeightUnit` | `packages[].weight.unit` | values: [weightUnit](#value-weightunit) |
| `boxItems[].sku` | `packages[].items[].sellerSku` |  |
| `boxItems[].quantity` | `packages[].items[].quantity` |  |
| `boxItems[].productName` | `packages[].items[].description` | description is required in V4. |
| `boxItems[].lineNumber` | **none** | [BC-LBL-02](#bc-lbl-02) |
| `boxItems[].hsCode` | **none** | Check getAdditionalInputs for carrier/customs inputs. |
| `packageType` | **none** | [BC-LBL-02](#bc-lbl-02) |
| `carrierName` | `serviceSelection.carrierIds` | confidence: low; V4 uses carrier ids from rates[].carrier.id, not V3 short names. |
| `carrierServiceType` | `serviceSelection.serviceIds` | confidence: low; V4 service ids from rates[].service.id. |
| `addOns` | `valueAddedServices[]` | confidence: low; [BC-LBL-02](#bc-lbl-02); SIGNATURE/INSURANCE become value-added service ids from rates[].availableValueAddedServices. |
| *(new)* | `packages[].packageClientReferenceId` | Required; any unique id per package. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `data.purchaseOrderId` | **none** | Not echoed. |
| `data.trackingNo` | `payload.packageDocumentDetails[].trackingId` |  |
| `data.carrierName` | `payload.packageDocumentDetails[].carrier.name` |  |
| `data.carrierServiceType` | `payload.packageDocumentDetails[].service.name` |  |
| `data.trackingUrl` | `payload.packageDocumentDetails[].trackingUrl` |  |
| `data.addOns` | **none** | Not echoed. |
| *(new)* | `payload.shipmentId` | [BC-LBL-03](#bc-lbl-03) |
| *(new)* | `payload.packageDocumentDetails[].packageDocuments[].contents` | [BC-LBL-04](#bc-lbl-04); The label itself (base64). |

## `getShippingEstimate`: `POST /v3/shipping/labels/shipping-estimates`

- **V4:** `POST /v4/fulfillment/shipping/shipment-rates`, operation `getRates` (shipping). SDK: TS `client.shipping.getRates` · Py `client.shipping.get_rates` · C# `client.Shipping.GetRates`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-LBL-01](#bc-lbl-01), [BC-LBL-02](#bc-lbl-02)

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `purchaseOrderId` | `channelDetails.marketplaceOrderDetails.purchaseOrderId` |  |
| `fromAddress.addressLines` | `shipFrom.addressLine1` | V3 array → addressLine1/2/3. |
| `fromAddress.city` | `shipFrom.city` |  |
| `fromAddress.state` | `shipFrom.stateOrRegion` |  |
| `fromAddress.postalCode` | `shipFrom.postalCode` |  |
| `fromAddress.countryCode` | `shipFrom.countryCode` |  |
| `toAddress.addressLines` | `shipTo.addressLine1` | [BC-LBL-01](#bc-lbl-01); V4 also requires shipTo.name. |
| `toAddress.city` | `shipTo.city` |  |
| `toAddress.state` | `shipTo.stateOrRegion` |  |
| `toAddress.postalCode` | `shipTo.postalCode` |  |
| `toAddress.countryCode` | `shipTo.countryCode` |  |
| `boxDimensions.boxDimensionUnit` | `packages[].dimensions.unit` | values: [dimensionUnit](#value-dimensionunit) |
| `boxDimensions.boxWeightUnit` | `packages[].weight.unit` | values: [weightUnit](#value-weightunit) |
| `boxDimensions.boxWeight` | `packages[].weight.value` |  |
| `boxItems[].sku` | `packages[].items[].sellerSku` |  |
| `boxItems[].quantity` | `packages[].items[].quantity` |  |
| `shipByDate` | `shipDate` | confidence: medium |
| `deliverByDate` | **none** | [BC-LBL-02](#bc-lbl-02) |
| `carriers` | `serviceSelection.carrierIds` | confidence: low |
| `packageType` | **none** | [BC-LBL-02](#bc-lbl-02) |
| `includeServicesNotMeetingDeliveryPromise` | **none** | V4 returns ineligibleRates separately. |
| `hasBattery` | `packages[].isHazmat` | confidence: low |
| `addOns` | **none** | Value-added services are listed per rate. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `data.estimates[].carrierName` | `payload.rates[].carrier.name` |  |
| `data.estimates[].name` | `payload.rates[].service.name` |  |
| `data.estimates[].estimatedRate` | `payload.rates[].totalCharge` |  |
| `data.estimates[].deliveryDate` | `payload.rates[].promise.deliveryWindow.end` | confidence: medium |
| `data.estimates[].isDeliveryPromiseFulfilled` | **none** | Rates that miss the promise come back in payload.ineligibleRates. |
| *(new)* | `payload.rates[].rateId` | Needed for purchaseShipment. |
| *(new)* | `payload.requestToken` | Needed for purchaseShipment. |

## `getLabelByTrackingAndCarrier`: `GET /v3/shipping/labels/carriers/{carrierShortName}/trackings/{trackingNo}`

- **V4:** `GET /v4/fulfillment/shipping/shipments/{shipment-id}/documents`, operation `getShipmentDocuments` (shipping). SDK: TS `client.shipping.getShipmentDocuments` · Py `client.shipping.get_shipment_documents` · C# `client.Shipping.GetShipmentDocuments`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-LBL-03](#bc-lbl-03)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `carrierShortName` | **none** | [BC-LBL-03](#bc-lbl-03) |
| `trackingNo` | **none** | [BC-LBL-03](#bc-lbl-03); Look up the stored shipmentId by tracking number. |
| *(new)* | `shipment-id` |  |

## `discardLabel`: `DELETE /v3/shipping/labels/carriers/{carrierShortName}/trackings/{trackingNo}`

- **V4:** `PUT /v4/fulfillment/shipping/shipments/{shipment-id}/cancel`, operation `cancelShipment` (shipping). SDK: TS `client.shipping.cancelShipment2` · Py `client.shipping.cancel_shipment2` · C# `client.Shipping.CancelShipment2`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-LBL-03](#bc-lbl-03), [BC-LBL-05](#bc-lbl-05)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `carrierShortName` | **none** | [BC-LBL-03](#bc-lbl-03) |
| `trackingNo` | **none** | [BC-LBL-03](#bc-lbl-03) |
| *(new)* | `shipment-id` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `data` | `payload.cancelled` | [BC-LBL-05](#bc-lbl-05) |
| *(new)* | `payload.cancellationStatus` | [BC-LBL-05](#bc-lbl-05) |

## Value translations

Translate values with these tables only. A value mapped to **none** has no V4 equivalent: raise it, never substitute.

### Value: dimensionUnit

Convert FT to inches (×12) before sending.

| V3 value | V4 value | Note |
|---|---|---|
| `IN` | `inches` | |
| `CM` | `centimeters` | |
| `FT` | **none** | |

### Value: weightUnit

| V3 value | V4 value | Note |
|---|---|---|
| `LB` | `lb` | |
| `KG` | `kg` | |
| `OZ` | `oz` | |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-LBL-01

**Labels need explicit ship-to addresses** — ℹ️ changed

- **V3:** Walmart filled the recipient from purchaseOrderId.
- **V4:** shipTo (name, address, country) is required; the PO goes in channelDetails.
- **Impact:** One extra order-address call per label; the masked buyer phone (BC-ORD-06) may not satisfy carriers that need a phone.
- **Agent action:** Raise it as informational; read the address from orders.getOrderAddress.

### BC-LBL-02

**Package type, line numbers, deliver-by date and add-on names not accepted** — ⚠️ lossy

- **V3:** packageType, boxItems[].lineNumber, deliverByDate, addOns (SIGNATURE, INSURANCE).
- **V4:** Packages are described by dimensions and weight; add-ons are per-rate value-added-service ids; no deliver-by filter.
- **Impact:** Carrier package selection (e.g. flat-rate boxes) and order-line attribution on the label change.
- **Agent action:** Raise it if the code relies on packageType or add-on names.

### BC-LBL-03

**Shipments are addressed by shipmentId** — ℹ️ changed

- **V3:** Labels fetched/voided by carrier short name + tracking number (or by PO).
- **V4:** getShipmentDocuments and cancelShipment take shipmentId only.
- **Impact:** Code must persist shipmentId when buying a label. Labels bought before the migration can't be addressed through V4.
- **Agent action:** Raise it. Keep the V3 calls for labels bought on V3.

### BC-LBL-04

**Label bytes come back in the purchase response** — ℹ️ changed

- **V3:** Label format chosen with the Accept header; separate download by PO.
- **V4:** requestedDocumentSpecification (PDF/PNG/ZPL203/ZPL300, size, dpi) on purchase; documents returned base64-encoded.
- **Impact:** Printing pipelines must decode base64 and pick the format up front.
- **Agent action:** Raise it as informational.

### BC-LBL-05

**Label cancellation can be pending or rejected** — ℹ️ changed

- **V3:** discardLabel returns true/false.
- **V4:** cancellationStatus CANCELLED | PENDING | REJECTED; eligibility depends on the carrier.
- **Impact:** Treating PENDING as success may double-ship or double-charge.
- **Agent action:** Raise it; handle PENDING explicitly.

