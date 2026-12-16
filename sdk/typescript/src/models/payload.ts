import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentOrderItemSchema, type FulfillmentOrderItem } from "./fulfillment-order-item.js";
import {
  fulfillmentOrderInternalSchema,
  fulfillmentOrderSchema,
  type FulfillmentOrder,
} from "./fulfillment-order.js";
import { fulfillmentShipmentSchema, type FulfillmentShipment } from "./fulfillment-shipment.js";

export type Payload = {
  fulfillmentOrder?: FulfillmentOrder;
  fulfillmentOrderItems?: FulfillmentOrderItem[];
  fulfillmentShipments?: FulfillmentShipment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payloadProperties: s.Shape<Payload> = {
  fulfillmentOrder: s.optional(s.lazy(() => fulfillmentOrderInternalSchema)),
  fulfillmentOrderItems: s.optional(s.array(s.lazy(() => fulfillmentOrderItemSchema))),
  fulfillmentShipments: s.optional(s.array(s.lazy(() => fulfillmentShipmentSchema))),
};

export const payloadInternalSchema: Schema<Payload> = s.object<Payload>(payloadProperties, {
  additionalProperties: s.json(),
});

export const payloadSchema: Schema<Payload> = s.lazySchema(() =>
  s.object<Payload>(
    {
      ...payloadProperties,
      fulfillmentOrder: s.optional(s.lazy(() => fulfillmentOrderSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
