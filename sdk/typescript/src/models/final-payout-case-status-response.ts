import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";
import {
  statusFinalPayoutCaseStatusResponseSchema,
  type StatusFinalPayoutCaseStatusResponse,
} from "./status-final-payout-case-status-response.js";

export type FinalPayoutCaseStatusResponse = {
  caseId?: string;
  status?: StatusFinalPayoutCaseStatusResponse;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  amount?: Money;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finalPayoutCaseStatusResponseSchema: Schema<FinalPayoutCaseStatusResponse> =
  s.object<FinalPayoutCaseStatusResponse>(
    {
      caseId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusFinalPayoutCaseStatusResponseSchema)),
      amount: s.optional(s.lazy(() => moneySchema)),
    },
    { additionalProperties: s.json() },
  );
