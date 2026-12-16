import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `updateShipmentName` request. */
export type UpdateShipmentNameRequest = {
  /** A human-readable name to update the shipment name to. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentNameRequestProperties: s.Shape<UpdateShipmentNameRequest> = {
  name: s.string(),
};

export const updateShipmentNameRequestInternalSchema: Schema<UpdateShipmentNameRequest> =
  s.object<UpdateShipmentNameRequest>(updateShipmentNameRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentNameRequestSchema: Schema<UpdateShipmentNameRequest> = s.lazySchema(() =>
  s.object<UpdateShipmentNameRequest>(
    {
      ...updateShipmentNameRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
