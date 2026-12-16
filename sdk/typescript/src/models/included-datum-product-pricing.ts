import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludedDatumProductPricing = {
  FeaturedBuyingOptions: "featuredBuyingOptions",
  ReferencePrices: "referencePrices",
  LowestPricedOffers: "lowestPricedOffers",
  SimilarItems: "similarItems",
} as const;
export type IncludedDatumProductPricing =
  | (typeof IncludedDatumProductPricing)[keyof typeof IncludedDatumProductPricing]
  | (string & {});

export const includedDatumProductPricingSchema: EnumSchema<IncludedDatumProductPricing> =
  s.enumOf<IncludedDatumProductPricing>(IncludedDatumProductPricing);
