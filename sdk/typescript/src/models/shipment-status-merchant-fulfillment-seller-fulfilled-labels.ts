import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShipmentStatusMerchantFulfillmentSellerFulfilledLabels = {
  Purchased: "PURCHASED",
  Refunded: "REFUNDED",
  Shipped: "SHIPPED",
} as const;
export type ShipmentStatusMerchantFulfillmentSellerFulfilledLabels =
  | (typeof ShipmentStatusMerchantFulfillmentSellerFulfilledLabels)[keyof typeof ShipmentStatusMerchantFulfillmentSellerFulfilledLabels]
  | (string & {});

export const shipmentStatusMerchantFulfillmentSellerFulfilledLabelsSchema: EnumSchema<ShipmentStatusMerchantFulfillmentSellerFulfilledLabels> =
  s.enumOf<ShipmentStatusMerchantFulfillmentSellerFulfilledLabels>(
    ShipmentStatusMerchantFulfillmentSellerFulfilledLabels,
  );
