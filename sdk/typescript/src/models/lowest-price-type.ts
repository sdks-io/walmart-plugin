import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fulfillmentChannelLowestPriceTypeSchema,
  type FulfillmentChannelLowestPriceType,
} from "./fulfillment-channel-lowest-price-type.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "./offer-customer-type.js";

/** Lowest price for a condition, fulfillment channel, and applicable offer type. */
export type LowestPriceType = {
  /** Indicates the item condition. Examples include New, Restored, and Pre-Owned. */
  condition: string;
  /**
   * Indicates whether the item is fulfilled by Walmart Fulfillment Services (WFS) or by the seller.
   */
  fulfillmentChannel: FulfillmentChannelLowestPriceType;
  /**
   * Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`).
   */
  offerType?: OfferCustomerType;
  /** Indicates the quantity at which this price becomes active. */
  quantityTier?: number;
  /** Currency type and monetary value. */
  landedPrice?: MoneyType;
  /** Currency type and monetary value. */
  listingPrice: MoneyType;
  /** Currency type and monetary value. */
  shipping?: MoneyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lowestPriceTypeSchema: Schema<LowestPriceType> = s.object<LowestPriceType>(
  {
    condition: s.string(),
    fulfillmentChannel: fulfillmentChannelLowestPriceTypeSchema,
    offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
    quantityTier: s.optional(s.int()),
    landedPrice: s.optional(s.lazy(() => moneyTypeSchema)),
    listingPrice: moneyTypeSchema,
    shipping: s.optional(s.lazy(() => moneyTypeSchema)),
    _keysMap: {
      landedPrice: "LandedPrice",
      listingPrice: "ListingPrice",
      shipping: "Shipping",
    },
  },
  { additionalProperties: s.json() },
);
