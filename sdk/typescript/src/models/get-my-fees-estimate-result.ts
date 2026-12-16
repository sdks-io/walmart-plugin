import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feesEstimateResultSchema, type FeesEstimateResult } from "./fees-estimate-result.js";

/** Fee estimate result returned for a single-item request. */
export type GetMyFeesEstimateResult = {
  /**
   * Fee estimate result for one item, including the outcome, estimated fees, or error information.
   */
  feesEstimateResult?: FeesEstimateResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMyFeesEstimateResultSchema: Schema<GetMyFeesEstimateResult> =
  s.object<GetMyFeesEstimateResult>(
    {
      feesEstimateResult: s.optional(s.lazy(() => feesEstimateResultSchema)),
      _keysMap: {
        feesEstimateResult: "FeesEstimateResult",
      },
    },
    { additionalProperties: s.json() },
  );
