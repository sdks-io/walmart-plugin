import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Canonical monetary amount (string value + ISO 4217 currency code). */
export type Money = {
  /** Monetary amount as string to preserve precision */
  amount?: string;
  /** ISO 4217 three-letter currency code. @default "USD" */
  currencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moneySchema: Schema<Money> = s.object<Money>(
  {
    amount: s.optional(s.string()),
    currencyCode: s.defaulted(s.string(), "USD"),
  },
  { additionalProperties: s.json() },
);
