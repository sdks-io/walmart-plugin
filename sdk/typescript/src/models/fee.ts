import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";

export type Fee = {
  name?: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  amount?: Money;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feeSchema: Schema<Fee> = s.object<Fee>(
  {
    name: s.optional(s.string()),
    amount: s.optional(s.lazy(() => moneySchema)),
  },
  { additionalProperties: s.json() },
);
