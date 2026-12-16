import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentInternalSchema, shipmentSchema, type Shipment } from "./shipment.js";

export type GetShipmentResponse = {
  shipment?: Shipment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getShipmentResponseProperties: s.Shape<GetShipmentResponse> = {
  shipment: s.optional(s.lazy(() => shipmentInternalSchema)),
};

export const getShipmentResponseInternalSchema: Schema<GetShipmentResponse> = s.object<GetShipmentResponse>(
  getShipmentResponseProperties,
  { additionalProperties: s.json() },
);

export const getShipmentResponseSchema: Schema<GetShipmentResponse> = s.lazySchema(() =>
  s.object<GetShipmentResponse>(
    {
      ...getShipmentResponseProperties,
      shipment: s.optional(s.lazy(() => shipmentSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
