import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonAddressInternalSchema, commonAddressSchema, type CommonAddress } from "./common-address.js";

/** Specifies the 'ship from' address for the shipment. */
export type CommonShipmentSource = {
  /** Specific details to identify a place. */
  address?: CommonAddress;
  /** The type of source for this shipment. Possible values: `SELLER_FACILITY`. */
  sourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShipmentSourceProperties: s.Shape<CommonShipmentSource> = {
  address: s.optional(s.lazy(() => commonAddressInternalSchema)),
  sourceType: s.string(),
};

export const commonShipmentSourceInternalSchema: Schema<CommonShipmentSource> =
  s.object<CommonShipmentSource>(commonShipmentSourceProperties, { additionalProperties: s.json() });

export const commonShipmentSourceSchema: Schema<CommonShipmentSource> = s.lazySchema(() =>
  s.object<CommonShipmentSource>(
    {
      ...commonShipmentSourceProperties,
      address: s.optional(s.lazy(() => commonAddressSchema)),
      sourceType: s.string().check(s.minLength(1), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
