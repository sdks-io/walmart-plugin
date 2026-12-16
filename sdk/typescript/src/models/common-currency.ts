import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The type and amount of currency. */
export type CommonCurrency = {
  /** Decimal value of the currency. */
  amount: number;
  /** ISO 4217 standard currency code. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonCurrencyProperties: s.Shape<CommonCurrency> = {
  amount: s.float64(),
  code: s.string(),
};

export const commonCurrencyInternalSchema: Schema<CommonCurrency> = s.object<CommonCurrency>(
  commonCurrencyProperties,
  { additionalProperties: s.json() },
);

export const commonCurrencySchema: Schema<CommonCurrency> = s.lazySchema(() =>
  s.object<CommonCurrency>(
    {
      ...commonCurrencyProperties,
      code: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
