import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Monetary amount on a request (string value + ISO currency code). */
export type MoneyRequest = {
  /** Monetary amount as a string to preserve precision. */
  amount: string;
  /** ISO 4217 currency code. */
  currencyCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const moneyRequestProperties: s.Shape<MoneyRequest> = {
  amount: s.string(),
  currencyCode: s.string(),
};

export const moneyRequestInternalSchema: Schema<MoneyRequest> = s.object<MoneyRequest>(
  moneyRequestProperties,
  { additionalProperties: s.json() },
);

export const moneyRequestSchema: Schema<MoneyRequest> = s.lazySchema(() =>
  s.object<MoneyRequest>(
    {
      ...moneyRequestProperties,
      amount: s.string().check(s.pattern("^\\d+(\\.\\d{1,6})?$")),
    },
    { additionalProperties: s.json() },
  ),
);
