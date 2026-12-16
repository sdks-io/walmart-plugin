import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentInternalSchema, shipmentSchema, type Shipment } from "./shipment.js";

export type CancelShipmentResponse = {
  shipment?: Shipment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cancelShipmentResponseProperties: s.Shape<CancelShipmentResponse> = {
  shipment: s.optional(s.lazy(() => shipmentInternalSchema)),
};

export const cancelShipmentResponseInternalSchema: Schema<CancelShipmentResponse> =
  s.object<CancelShipmentResponse>(cancelShipmentResponseProperties, { additionalProperties: s.json() });

export const cancelShipmentResponseSchema: Schema<CancelShipmentResponse> = s.lazySchema(() =>
  s.object<CancelShipmentResponse>(
    {
      ...cancelShipmentResponseProperties,
      shipment: s.optional(s.lazy(() => shipmentSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
