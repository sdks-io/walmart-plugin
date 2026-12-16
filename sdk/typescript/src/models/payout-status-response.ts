import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";
import {
  statusPayoutStatusResponseSchema,
  type StatusPayoutStatusResponse,
} from "./status-payout-status-response.js";

export type PayoutStatusResponse = {
  status?: StatusPayoutStatusResponse;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  amount?: Money;
  scheduledDate?: Date;
  completedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payoutStatusResponseSchema: Schema<PayoutStatusResponse> = s.object<PayoutStatusResponse>(
  {
    status: s.optional(s.lazy(() => statusPayoutStatusResponseSchema)),
    amount: s.optional(s.lazy(() => moneySchema)),
    scheduledDate: s.optional(s.dateTime()),
    completedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
