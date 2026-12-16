import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  purchaseShipmentResponsePayloadInternalSchema,
  purchaseShipmentResponsePayloadSchema,
  type PurchaseShipmentResponsePayload,
} from "./purchase-shipment-response-payload.js";

export type OneClickShipmentResponse = {
  payload?: PurchaseShipmentResponsePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const oneClickShipmentResponseProperties: s.Shape<OneClickShipmentResponse> = {
  payload: s.optional(s.lazy(() => purchaseShipmentResponsePayloadInternalSchema)),
};

export const oneClickShipmentResponseInternalSchema: Schema<OneClickShipmentResponse> =
  s.object<OneClickShipmentResponse>(oneClickShipmentResponseProperties, { additionalProperties: s.json() });

export const oneClickShipmentResponseSchema: Schema<OneClickShipmentResponse> = s.lazySchema(() =>
  s.object<OneClickShipmentResponse>(
    {
      ...oneClickShipmentResponseProperties,
      payload: s.optional(s.lazy(() => purchaseShipmentResponsePayloadSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
