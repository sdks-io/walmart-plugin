import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

/** Page of orders and a continuation token when returned. */
export type PayloadOrders = {
  /** Pagination token for retrieving the next page of matching orders. */
  nextToken?: string;
  /** Orders returned for the current page. */
  orders?: Order[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadOrdersSchema: Schema<PayloadOrders> = s.object<PayloadOrders>(
  {
    nextToken: s.optional(s.string()),
    orders: s.optional(s.array(s.lazy(() => orderSchema))),
  },
  { additionalProperties: s.json() },
);
