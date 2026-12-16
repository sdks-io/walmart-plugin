import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Currency type and monetary value. */
export type MoneyType = {
  /** Three-letter currency code in ISO 4217 format. @default "USD" */
  currencyCode?: string;
  /** Monetary amount. */
  amount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moneyTypeSchema: Schema<MoneyType> = s.object<MoneyType>(
  {
    currencyCode: s.defaulted(s.string(), "USD"),
    amount: s.optional(s.float64()),
    _keysMap: {
      currencyCode: "CurrencyCode",
      amount: "Amount",
    },
  },
  { additionalProperties: s.json() },
);
