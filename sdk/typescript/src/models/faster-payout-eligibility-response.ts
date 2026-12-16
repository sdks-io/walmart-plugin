import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";

export type FasterPayoutEligibilityResponse = {
  isEligible?: boolean;
  ineligibleReason?: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  availableAmount?: Money;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fasterPayoutEligibilityResponseSchema: Schema<FasterPayoutEligibilityResponse> =
  s.object<FasterPayoutEligibilityResponse>(
    {
      isEligible: s.optional(s.boolean()),
      ineligibleReason: s.optional(s.string()),
      availableAmount: s.optional(s.lazy(() => moneySchema)),
    },
    { additionalProperties: s.json() },
  );
