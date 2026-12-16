import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shippingConfigurationInternalSchema,
  shippingConfigurationSchema,
  type ShippingConfiguration,
} from "./shipping-configuration.js";

export type ShippingMethod = {
  /**
   * Ship method. Known values today: VALUE, STANDARD, THREE_DAY, TWO_DAY, ONE_DAY, EXPRESS,
   * FREIGHT.
   */
  shipMethod?: string;
  /** Status of the ship method. Known values today: ACTIVE. */
  status?: string;
  configurations?: ShippingConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shippingMethodProperties: s.Shape<ShippingMethod> = {
  shipMethod: s.optional(s.string()),
  status: s.optional(s.string()),
  configurations: s.optional(s.array(s.lazy(() => shippingConfigurationInternalSchema))),
};

export const shippingMethodInternalSchema: Schema<ShippingMethod> = s.object<ShippingMethod>(
  shippingMethodProperties,
  { additionalProperties: s.json() },
);

export const shippingMethodSchema: Schema<ShippingMethod> = s.lazySchema(() =>
  s.object<ShippingMethod>(
    {
      ...shippingMethodProperties,
      configurations: s.optional(s.array(s.lazy(() => shippingConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
