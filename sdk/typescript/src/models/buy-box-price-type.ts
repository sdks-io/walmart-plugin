import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "./offer-customer-type.js";

/** Buy Box price information for an item condition and applicable offer type. */
export type BuyBoxPriceType = {
  /** Indicates the item condition. Examples include New, Restored, and Pre-Owned. */
  condition: string;
  /**
   * Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`).
   */
  offerType?: OfferCustomerType;
  /** Indicates the quantity at which this price becomes active. */
  quantityTier?: number;
  /** Currency type and monetary value. */
  landedPrice: MoneyType;
  /** Currency type and monetary value. */
  listingPrice: MoneyType;
  /** Currency type and monetary value. */
  shipping: MoneyType;
  /** Name of the seller associated with the offer. */
  sellerName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyBoxPriceTypeSchema: Schema<BuyBoxPriceType> = s.object<BuyBoxPriceType>(
  {
    condition: s.string(),
    offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
    quantityTier: s.optional(s.int()),
    landedPrice: moneyTypeSchema,
    listingPrice: moneyTypeSchema,
    shipping: moneyTypeSchema,
    sellerName: s.optional(s.string()),
    _keysMap: {
      landedPrice: "LandedPrice",
      listingPrice: "ListingPrice",
      shipping: "Shipping",
    },
  },
  { additionalProperties: s.json() },
);
