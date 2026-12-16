import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the refund is issued for a return (`RETURN`), cancellation (`CANCELLATION`), or
 * goodwill adjustment (`GOODWILL`).
 */
export const RefundType = {
  Return: "RETURN",
  Cancellation: "CANCELLATION",
  Goodwill: "GOODWILL",
} as const;
export type RefundType = (typeof RefundType)[keyof typeof RefundType] | (string & {});

export const refundTypeSchema: EnumSchema<RefundType> = s.enumOf<RefundType>(RefundType);
