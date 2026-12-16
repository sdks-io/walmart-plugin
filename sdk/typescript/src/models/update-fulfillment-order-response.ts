import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateFulfillmentOrderResponse = {
  sellerFulfillmentOrderId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFulfillmentOrderResponseSchema: Schema<UpdateFulfillmentOrderResponse> =
  s.object<UpdateFulfillmentOrderResponse>(
    {
      sellerFulfillmentOrderId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
