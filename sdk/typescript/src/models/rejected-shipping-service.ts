import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectedShippingService = {
  carrierName?: string;
  shippingServiceId?: string;
  rejectionReasonCode?: string;
  rejectionReasonMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectedShippingServiceSchema: Schema<RejectedShippingService> =
  s.object<RejectedShippingService>(
    {
      carrierName: s.optional(s.string()),
      shippingServiceId: s.optional(s.string()),
      rejectionReasonCode: s.optional(s.string()),
      rejectionReasonMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
