import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeProductFeesSchema, type MoneyTypeProductFees } from "./money-type-product-fees.js";

/**
 * Estimated fee component. A fee component can include nested sub-fees in `IncludedFeeDetailList`.
 */
export type FeeDetail = {
  /** Type of fee component, such as `ReferralFee`, `WFSFulfillmentFee`, or `VariableClosingFee`. */
  feeType: string;
  /** Monetary amount and currency. */
  feeAmount: MoneyTypeProductFees;
  /** Monetary amount and currency. */
  feePromotion?: MoneyTypeProductFees;
  /** Monetary amount and currency. */
  taxAmount?: MoneyTypeProductFees;
  /** Monetary amount and currency. */
  finalFee: MoneyTypeProductFees;
  /** Additional fee components included in this fee. */
  includedFeeDetailList?: FeeDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feeDetailSchema: Schema<FeeDetail> = s.object<FeeDetail>(
  {
    feeType: s.string(),
    feeAmount: moneyTypeProductFeesSchema,
    feePromotion: s.optional(s.lazy(() => moneyTypeProductFeesSchema)),
    taxAmount: s.optional(s.lazy(() => moneyTypeProductFeesSchema)),
    finalFee: moneyTypeProductFeesSchema,
    includedFeeDetailList: s.optional(s.array(s.lazy(() => feeDetailSchema))),
    _keysMap: {
      feeType: "FeeType",
      feeAmount: "FeeAmount",
      feePromotion: "FeePromotion",
      taxAmount: "TaxAmount",
      finalFee: "FinalFee",
      includedFeeDetailList: "IncludedFeeDetailList",
    },
  },
  { additionalProperties: s.json() },
);
