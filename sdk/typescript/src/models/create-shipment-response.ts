import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentInternalSchema, shipmentSchema, type Shipment } from "./shipment.js";

export type CreateShipmentResponse = {
  shipment?: Shipment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShipmentResponseProperties: s.Shape<CreateShipmentResponse> = {
  shipment: s.optional(s.lazy(() => shipmentInternalSchema)),
};

export const createShipmentResponseInternalSchema: Schema<CreateShipmentResponse> =
  s.object<CreateShipmentResponse>(createShipmentResponseProperties, { additionalProperties: s.json() });

export const createShipmentResponseSchema: Schema<CreateShipmentResponse> = s.lazySchema(() =>
  s.object<CreateShipmentResponse>(
    {
      ...createShipmentResponseProperties,
      shipment: s.optional(s.lazy(() => shipmentSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
