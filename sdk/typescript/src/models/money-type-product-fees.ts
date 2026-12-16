import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Monetary amount and currency. */
export type MoneyTypeProductFees = {
  /** Three-letter ISO 4217 currency code. */
  currencyCode: string;
  /** Monetary amount. */
  amount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moneyTypeProductFeesSchema: Schema<MoneyTypeProductFees> = s.object<MoneyTypeProductFees>(
  {
    currencyCode: s.string(),
    amount: s.float64(),
    _keysMap: {
      currencyCode: "CurrencyCode",
      amount: "Amount",
    },
  },
  { additionalProperties: s.json() },
);
