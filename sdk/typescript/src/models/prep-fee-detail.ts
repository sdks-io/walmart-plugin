import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prepFeeAmountSchema, type PrepFeeAmount } from "./prep-fee-amount.js";
import { prepInstructionSchema, type PrepInstruction } from "./prep-instruction.js";

/** The prep fee associated with a single prep instruction. */
export type PrepFeeDetail = {
  /** A single preparation action applicable to an item. */
  prepInstruction?: PrepInstruction;
  /** A currency-denominated fee amount. */
  feePerUnit?: PrepFeeAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prepFeeDetailSchema: Schema<PrepFeeDetail> = s.object<PrepFeeDetail>(
  {
    prepInstruction: s.optional(s.lazy(() => prepInstructionSchema)),
    feePerUnit: s.optional(s.lazy(() => prepFeeAmountSchema)),
  },
  { additionalProperties: s.json() },
);
