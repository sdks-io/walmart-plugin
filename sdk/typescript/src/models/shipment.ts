import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  type AddressMerchantFulfillmentSellerFulfilledLabels,
} from "./address-merchant-fulfillment-seller-fulfilled-labels.js";
import {
  itemMerchantFulfillmentSellerFulfilledLabelsInternalSchema,
  itemMerchantFulfillmentSellerFulfilledLabelsSchema,
  type ItemMerchantFulfillmentSellerFulfilledLabels,
} from "./item-merchant-fulfillment-seller-fulfilled-labels.js";
import { labelSchema, type Label } from "./label.js";
import { moneySchema, type Money } from "./money.js";
import { packageDimensionsSchema, type PackageDimensions } from "./package-dimensions.js";
import {
  shipmentStatusMerchantFulfillmentSellerFulfilledLabelsSchema,
  type ShipmentStatusMerchantFulfillmentSellerFulfilledLabels,
} from "./shipment-status-merchant-fulfillment-seller-fulfilled-labels.js";
import { shippingServiceSchema, type ShippingService } from "./shipping-service.js";
import { weightSchema, type Weight } from "./weight.js";

export type Shipment = {
  shipmentId: string;
  orderId?: string;
  sellerOrderId?: string;
  itemList?: ItemMerchantFulfillmentSellerFulfilledLabels[];
  shipFromAddress?: AddressMerchantFulfillmentSellerFulfilledLabels;
  shipToAddress?: AddressMerchantFulfillmentSellerFulfilledLabels;
  packageDimensions?: PackageDimensions;
  weight?: Weight;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  insurance?: Money;
  shippingService?: ShippingService;
  label?: Label;
  shipmentStatus: ShipmentStatusMerchantFulfillmentSellerFulfilledLabels;
  createdDate?: Date;
  lastUpdatedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shipmentProperties: s.Shape<Shipment> = {
  shipmentId: s.string(),
  orderId: s.optional(s.string()),
  sellerOrderId: s.optional(s.string()),
  itemList: s.optional(s.array(s.lazy(() => itemMerchantFulfillmentSellerFulfilledLabelsInternalSchema))),
  shipFromAddress: s.optional(s.lazy(() => addressMerchantFulfillmentSellerFulfilledLabelsSchema)),
  shipToAddress: s.optional(s.lazy(() => addressMerchantFulfillmentSellerFulfilledLabelsSchema)),
  packageDimensions: s.optional(s.lazy(() => packageDimensionsSchema)),
  weight: s.optional(s.lazy(() => weightSchema)),
  insurance: s.optional(s.lazy(() => moneySchema)),
  shippingService: s.optional(s.lazy(() => shippingServiceSchema)),
  label: s.optional(s.lazy(() => labelSchema)),
  shipmentStatus: shipmentStatusMerchantFulfillmentSellerFulfilledLabelsSchema,
  createdDate: s.optional(s.dateTime()),
  lastUpdatedDate: s.optional(s.dateTime()),
};

export const shipmentInternalSchema: Schema<Shipment> = s.object<Shipment>(shipmentProperties, {
  additionalProperties: s.json(),
});

export const shipmentSchema: Schema<Shipment> = s.lazySchema(() =>
  s.object<Shipment>(
    {
      ...shipmentProperties,
      itemList: s.optional(s.array(s.lazy(() => itemMerchantFulfillmentSellerFulfilledLabelsSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
