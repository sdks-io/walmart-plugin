import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadCancelShipmentResponseSchema,
  type PayloadCancelShipmentResponse,
} from "./payload-cancel-shipment-response.js";

export type CancelShipmentResponseShipping = {
  payload?: PayloadCancelShipmentResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelShipmentResponseShippingSchema: Schema<CancelShipmentResponseShipping> =
  s.object<CancelShipmentResponseShipping>(
    {
      payload: s.optional(s.lazy(() => payloadCancelShipmentResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
