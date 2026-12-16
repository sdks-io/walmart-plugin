import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settlementPeriodSchema, type SettlementPeriod } from "./settlement-period.js";

export type SettlementPeriodsResponse = {
  nextToken?: string;
  periods?: SettlementPeriod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settlementPeriodsResponseSchema: Schema<SettlementPeriodsResponse> =
  s.object<SettlementPeriodsResponse>(
    {
      nextToken: s.optional(s.string()),
      periods: s.optional(s.array(s.lazy(() => settlementPeriodSchema))),
    },
    { additionalProperties: s.json() },
  );
