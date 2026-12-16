import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Fulfillment type for the offer. Possible values are `WFS` and `SELLER`. */
export const FulfillmentTypeProductPricing = {
  Wfs: "WFS",
  Seller: "SELLER",
} as const;
export type FulfillmentTypeProductPricing =
  | (typeof FulfillmentTypeProductPricing)[keyof typeof FulfillmentTypeProductPricing]
  | (string & {});

export const fulfillmentTypeProductPricingSchema: EnumSchema<FulfillmentTypeProductPricing> =
  s.enumOf<FulfillmentTypeProductPricing>(FulfillmentTypeProductPricing);
