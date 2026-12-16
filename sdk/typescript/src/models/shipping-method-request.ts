import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shippingConfigurationRequestInternalSchema,
  shippingConfigurationRequestSchema,
  type ShippingConfigurationRequest,
} from "./shipping-configuration-request.js";

export type ShippingMethodRequest = {
  /**
   * Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS,
   * FREIGHT.
   */
  shipMethod: string;
  /** Status of the ship method. Known values today: ACTIVE. */
  status: string;
  /** Per-region configurations for this ship method. */
  configurations: ShippingConfigurationRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shippingMethodRequestProperties: s.Shape<ShippingMethodRequest> = {
  shipMethod: s.string(),
  status: s.string(),
  configurations: s.array(s.lazy(() => shippingConfigurationRequestInternalSchema)),
};

export const shippingMethodRequestInternalSchema: Schema<ShippingMethodRequest> =
  s.object<ShippingMethodRequest>(shippingMethodRequestProperties, { additionalProperties: s.json() });

export const shippingMethodRequestSchema: Schema<ShippingMethodRequest> = s.lazySchema(() =>
  s.object<ShippingMethodRequest>(
    {
      ...shippingMethodRequestProperties,
      configurations: s.array(s.lazy(() => shippingConfigurationRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
