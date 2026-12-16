import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Competitive summary information returned for a Walmart item. */
export type CompetitiveSummaryResponseBody = {
  /** Walmart Item ID that identifies the item. */
  walmartItemId?: string;
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId?: string;
  /** Featured buying options returned for the item. */
  featuredBuyingOptions?: Record<string, unknown>[];
  /** Lowest-priced offers returned for the item, grouped by condition. */
  lowestPricedOffers?: Record<string, unknown>[];
  /** Reference prices returned for the item. */
  referencePrices?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const competitiveSummaryResponseBodySchema: Schema<CompetitiveSummaryResponseBody> =
  s.object<CompetitiveSummaryResponseBody>(
    {
      walmartItemId: s.optional(s.string()),
      marketplaceId: s.optional(s.string()),
      featuredBuyingOptions: s.optional(s.array(s.record(s.string(), s.unknown()))),
      lowestPricedOffers: s.optional(s.array(s.record(s.string(), s.unknown()))),
      referencePrices: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
