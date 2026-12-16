import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentShipmentSchema, type FulfillmentShipment } from "./fulfillment-shipment.js";

export type PayloadGetFulfillmentOrderShipmentsResponse = {
  fulfillmentShipments?: FulfillmentShipment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payloadGetFulfillmentOrderShipmentsResponseSchema: Schema<PayloadGetFulfillmentOrderShipmentsResponse> =
  s.object<PayloadGetFulfillmentOrderShipmentsResponse>(
    {
      fulfillmentShipments: s.optional(s.array(s.lazy(() => fulfillmentShipmentSchema))),
    },
    { additionalProperties: s.json() },
  );
