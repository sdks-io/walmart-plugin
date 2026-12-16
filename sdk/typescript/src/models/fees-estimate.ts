import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feeDetailSchema, type FeeDetail } from "./fee-detail.js";
import { moneyTypeProductFeesSchema, type MoneyTypeProductFees } from "./money-type-product-fees.js";

/** Estimated fees for the item, including the total estimate and individual fee components. */
export type FeesEstimate = {
  /** Timestamp when the fees were estimated, in ISO 8601 format. */
  timeOfFeesEstimation: Date;
  /** Monetary amount and currency. */
  totalFeesEstimate: MoneyTypeProductFees;
  feeDetailList?: FeeDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateSchema: Schema<FeesEstimate> = s.object<FeesEstimate>(
  {
    timeOfFeesEstimation: s.dateTime(),
    totalFeesEstimate: moneyTypeProductFeesSchema,
    feeDetailList: s.optional(s.array(s.lazy(() => feeDetailSchema))),
    _keysMap: {
      timeOfFeesEstimation: "TimeOfFeesEstimation",
      totalFeesEstimate: "TotalFeesEstimate",
      feeDetailList: "FeeDetailList",
    },
  },
  { additionalProperties: s.json() },
);
