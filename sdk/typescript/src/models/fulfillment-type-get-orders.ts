import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FulfillmentTypeGetOrders = {
  SellerFulfilled: "SellerFulfilled",
  Wfs: "WFS",
} as const;
export type FulfillmentTypeGetOrders =
  | (typeof FulfillmentTypeGetOrders)[keyof typeof FulfillmentTypeGetOrders]
  | (string & {});

export const fulfillmentTypeGetOrdersSchema: EnumSchema<FulfillmentTypeGetOrders> =
  s.enumOf<FulfillmentTypeGetOrders>(FulfillmentTypeGetOrders);
