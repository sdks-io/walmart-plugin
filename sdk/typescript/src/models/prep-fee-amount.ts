import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A currency-denominated fee amount. */
export type PrepFeeAmount = {
  /** The ISO 4217 three-letter currency code. */
  currencyCode?: string;
  /** The fee amount, in the given currency. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prepFeeAmountSchema: Schema<PrepFeeAmount> = s.object<PrepFeeAmount>(
  {
    currencyCode: s.optional(s.string()),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
