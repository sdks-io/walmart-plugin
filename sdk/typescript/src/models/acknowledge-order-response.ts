import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Order acknowledgment result. */
export type AcknowledgeOrderResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Date and time when the order was acknowledged, in ISO 8601 format. */
  acknowledgedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeOrderResponseSchema: Schema<AcknowledgeOrderResponse> =
  s.object<AcknowledgeOrderResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      acknowledgedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
