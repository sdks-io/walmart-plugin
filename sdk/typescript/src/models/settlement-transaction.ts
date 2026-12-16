import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";

export type SettlementTransaction = {
  purchaseOrderId?: string;
  transactionType?: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  amount?: Money;
  postedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settlementTransactionSchema: Schema<SettlementTransaction> = s.object<SettlementTransaction>(
  {
    purchaseOrderId: s.optional(s.string()),
    transactionType: s.optional(s.string()),
    amount: s.optional(s.lazy(() => moneySchema)),
    postedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
