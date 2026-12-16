import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Identifiers and timestamp for the refund. */
export type RefundOrderLinesResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Identifier assigned to the refund. */
  refundId?: string;
  /** Date and time when the refund was recorded, in ISO 8601 format. */
  refundedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refundOrderLinesResponseSchema: Schema<RefundOrderLinesResponse> =
  s.object<RefundOrderLinesResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      refundId: s.optional(s.string()),
      refundedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
