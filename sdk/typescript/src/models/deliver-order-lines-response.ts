import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Delivery confirmation for the order. */
export type DeliverOrderLinesResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Date and time when delivery was recorded, in ISO 8601 format. */
  deliveredAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverOrderLinesResponseSchema: Schema<DeliverOrderLinesResponse> =
  s.object<DeliverOrderLinesResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      deliveredAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
