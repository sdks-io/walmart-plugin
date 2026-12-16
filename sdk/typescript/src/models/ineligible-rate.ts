import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ineligibilityReasonSchema, type IneligibilityReason } from "./ineligibility-reason.js";

export type IneligibleRate = {
  carrierName?: string;
  serviceName?: string;
  ineligibilityReasons?: IneligibilityReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ineligibleRateSchema: Schema<IneligibleRate> = s.object<IneligibleRate>(
  {
    carrierName: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    ineligibilityReasons: s.optional(s.array(s.lazy(() => ineligibilityReasonSchema))),
  },
  { additionalProperties: s.json() },
);
