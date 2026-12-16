import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressOrdersSchema, type AddressOrders } from "./address-orders.js";
import { fulfillmentTypeSchema, type FulfillmentType } from "./fulfillment-type.js";
import { moneySchema, type Money } from "./money.js";
import { orderLineSchema, type OrderLine } from "./order-line.js";
import { orderStatusSchema, type OrderStatus } from "./order-status.js";

/** Identifiers, status, fulfillment, pricing, and line details for a purchase order. */
export type Order = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId: string;
  /** Customer-facing identifier for the order. */
  customerOrderId?: string;
  /** Identifier of the seller associated with the order. */
  sellerId: string;
  /** Current status of the order. */
  orderStatus: OrderStatus;
  /** Type of fulfillment used for the order. */
  fulfillmentType?: FulfillmentType;
  /** Date and time when the order was placed, in ISO 8601 format. */
  purchaseDate: Date;
  /** Date and time when the order was last updated, in ISO 8601 format. */
  lastUpdatedDate?: Date;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  orderTotal?: Money;
  /** Postal address associated with the order. */
  shippingAddress?: AddressOrders;
  /** Order lines associated with the purchase order. */
  orderLines?: OrderLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderSchema: Schema<Order> = s.object<Order>(
  {
    purchaseOrderId: s.string(),
    customerOrderId: s.optional(s.string()),
    sellerId: s.string(),
    orderStatus: orderStatusSchema,
    fulfillmentType: s.optional(s.lazy(() => fulfillmentTypeSchema)),
    purchaseDate: s.dateTime(),
    lastUpdatedDate: s.optional(s.dateTime()),
    orderTotal: s.optional(s.lazy(() => moneySchema)),
    shippingAddress: s.optional(s.lazy(() => addressOrdersSchema)),
    orderLines: s.optional(s.array(s.lazy(() => orderLineSchema))),
  },
  { additionalProperties: s.json() },
);
