import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyRequestInternalSchema, moneyRequestSchema, type MoneyRequest } from "./money-request.js";

export type PerShippingChargeRequest = {
  /** Weight unit of measure the charges apply to. */
  unitOfMeasure: string;
  /** Monetary amount on a request (string value + ISO currency code). */
  shippingAndHandling?: MoneyRequest;
  /** Monetary amount on a request (string value + ISO currency code). */
  chargePerWeight?: MoneyRequest;
  /** Monetary amount on a request (string value + ISO currency code). */
  chargePerItem?: MoneyRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const perShippingChargeRequestProperties: s.Shape<PerShippingChargeRequest> = {
  unitOfMeasure: s.string(),
  shippingAndHandling: s.optional(s.lazy(() => moneyRequestInternalSchema)),
  chargePerWeight: s.optional(s.lazy(() => moneyRequestInternalSchema)),
  chargePerItem: s.optional(s.lazy(() => moneyRequestInternalSchema)),
};

export const perShippingChargeRequestInternalSchema: Schema<PerShippingChargeRequest> =
  s.object<PerShippingChargeRequest>(perShippingChargeRequestProperties, { additionalProperties: s.json() });

export const perShippingChargeRequestSchema: Schema<PerShippingChargeRequest> = s.lazySchema(() =>
  s.object<PerShippingChargeRequest>(
    {
      ...perShippingChargeRequestProperties,
      shippingAndHandling: s.optional(s.lazy(() => moneyRequestSchema)),
      chargePerWeight: s.optional(s.lazy(() => moneyRequestSchema)),
      chargePerItem: s.optional(s.lazy(() => moneyRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
