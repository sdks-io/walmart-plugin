import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  moneyShippingManagementInternalSchema,
  moneyShippingManagementSchema,
  type MoneyShippingManagement,
} from "./money-shipping-management.js";

export type PerShippingCharge = {
  /** Weight unit of measure the charges apply to. */
  unitOfMeasure?: string;
  /** Canonical monetary amount (string value + ISO currency code). */
  shippingAndHandling?: MoneyShippingManagement;
  /** Canonical monetary amount (string value + ISO currency code). */
  chargePerWeight?: MoneyShippingManagement;
  /** Canonical monetary amount (string value + ISO currency code). */
  chargePerItem?: MoneyShippingManagement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const perShippingChargeProperties: s.Shape<PerShippingCharge> = {
  unitOfMeasure: s.optional(s.string()),
  shippingAndHandling: s.optional(s.lazy(() => moneyShippingManagementInternalSchema)),
  chargePerWeight: s.optional(s.lazy(() => moneyShippingManagementInternalSchema)),
  chargePerItem: s.optional(s.lazy(() => moneyShippingManagementInternalSchema)),
};

export const perShippingChargeInternalSchema: Schema<PerShippingCharge> = s.object<PerShippingCharge>(
  perShippingChargeProperties,
  { additionalProperties: s.json() },
);

export const perShippingChargeSchema: Schema<PerShippingCharge> = s.lazySchema(() =>
  s.object<PerShippingCharge>(
    {
      ...perShippingChargeProperties,
      shippingAndHandling: s.optional(s.lazy(() => moneyShippingManagementSchema)),
      chargePerWeight: s.optional(s.lazy(() => moneyShippingManagementSchema)),
      chargePerItem: s.optional(s.lazy(() => moneyShippingManagementSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
