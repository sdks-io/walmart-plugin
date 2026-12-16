import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";

/** Price information for an offer. `LandedPrice` is the sum of `ListingPrice` and `Shipping`. */
export type PriceType = {
  /** Currency type and monetary value. */
  landedPrice?: MoneyType;
  /** Currency type and monetary value. */
  listingPrice: MoneyType;
  /** Currency type and monetary value. */
  shipping?: MoneyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceTypeSchema: Schema<PriceType> = s.object<PriceType>(
  {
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
