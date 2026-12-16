import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  perShippingChargeInternalSchema,
  perShippingChargeSchema,
  type PerShippingCharge,
} from "./per-shipping-charge.js";
import { regionSchema, type Region } from "./region.js";
import {
  tieredShippingChargeInternalSchema,
  tieredShippingChargeSchema,
  type TieredShippingCharge,
} from "./tiered-shipping-charge.js";

export type ShippingConfiguration = {
  regions?: Region[];
  /** Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY. */
  addressTypes?: string[];
  /** Expected transit time for the configuration, in days. */
  transitTime?: number;
  perShippingCharge?: PerShippingCharge;
  /** Tiered shipping charges, used with the TIERED_PRICING rate model. */
  tieredShippingCharges?: TieredShippingCharge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shippingConfigurationProperties: s.Shape<ShippingConfiguration> = {
  regions: s.optional(s.array(s.lazy(() => regionSchema))),
  addressTypes: s.optional(s.array(s.string())),
  transitTime: s.optional(s.int()),
  perShippingCharge: s.optional(s.lazy(() => perShippingChargeInternalSchema)),
  tieredShippingCharges: s.optional(s.array(s.lazy(() => tieredShippingChargeInternalSchema))),
};

export const shippingConfigurationInternalSchema: Schema<ShippingConfiguration> =
  s.object<ShippingConfiguration>(shippingConfigurationProperties, { additionalProperties: s.json() });

export const shippingConfigurationSchema: Schema<ShippingConfiguration> = s.lazySchema(() =>
  s.object<ShippingConfiguration>(
    {
      ...shippingConfigurationProperties,
      perShippingCharge: s.optional(s.lazy(() => perShippingChargeSchema)),
      tieredShippingCharges: s.optional(s.array(s.lazy(() => tieredShippingChargeSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
