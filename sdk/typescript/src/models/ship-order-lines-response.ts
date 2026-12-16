import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Shipment confirmation details. */
export type ShipOrderLinesResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Date and time when the shipment was recorded, in ISO 8601 format. */
  shippedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipOrderLinesResponseSchema: Schema<ShipOrderLinesResponse> = s.object<ShipOrderLinesResponse>(
  {
    purchaseOrderId: s.optional(s.string()),
    shippedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
