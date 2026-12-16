import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "./offer-customer-type.js";
import { priceTypeSchema, type PriceType } from "./price-type.js";

/** Competitive price information for an offer. */
export type CompetitivePriceType = {
  /**
   * Pricing model identifier for the competitive price. Supported values are `BUYBOX` for the
   * requester's buy-box price and `COMPETITIVE` for the lowest competitor price.
   */
  competitivePriceId: string;
  /** Price information for an offer. `LandedPrice` is the sum of `ListingPrice` and `Shipping`. */
  price: PriceType;
  /** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
  condition?: string;
  /** Indicates the subcondition of the item. */
  subcondition?: string;
  /**
   * Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`).
   */
  offerType?: OfferCustomerType;
  /** Indicates the quantity at which this price becomes active. */
  quantityTier?: number;
  /** Name of the seller associated with the offer. */
  sellerName?: string;
  /**
   * Indicates whether the pricing information is for an offer listing that belongs to the
   * requester.
   */
  belongsToRequester?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const competitivePriceTypeSchema: Schema<CompetitivePriceType> = s.object<CompetitivePriceType>(
  {
    competitivePriceId: s.string(),
    price: priceTypeSchema,
    condition: s.optional(s.string()),
    subcondition: s.optional(s.string()),
    offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
    quantityTier: s.optional(s.int()),
    sellerName: s.optional(s.string()),
    belongsToRequester: s.optional(s.boolean()),
    _keysMap: {
      competitivePriceId: "CompetitivePriceId",
      price: "Price",
    },
  },
  { additionalProperties: s.json() },
);
