import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fulfillmentTypeProductPricingSchema,
  type FulfillmentTypeProductPricing,
} from "./fulfillment-type-product-pricing.js";

/** Identifies an offer by marketplace, seller, seller SKU, and fulfillment type. */
export type OfferIdentifier = {
  /** Walmart Marketplace identifier associated with the offer. */
  marketplaceId?: string;
  /** Seller identifier associated with the offer. */
  sellerId?: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sku?: string;
  /** Fulfillment type for the offer. Possible values are `WFS` and `SELLER`. */
  fulfillmentType?: FulfillmentTypeProductPricing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerIdentifierSchema: Schema<OfferIdentifier> = s.object<OfferIdentifier>(
  {
    marketplaceId: s.optional(s.string()),
    sellerId: s.optional(s.string()),
    sku: s.optional(s.string()),
    fulfillmentType: s.optional(s.lazy(() => fulfillmentTypeProductPricingSchema)),
  },
  { additionalProperties: s.json() },
);
