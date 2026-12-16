import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Canonical monetary amount (string value + ISO currency code). */
export type MoneyShippingManagement = {
  /** Monetary amount as a string to preserve precision. */
  amount?: string;
  /** ISO 4217 currency code. @default "USD" */
  currencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const moneyShippingManagementProperties: s.Shape<MoneyShippingManagement> = {
  amount: s.optional(s.string()),
  currencyCode: s.defaulted(s.string(), "USD"),
};

export const moneyShippingManagementInternalSchema: Schema<MoneyShippingManagement> =
  s.object<MoneyShippingManagement>(moneyShippingManagementProperties, { additionalProperties: s.json() });

export const moneyShippingManagementSchema: Schema<MoneyShippingManagement> = s.lazySchema(() =>
  s.object<MoneyShippingManagement>(
    {
      ...moneyShippingManagementProperties,
      amount: s.optional(s.string().check(s.pattern("^\\d+(\\.\\d{1,6})?$"))),
    },
    { additionalProperties: s.json() },
  ),
);
