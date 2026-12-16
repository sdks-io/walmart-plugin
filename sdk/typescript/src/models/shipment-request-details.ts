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
import { packageDimensionsSchema, type PackageDimensions } from "./package-dimensions.js";
import { shippingServiceOptionsSchema, type ShippingServiceOptions } from "./shipping-service-options.js";
import { weightSchema, type Weight } from "./weight.js";

export type ShipmentRequestDetails = {
  /** Walmart Purchase Order ID */
  purchaseOrderId: string;
  sellerOrderId?: string;
  itemList?: ItemMerchantFulfillmentSellerFulfilledLabels[];
  shipFromAddress: AddressMerchantFulfillmentSellerFulfilledLabels;
  shipToAddress: AddressMerchantFulfillmentSellerFulfilledLabels;
  packageDimensions: PackageDimensions;
  weight: Weight;
  shipDate: Date;
  shippingServiceOptions: ShippingServiceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shipmentRequestDetailsProperties: s.Shape<ShipmentRequestDetails> = {
  purchaseOrderId: s.string(),
  sellerOrderId: s.optional(s.string()),
  itemList: s.optional(s.array(s.lazy(() => itemMerchantFulfillmentSellerFulfilledLabelsInternalSchema))),
  shipFromAddress: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  shipToAddress: addressMerchantFulfillmentSellerFulfilledLabelsSchema,
  packageDimensions: packageDimensionsSchema,
  weight: weightSchema,
  shipDate: s.dateTime(),
  shippingServiceOptions: shippingServiceOptionsSchema,
};

export const shipmentRequestDetailsInternalSchema: Schema<ShipmentRequestDetails> =
  s.object<ShipmentRequestDetails>(shipmentRequestDetailsProperties, { additionalProperties: s.json() });

export const shipmentRequestDetailsSchema: Schema<ShipmentRequestDetails> = s.lazySchema(() =>
  s.object<ShipmentRequestDetails>(
    {
      ...shipmentRequestDetailsProperties,
      itemList: s.optional(s.array(s.lazy(() => itemMerchantFulfillmentSellerFulfilledLabelsSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
