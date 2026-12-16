import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressInputInternalSchema, addressInputSchema, type AddressInput } from "./address-input.js";

/** The `updateShipmentSourceAddress` request. */
export type UpdateShipmentSourceAddressRequest = {
  /** Specific details to identify a place (input variant — phone required). */
  address: AddressInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentSourceAddressRequestProperties: s.Shape<UpdateShipmentSourceAddressRequest> = {
  address: addressInputInternalSchema,
};

export const updateShipmentSourceAddressRequestInternalSchema: Schema<UpdateShipmentSourceAddressRequest> =
  s.object<UpdateShipmentSourceAddressRequest>(updateShipmentSourceAddressRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentSourceAddressRequestSchema: Schema<UpdateShipmentSourceAddressRequest> =
  s.lazySchema(() =>
    s.object<UpdateShipmentSourceAddressRequest>(
      {
        ...updateShipmentSourceAddressRequestProperties,
        address: addressInputSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
