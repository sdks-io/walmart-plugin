import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Number of offer listings for an item condition. */
export type OfferListingCountType = {
  /** Number of offer listings for the specified item condition. */
  count: number;
  /** Item condition associated with the offer count. */
  condition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerListingCountTypeSchema: Schema<OfferListingCountType> = s.object<OfferListingCountType>(
  {
    count: s.int(),
    condition: s.string(),
    _keysMap: {
      count: "Count",
    },
  },
  { additionalProperties: s.json() },
);
