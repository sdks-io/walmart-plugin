import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { competitivePriceTypeSchema, type CompetitivePriceType } from "./competitive-price-type.js";
import { offerListingCountTypeSchema, type OfferListingCountType } from "./offer-listing-count-type.js";

/** Competitive prices and offer-listing counts for the item. */
export type CompetitivePricingType = {
  /** Competitive prices returned for the item. */
  competitivePrices: CompetitivePriceType[];
  /** Number of active offer listings for the item, by condition. */
  numberOfOfferListings: OfferListingCountType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const competitivePricingTypeSchema: Schema<CompetitivePricingType> = s.object<CompetitivePricingType>(
  {
    competitivePrices: s.array(s.lazy(() => competitivePriceTypeSchema)),
    numberOfOfferListings: s.array(s.lazy(() => offerListingCountTypeSchema)),
    _keysMap: {
      competitivePrices: "CompetitivePrices",
      numberOfOfferListings: "NumberOfOfferListings",
    },
  },
  { additionalProperties: s.json() },
);
