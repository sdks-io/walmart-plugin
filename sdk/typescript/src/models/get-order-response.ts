import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

/** Details of the requested order. */
export type GetOrderResponse = {
  /** Identifiers, status, fulfillment, pricing, and line details for a purchase order. */
  payload?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrderResponseSchema: Schema<GetOrderResponse> = s.object<GetOrderResponse>(
  {
    payload: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
