import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderStatusGetOrders = {
  Created: "Created",
  Acknowledged: "Acknowledged",
  Shipped: "Shipped",
  Delivered: "Delivered",
  Cancelled: "Cancelled",
  Refunded: "Refunded",
} as const;
export type OrderStatusGetOrders =
  | (typeof OrderStatusGetOrders)[keyof typeof OrderStatusGetOrders]
  | (string & {});

export const orderStatusGetOrdersSchema: EnumSchema<OrderStatusGetOrders> =
  s.enumOf<OrderStatusGetOrders>(OrderStatusGetOrders);
