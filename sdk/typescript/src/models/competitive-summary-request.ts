import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  includedDatumProductPricingSchema,
  type IncludedDatumProductPricing,
} from "./included-datum-product-pricing.js";

/**
 * Competitive summary request for a single Walmart item. Does not carry a marketplaceId -- the
 * marketplace is resolved from the gateway-derived tenant context (x-o-tenant), same as every other
 * pricing endpoint. See PricingValidation#currentMarketplaceId.
 */
export type CompetitiveSummaryRequest = {
  /** Walmart Item ID that identifies the item. */
  walmartItemId: string;
  /** Competitive pricing data to include for the item. */
  includedData: IncludedDatumProductPricing[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const competitiveSummaryRequestSchema: Schema<CompetitiveSummaryRequest> =
  s.object<CompetitiveSummaryRequest>(
    {
      walmartItemId: s.string(),
      includedData: s.array(s.lazy(() => includedDatumProductPricingSchema)),
    },
    { additionalProperties: s.json() },
  );
