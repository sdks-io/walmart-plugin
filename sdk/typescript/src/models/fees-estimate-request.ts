import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  optionalFulfillmentProgramSchema,
  type OptionalFulfillmentProgram,
} from "./optional-fulfillment-program.js";
import { priceToEstimateFeesSchema, type PriceToEstimateFees } from "./price-to-estimate-fees.js";

/** Pricing and fulfillment information used to estimate fees for an item. */
export type FeesEstimateRequest = {
  /** Marketplace identifier. */
  marketplaceId: string;
  /**
   * Indicates whether Walmart Fulfillment Services (WFS) fulfills the item. `true` indicates WFS
   * fulfillment; `false` indicates seller fulfillment.
   */
  isWalmartFulfilled: boolean;
  /** Price information used to estimate fees. */
  priceToEstimateFees: PriceToEstimateFees;
  /**
   * Identifier provided in the request and returned in SellerInputIdentifier to correlate the fee
   * estimate result with the request.
   */
  identifier?: string;
  /** Fulfillment program used for the fee estimate. */
  optionalFulfillmentProgram?: OptionalFulfillmentProgram;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateRequestSchema: Schema<FeesEstimateRequest> = s.object<FeesEstimateRequest>(
  {
    marketplaceId: s.string(),
    isWalmartFulfilled: s.boolean(),
    priceToEstimateFees: priceToEstimateFeesSchema,
    identifier: s.optional(s.string()),
    optionalFulfillmentProgram: s.optional(s.lazy(() => optionalFulfillmentProgramSchema)),
    _keysMap: {
      marketplaceId: "MarketplaceId",
      isWalmartFulfilled: "IsWalmartFulfilled",
      priceToEstimateFees: "PriceToEstimateFees",
      identifier: "Identifier",
      optionalFulfillmentProgram: "OptionalFulfillmentProgram",
    },
  },
  { additionalProperties: s.json() },
);
