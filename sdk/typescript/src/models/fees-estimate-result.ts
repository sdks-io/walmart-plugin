import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feesEstimateErrorSchema, type FeesEstimateError } from "./fees-estimate-error.js";
import { feesEstimateIdentifierSchema, type FeesEstimateIdentifier } from "./fees-estimate-identifier.js";
import { feesEstimateSchema, type FeesEstimate } from "./fees-estimate.js";
import { statusProductFeesSchema, type StatusProductFees } from "./status-product-fees.js";

/**
 * Fee estimate result for one item, including the outcome, estimated fees, or error information.
 */
export type FeesEstimateResult = {
  /** Outcome of the fee estimate. */
  status?: StatusProductFees;
  /** Item identifier and request information associated with the fee estimate result. */
  feesEstimateIdentifier?: FeesEstimateIdentifier;
  /** Estimated fees for the item, including the total estimate and individual fee components. */
  feesEstimate?: FeesEstimate;
  /** Error information returned when a fee estimate cannot be calculated. */
  error?: FeesEstimateError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateResultSchema: Schema<FeesEstimateResult> = s.object<FeesEstimateResult>(
  {
    status: s.optional(s.lazy(() => statusProductFeesSchema)),
    feesEstimateIdentifier: s.optional(s.lazy(() => feesEstimateIdentifierSchema)),
    feesEstimate: s.optional(s.lazy(() => feesEstimateSchema)),
    error: s.optional(s.lazy(() => feesEstimateErrorSchema)),
    _keysMap: {
      status: "Status",
      feesEstimateIdentifier: "FeesEstimateIdentifier",
      feesEstimate: "FeesEstimate",
      error: "Error",
    },
  },
  { additionalProperties: s.json() },
);
