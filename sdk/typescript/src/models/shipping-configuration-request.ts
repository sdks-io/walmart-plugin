import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  perShippingChargeRequestInternalSchema,
  perShippingChargeRequestSchema,
  type PerShippingChargeRequest,
} from "./per-shipping-charge-request.js";
import { regionRequestSchema, type RegionRequest } from "./region-request.js";
import {
  tieredShippingChargeRequestInternalSchema,
  tieredShippingChargeRequestSchema,
  type TieredShippingChargeRequest,
} from "./tiered-shipping-charge-request.js";

export type ShippingConfigurationRequest = {
  regions: RegionRequest[];
  /** Address types the configuration applies to. Known values today: STREET, PO_BOX, MILITARY. */
  addressTypes: string[];
  /** Expected transit time for the configuration, in days. */
  transitTime: number;
  /** Minimum transit time for the configuration, in days. */
  minTransitTime?: number;
  perShippingCharge?: PerShippingChargeRequest;
  /** Tiered shipping charges, used with the TIERED_PRICING rate model. */
  tieredShippingCharges?: TieredShippingChargeRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shippingConfigurationRequestProperties: s.Shape<ShippingConfigurationRequest> = {
  regions: s.array(s.lazy(() => regionRequestSchema)),
  addressTypes: s.array(s.string()),
  transitTime: s.int(),
  minTransitTime: s.optional(s.int()),
  perShippingCharge: s.optional(s.lazy(() => perShippingChargeRequestInternalSchema)),
  tieredShippingCharges: s.optional(s.array(s.lazy(() => tieredShippingChargeRequestInternalSchema))),
};

export const shippingConfigurationRequestInternalSchema: Schema<ShippingConfigurationRequest> =
  s.object<ShippingConfigurationRequest>(shippingConfigurationRequestProperties, {
    additionalProperties: s.json(),
  });

export const shippingConfigurationRequestSchema: Schema<ShippingConfigurationRequest> = s.lazySchema(() =>
  s.object<ShippingConfigurationRequest>(
    {
      ...shippingConfigurationRequestProperties,
      perShippingCharge: s.optional(s.lazy(() => perShippingChargeRequestSchema)),
      tieredShippingCharges: s.optional(s.array(s.lazy(() => tieredShippingChargeRequestSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
