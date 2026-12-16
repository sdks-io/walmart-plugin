import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderLineSchema, type OrderLine } from "./order-line.js";

/** Payload containing the purchase order ID and line items. */
export type PayloadGetOrderItemsResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** List of line items associated with the purchase order. */
  orderItems?: OrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadGetOrderItemsResponseSchema: Schema<PayloadGetOrderItemsResponse> =
  s.object<PayloadGetOrderItemsResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      orderItems: s.optional(s.array(s.lazy(() => orderLineSchema))),
    },
    { additionalProperties: s.json() },
  );
