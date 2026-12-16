import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `updateShipmentSourceAddress` response. */
export type UpdateShipmentSourceAddressResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentSourceAddressResponseProperties: s.Shape<UpdateShipmentSourceAddressResponse> = {
  operationId: s.string(),
};

export const updateShipmentSourceAddressResponseInternalSchema: Schema<UpdateShipmentSourceAddressResponse> =
  s.object<UpdateShipmentSourceAddressResponse>(updateShipmentSourceAddressResponseProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentSourceAddressResponseSchema: Schema<UpdateShipmentSourceAddressResponse> =
  s.lazySchema(() =>
    s.object<UpdateShipmentSourceAddressResponse>(
      {
        ...updateShipmentSourceAddressResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
