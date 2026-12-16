import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason a requested seller SKU or ASIN could not be resolved. */
export const PrepInstructionsErrorReason = {
  DoesNotExist: "DoesNotExist",
  InvalidAsin: "InvalidASIN",
} as const;
export type PrepInstructionsErrorReason =
  | (typeof PrepInstructionsErrorReason)[keyof typeof PrepInstructionsErrorReason]
  | (string & {});

export const prepInstructionsErrorReasonSchema: EnumSchema<PrepInstructionsErrorReason> =
  s.enumOf<PrepInstructionsErrorReason>(PrepInstructionsErrorReason);
