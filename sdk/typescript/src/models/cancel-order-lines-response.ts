import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Order cancellation result. */
export type CancelOrderLinesResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Date and time when the cancellation was recorded, in ISO 8601 format. */
  cancelledAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelOrderLinesResponseSchema: Schema<CancelOrderLinesResponse> =
  s.object<CancelOrderLinesResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      cancelledAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
