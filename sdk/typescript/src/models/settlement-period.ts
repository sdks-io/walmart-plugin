import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusPaymentsSchema, type StatusPayments } from "./status-payments.js";

export type SettlementPeriod = {
  periodId?: string;
  startDate?: Date;
  endDate?: Date;
  status?: StatusPayments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settlementPeriodSchema: Schema<SettlementPeriod> = s.object<SettlementPeriod>(
  {
    periodId: s.optional(s.string()),
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusPaymentsSchema)),
  },
  { additionalProperties: s.json() },
);
