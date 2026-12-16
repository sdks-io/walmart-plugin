import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  moneyShippingManagementInternalSchema,
  moneyShippingManagementSchema,
  type MoneyShippingManagement,
} from "./money-shipping-management.js";

export type TieredShippingCharge = {
  /** Lower bound of the tier. */
  minLimit: number;
  /** Upper bound of the tier. */
  maxLimit: number;
  /** Canonical monetary amount (string value + ISO currency code). */
  shipCharge?: MoneyShippingManagement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tieredShippingChargeProperties: s.Shape<TieredShippingCharge> = {
  minLimit: s.float64(),
  maxLimit: s.float64(),
  shipCharge: s.optional(s.lazy(() => moneyShippingManagementInternalSchema)),
};

export const tieredShippingChargeInternalSchema: Schema<TieredShippingCharge> =
  s.object<TieredShippingCharge>(tieredShippingChargeProperties, { additionalProperties: s.json() });

export const tieredShippingChargeSchema: Schema<TieredShippingCharge> = s.lazySchema(() =>
  s.object<TieredShippingCharge>(
    {
      ...tieredShippingChargeProperties,
      shipCharge: s.optional(s.lazy(() => moneyShippingManagementSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
