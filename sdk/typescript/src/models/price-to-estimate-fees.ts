import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeProductFeesSchema, type MoneyTypeProductFees } from "./money-type-product-fees.js";
import { pointsProductFeesSchema, type PointsProductFees } from "./points-product-fees.js";

/** Price information used to estimate fees. */
export type PriceToEstimateFees = {
  /** Monetary amount and currency. */
  listingPrice: MoneyTypeProductFees;
  /** Monetary amount and currency. */
  shipping?: MoneyTypeProductFees;
  /** Walmart Rewards points information used in the fee estimate. */
  points?: PointsProductFees;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceToEstimateFeesSchema: Schema<PriceToEstimateFees> = s.object<PriceToEstimateFees>(
  {
    listingPrice: moneyTypeProductFeesSchema,
    shipping: s.optional(s.lazy(() => moneyTypeProductFeesSchema)),
    points: s.optional(s.lazy(() => pointsProductFeesSchema)),
    _keysMap: {
      listingPrice: "ListingPrice",
      shipping: "Shipping",
      points: "Points",
    },
  },
  { additionalProperties: s.json() },
);
