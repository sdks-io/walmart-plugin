import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderItemDispositionSchema, type OrderItemDisposition } from "./order-item-disposition.js";

export type FulfillmentOrderItem = {
  sellerSku?: string;
  sellerFulfillmentOrderItemId?: string;
  quantity?: number;
  orderItemDisposition?: OrderItemDisposition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fulfillmentOrderItemSchema: Schema<FulfillmentOrderItem> = s.object<FulfillmentOrderItem>(
  {
    sellerSku: s.optional(s.string()),
    sellerFulfillmentOrderItemId: s.optional(s.string()),
    quantity: s.optional(s.int()),
    orderItemDisposition: s.optional(s.lazy(() => orderItemDispositionSchema)),
  },
  { additionalProperties: s.json() },
);
