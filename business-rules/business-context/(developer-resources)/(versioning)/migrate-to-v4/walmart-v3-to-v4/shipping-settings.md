---
title: "Walmart V3 → V4: Fulfillment centers (ship nodes) and shipping templates"
---

# Fulfillment centers (ship nodes) and shipping templates: V3 → V4

Read [conventions.md](conventions.md) first. Auth, headers, pagination, errors and data types change on every call and are not repeated here.

V3 "fulfillment centers / ship nodes" are V4 **supply sources**. V3 shipping templates keep the same model in V4,
under `/v4/fulfillment/shipping-configuration/…`. The V4 spec names these as the V4 equivalents of V3
`getAllFulfillmentCenters` and `getAllShippingTemplates`.

- Ids move into the path: `{supply-source-id}`, `{shipping-template-id}`.
- V3 created several ship nodes in one call; V4 creates one supply source per call.
- Supply-source update and template delete return **204 with no body**.
- `updateShippingTemplate` **replaces** the whole template: send every shipping method and configuration, not only the changed ones.
- Simplified shipping settings and account-level shipping settings stay on V3.

## Operation map

| V3 call | V4 operation(s) | Kind | Confidence | Behaviour changes |
|---|---|---|---|---|
| `GET /v3/settings/shipping/shipnodes` <br>`getAllFulfillmentCenters` | `GET /v4/fulfillment/shipping-configuration/supply-sources` (`listSupplySources`) | direct | high | [BC-SET-01](#bc-set-01) |
| `POST /v3/settings/shipping/shipnodes` <br>`createFulfillmentCenter` | `POST /v4/fulfillment/shipping-configuration/supply-sources` (`createSupplySource`) | direct | high | [BC-SET-01](#bc-set-01) |
| `PUT /v3/settings/shipping/shipnodes` <br>`updateFulfillmentCenter` | `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}` (`updateSupplySource`) | direct | medium | [BC-SET-01](#bc-set-01) |
| `GET /v3/settings/shipping/templates` <br>`getAllShippingTemplates` | `GET /v4/fulfillment/shipping-configuration/shipping-templates` (`listShippingTemplates`) | direct | high | — |
| `GET /v3/settings/shipping/templates/{templateId}` <br>`getShippingTemplateDetails` | `GET /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`getShippingTemplateById`) | direct | high | — |
| `POST /v3/settings/shipping/templates` <br>`createShippingTemplates` | `POST /v4/fulfillment/shipping-configuration/shipping-templates` (`createShippingTemplate`) | direct | high | — |
| `PUT /v3/settings/shipping/templates/{templateId}` <br>`updateShippingTemplates` | `PUT /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`updateShippingTemplate`) | direct | high | [BC-SET-02](#bc-set-02) |
| `DELETE /v3/settings/shipping/templates/{templateId}` <br>`deleteShippingTemplateDetails` | `DELETE /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}` (`deleteShippingTemplate`) | direct | high | — |
| `GET /v3/settings/partnerprofile` <br>`getPartnerConfigurations` | `GET /v4/sellers/account` (`getAccount`) | partial | medium | [BC-SET-03](#bc-set-03) |

### V3 calls in this area with no V4 equivalent

Removing any of these is a behaviour change: raise it (see [index.md](index.md#raising-behaviour-changes)). Leave the V3 call in place until the user decides; see [no-v4-equivalent.md](no-v4-equivalent.md).

| V3 call | Why | Closest V4 capability (not a drop-in) |
|---|---|---|
| `POST /v3/settings/shipping/3plshipnodes` <br>`associate3PFulfillmentCenter` | No 3PL association API in V4. | — |
| `GET /v3/settings/shipping/3plproviders` <br>`get3PFulfillmentProviders` | No 3PL provider list in V4. | — |
| `GET /v3/settings/shippingprofile` <br>`getShippingConfigurations` | No shipping-profile read in V4. | — |
| `GET /v3/settings/shipping/templates/activationStatus` <br>`getShippingTemplateActivationStatus` | No template activation-status read in V4. | — |
| `GET /v3/settings/shipping/shipnodes/coverage` <br>`getCoverageForFulfillmentCenters` | No ship-node coverage API in V4. | — |
| `GET /v3/settings/shipping/carriers` <br>`getCarrierMethods` | No carrier-method list in V4. | — |
| `GET /v3/settings/shipping/account` <br>`getAccountLevelSettings` | No account-level shipping settings in V4 (also its POST/PUT siblings). | — |
| `GET /v3/settings/shipping/simplifiedshippingsettings` <br>`getSimplifiedShippingSettings` | Simplified shipping settings are not in V4 yet. | — |
| `POST /v3/settings/shipping/simplifiedshippingsettings/account` <br>`createSimplifiedShippingSettings` | Not in V4 yet. | — |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/account` <br>`updateSimplifiedShippingSettings` | Not in V4 yet. | — |
| `PUT /v3/settings/shipping/simplifiedshippingsettings/fulfillmentcenter` <br>`updateFCLevelSimplifiedShippingSettings` | Not in V4 yet. | — |
| `POST /v3/feeds` <br>`bulkMigrateOffersForSimplifiedShippingSettings` | Not in V4 yet. | — |

## `getAllFulfillmentCenters`: `GET /v3/settings/shipping/shipnodes`

- **V4:** `GET /v4/fulfillment/shipping-configuration/supply-sources`, operation `listSupplySources` (shipping-management). SDK: TS `client.supplySourceApi.listSupplySources` · Py `client.supply_source_api.list_supply_sources` · C# `client.SupplySourceApi.ListSupplySources`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-SET-01](#bc-set-01)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `includeCalendarDayConfiguration` | **none** | V4 always returns configuration. |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `[]` | `[]` |  | Fields: see [field set `ship_node`](#fields-ship-node) below, relative to these roots.

## `createFulfillmentCenter`: `POST /v3/settings/shipping/shipnodes`

- **V4:** `POST /v4/fulfillment/shipping-configuration/supply-sources`, operation `createSupplySource` (shipping-management). SDK: TS `client.supplySourceApi.createSupplySource` · Py `client.supply_source_api.create_supply_source` · C# `client.SupplySourceApi.CreateSupplySource`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-SET-01](#bc-set-01)

One createSupplySource call per V3 shipNode[] entry. The response holds only supplySourceId and supplySourceCode; read the rest with getSupplySource.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipNodeHeader` | **none** | No header object in V4. |
| `shipNode[]` | — |  | Fields: see [field set `ship_node_write`](#fields-ship-node-write) below, relative to these roots.

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `[].shipNode` | `supplySourceId` |  |
| `[].customNodeId` | `supplySourceCode` |  |

## `updateFulfillmentCenter`: `PUT /v3/settings/shipping/shipnodes`

- **V4:** `PUT /v4/fulfillment/shipping-configuration/supply-sources/{supply-source-id}`, operation `updateSupplySource` (shipping-management). SDK: TS `client.supplySourceApi.updateSupplySource` · Py `client.supply_source_api.update_supply_source` · C# `client.SupplySourceApi.UpdateSupplySource`
- **Kind:** direct; **confidence:** medium
- **Behaviour changes to raise:** [BC-SET-01](#bc-set-01)

Path id = the V3 shipNode.shipNode value. To change only status, use updateSupplySourceStatus (ACTIVE|INACTIVE). Success is 204 with no body.

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `shipNodeHeader` | **none** | No header object in V4. |
| `shipNode.shipNode` | **none** | Moves to the path: supply-source-id. |
| `shipNode.shipNodeName` | `alias` | confidence: medium |
| `shipNode.customNodeId` | `supplySourceCode` | confidence: medium |
| `shipNode.status` | `status` |  |
| `shipNode.timeZone` | `configuration.timeZone` |  |
| `shipNode.postalAddress.addressLine1` | `address.addressLine1` |  |
| `shipNode.postalAddress.city` | `address.city` |  |
| `shipNode.distributorSupportedServices` | **none** | [BC-SET-01](#bc-set-01) |

## `getAllShippingTemplates`: `GET /v3/settings/shipping/templates`

- **V4:** `GET /v4/fulfillment/shipping-configuration/shipping-templates`, operation `listShippingTemplates` (shipping-management). SDK: TS `client.shippingTemplateApi.listShippingTemplates` · Py `client.shipping_template_api.list_shipping_templates` · C# `client.ShippingTemplateApi.ListShippingTemplates`
- **Kind:** direct; **confidence:** high

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `totalRecords` | **none** | Not returned; V4 pages with payload.nextToken. |
| `shippingTemplates[].id` | `payload.items[].shippingTemplateId` |  |
| `shippingTemplates[].name` | `payload.items[].name` |  |
| `shippingTemplates[].type` | `payload.items[].type` |  |
| `shippingTemplates[].status` | `payload.items[].status` |  |
| `shippingTemplates[].rateModelType` | `payload.items[].rateModelType` |  |
| `shippingTemplates[].createdBy` | `payload.items[].createdBy` |  |
| `shippingTemplates[].modifiedBy` | `payload.items[].modifiedBy` |  |
| `shippingTemplates[].createdDate` | **none** | Not returned. |
| `shippingTemplates[].modifiedDate` | **none** | Not returned. |

## `getShippingTemplateDetails`: `GET /v3/settings/shipping/templates/{templateId}`

- **V4:** `GET /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`, operation `getShippingTemplateById` (shipping-management). SDK: TS `client.shippingTemplateApi.getShippingTemplateById` · Py `client.shipping_template_api.get_shipping_template_by_id` · C# `client.ShippingTemplateApi.GetShippingTemplateById`
- **Kind:** direct; **confidence:** high

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `templateId` | `shipping-template-id` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `id` | `shippingTemplateId` |  |
| `name` | `name` |  |
| `shippingMethods` | `shippingMethods` |  |

## `createShippingTemplates`: `POST /v3/settings/shipping/templates`

- **V4:** `POST /v4/fulfillment/shipping-configuration/shipping-templates`, operation `createShippingTemplate` (shipping-management). SDK: TS `client.shippingTemplateApi.createShippingTemplate` · Py `client.shipping_template_api.create_shipping_template` · C# `client.ShippingTemplateApi.CreateShippingTemplate`
- **Kind:** direct; **confidence:** high

type DEFAULT is rejected with 400 (DEFAULT templates are system-created).

**Request body**

| V3 field | V4 field | How |
|---|---|---|
| `name` | `name` |  |
| `type` | `type` |  |
| `rateModelType` | `rateModelType` |  |
| `status` | `status` |  |
| `shippingMethods[].shipMethod` | `shippingMethods[].shipMethod` |  |
| `shippingMethods[].status` | `shippingMethods[].status` |  |
| `shippingMethods[].configurations` | `shippingMethods[].configurations` |  |

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `id` | `shippingTemplateId` |  |

## `updateShippingTemplates`: `PUT /v3/settings/shipping/templates/{templateId}`

- **V4:** `PUT /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`, operation `updateShippingTemplate` (shipping-management). SDK: TS `client.shippingTemplateApi.updateShippingTemplate` · Py `client.shipping_template_api.update_shipping_template` · C# `client.ShippingTemplateApi.UpdateShippingTemplate`
- **Kind:** direct; **confidence:** high
- **Behaviour changes to raise:** [BC-SET-02](#bc-set-02)

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `templateId` | `shipping-template-id` |  |

## `deleteShippingTemplateDetails`: `DELETE /v3/settings/shipping/templates/{templateId}`

- **V4:** `DELETE /v4/fulfillment/shipping-configuration/shipping-templates/{shipping-template-id}`, operation `deleteShippingTemplate` (shipping-management). SDK: TS `client.shippingTemplateApi.deleteShippingTemplate` · Py `client.shipping_template_api.delete_shipping_template` · C# `client.ShippingTemplateApi.DeleteShippingTemplate`
- **Kind:** direct; **confidence:** high

204 with no body; V3 echoed the template id.

**Parameters**

| V3 | V4 | How |
|---|---|---|
| `templateId` | `shipping-template-id` |  |

## `getPartnerConfigurations`: `GET /v3/settings/partnerprofile`

- **V4:** `GET /v4/sellers/account`, operation `getAccount` (sellers). SDK: TS `client.sellers.getAccount` · Py `client.sellers.get_account` · C# `client.Sellers.GetAccount`
- **Kind:** partial; **confidence:** medium
- **Behaviour changes to raise:** [BC-SET-03](#bc-set-03)

**Response**

| V3 field | V4 field | How |
|---|---|---|
| `partner.partnerId` | `sellerId` | confidence: medium |
| `partner.partnerName` | `businessName` |  |
| `partner.partnerDisplayName` | **none** | [BC-SET-03](#bc-set-03) |
| `partner.partnerStoreId` | **none** | [BC-SET-03](#bc-set-03) |
| `partner.businessRegNumber` | **none** | [BC-SET-03](#bc-set-03) |
| `partner.countryOfIncorporation` | **none** | [BC-SET-03](#bc-set-03) |
| `configurations` | **none** | [BC-SET-03](#bc-set-03) |

## Fields: ship-node

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `shipNode` | `supplySourceId` |  |
| `customNodeId` | `supplySourceCode` | confidence: medium |
| `shipNodeName` | `alias` | confidence: medium |
| `nodeType` | `nodeType` |  |
| `status` | `status` |  |
| `timeZone` | `configuration.timeZone` |  |
| `postalAddress.addressLine1` | `address.addressLine1` |  |
| `postalAddress.city` | `address.city` |  |
| `postalAddress.state` | `address.stateOrRegion` |  |
| `postalAddress.country` | `address.countryCode` | confidence: medium; V4 expects a country code. |
| `postalAddress.postalCode` | `address.postalCode` |  |
| `calendarDayConfiguration.standardProcessingSchedule` | `configuration.operationalConfiguration.operatingHoursByDay` | confidence: medium; Same day keys (sunday…saturday); V4 day objects carry isWorkingDay and cutOffTime. |
| `calendarDayConfiguration.additionalDaysOff` | `configuration.operationalConfiguration.additionalDaysOff` |  |
| `calendarDayConfiguration.carrierWeekendCalendar` | **none** | [BC-SET-01](#bc-set-01) |
| `distributorSupportedServices` | **none** | [BC-SET-01](#bc-set-01) |
| `shippingDetails` | **none** | [BC-SET-01](#bc-set-01) |

## Fields: ship-node-write

Paths are relative to the roots given in the operation tables above.

| V3 field | V4 field | How |
|---|---|---|
| `shipNodeName` | `alias` | confidence: medium |
| `customNodeId` | `supplySourceCode` | Required in V4. |
| `status` | `status` |  |
| `timeZone` | `configuration.timeZone` |  |
| `postalAddress` | `address` |  |
| `calendarDayConfiguration.standardProcessingSchedule` | `configuration.operationalConfiguration.operatingHoursByDay` | confidence: medium |
| `calendarDayConfiguration.additionalDaysOff` | `configuration.operationalConfiguration.additionalDaysOff` |  |
| `distributorSupportedServices` | **none** | [BC-SET-01](#bc-set-01) |
| `shippingDetails` | **none** | [BC-SET-01](#bc-set-01) |

## Behaviour changes

Follow the protocol in [index.md](index.md#raising-behaviour-changes): every change below that the code touches goes into the migration report, and 🛑 blocking ones stop the migration of that code path until the user decides.

### BC-SET-01

**Ship-node settings not carried by supply sources** — ⚠️ lossy

- **V3:** distributorSupportedServices, shippingDetails (two-day shipping regions), carrierWeekendCalendar; bulk create of several nodes.
- **V4:** Supply sources carry code, alias, type, status, address and operating hours/days off only; one per call.
- **Impact:** Two-day-shipping coverage and carrier weekend pickup settings can't be managed through V4.
- **Agent action:** Raise it if the code sets these fields.

### BC-SET-02

**Template update is a full replace** — ℹ️ changed

- **V3:** PUT /v3/settings/shipping/templates/{id}
- **V4:** PUT replaces the template; send every method and configuration.
- **Impact:** Partial updates silently delete omitted methods.
- **Agent action:** Read-modify-write: fetch the template, change it, send it whole. Raise it as informational.

### BC-SET-03

**Partner profile reduced to the seller account** — ⚠️ lossy

- **V3:** partner (id, name, display name, store id, registration number, country) and configurations[] (feed throttles, status).
- **V4:** sellers.getAccount: sellerId, businessName, email, accountStatus, sellerType, createdAt.
- **Impact:** Feed throttle limits and store ids are no longer available.
- **Agent action:** Raise it if the code reads them.

