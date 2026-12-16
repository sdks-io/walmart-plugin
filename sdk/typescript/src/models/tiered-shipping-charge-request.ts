import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyRequestInternalSchema, moneyRequestSchema, type MoneyRequest } from "./money-request.js";

export type TieredShippingChargeRequest = {
  /** Lower bound of the tier. */
  minLimit: number;
  /** Upper bound of the tier. */
  maxLimit: number;
  /** Monetary amount on a request (string value + ISO currency code). */
  shipCharge?: MoneyRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tieredShippingChargeRequestProperties: s.Shape<TieredShippingChargeRequest> = {
  minLimit: s.float64(),
  maxLimit: s.float64(),
  shipCharge: s.optional(s.lazy(() => moneyRequestInternalSchema)),
};

export const tieredShippingChargeRequestInternalSchema: Schema<TieredShippingChargeRequest> =
  s.object<TieredShippingChargeRequest>(tieredShippingChargeRequestProperties, {
    additionalProperties: s.json(),
  });

export const tieredShippingChargeRequestSchema: Schema<TieredShippingChargeRequest> = s.lazySchema(() =>
  s.object<TieredShippingChargeRequest>(
    {
      ...tieredShippingChargeRequestProperties,
      shipCharge: s.optional(s.lazy(() => moneyRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
