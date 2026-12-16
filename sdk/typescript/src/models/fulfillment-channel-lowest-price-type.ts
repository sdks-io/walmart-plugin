import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the item is fulfilled by Walmart Fulfillment Services (WFS) or by the seller.
 */
export const FulfillmentChannelLowestPriceType = {
  Wfs: "WFS",
  Seller: "SELLER",
} as const;
export type FulfillmentChannelLowestPriceType =
  | (typeof FulfillmentChannelLowestPriceType)[keyof typeof FulfillmentChannelLowestPriceType]
  | (string & {});

export const fulfillmentChannelLowestPriceTypeSchema: EnumSchema<FulfillmentChannelLowestPriceType> =
  s.enumOf<FulfillmentChannelLowestPriceType>(FulfillmentChannelLowestPriceType);
