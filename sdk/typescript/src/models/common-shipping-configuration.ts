import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The shipping configurations supported for the packing option. */
export type CommonShippingConfiguration = {
  /**
   * Mode of shipment transportation. Possible values: `GROUND_SMALL_PARCEL`, `FREIGHT_LTL`,
   * `FREIGHT_FTL_PALLET`, `FREIGHT_FTL_NONPALLET`, `OCEAN_LCL`, `OCEAN_FCL`, `AIR_SMALL_PARCEL`,
   * `AIR_SMALL_PARCEL_EXPRESS`.
   */
  shippingMode?: string;
  /**
   * Shipping program for the option. Possible values: `WALMART_PREFERRED_CARRIER`,
   * `USE_YOUR_OWN_CARRIER`.
   */
  shippingSolution?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonShippingConfigurationProperties: s.Shape<CommonShippingConfiguration> = {
  shippingMode: s.optional(s.string()),
  shippingSolution: s.optional(s.string()),
};

export const commonShippingConfigurationInternalSchema: Schema<CommonShippingConfiguration> =
  s.object<CommonShippingConfiguration>(commonShippingConfigurationProperties, {
    additionalProperties: s.json(),
  });

export const commonShippingConfigurationSchema: Schema<CommonShippingConfiguration> = s.lazySchema(() =>
  s.object<CommonShippingConfiguration>(
    {
      ...commonShippingConfigurationProperties,
      shippingMode: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      shippingSolution: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
