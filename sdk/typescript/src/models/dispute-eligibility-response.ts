import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisputeEligibilityResponse = {
  isEligible?: boolean;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disputeEligibilityResponseSchema: Schema<DisputeEligibilityResponse> =
  s.object<DisputeEligibilityResponse>(
    {
      isEligible: s.optional(s.boolean()),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
