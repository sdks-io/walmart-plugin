import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feesEstimateRequestSchema, type FeesEstimateRequest } from "./fees-estimate-request.js";

/** Pricing and fulfillment information for a single-item fee estimate request. */
export type GetMyFeesEstimateRequest = {
  /** Pricing and fulfillment information used to estimate fees for an item. */
  feesEstimateRequest?: FeesEstimateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMyFeesEstimateRequestSchema: Schema<GetMyFeesEstimateRequest> =
  s.object<GetMyFeesEstimateRequest>(
    {
      feesEstimateRequest: s.optional(s.lazy(() => feesEstimateRequestSchema)),
      _keysMap: {
        feesEstimateRequest: "FeesEstimateRequest",
      },
    },
    { additionalProperties: s.json() },
  );
