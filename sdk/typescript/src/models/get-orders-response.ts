import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payloadOrdersSchema, type PayloadOrders } from "./payload-orders.js";

/** Orders returned for the current page, with pagination information when available. */
export type GetOrdersResponse = {
  /** Page of orders and a continuation token when returned. */
  payload?: PayloadOrders;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrdersResponseSchema: Schema<GetOrdersResponse> = s.object<GetOrdersResponse>(
  {
    payload: s.optional(s.lazy(() => payloadOrdersSchema)),
  },
  { additionalProperties: s.json() },
);
