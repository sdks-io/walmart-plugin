import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";
import { refundTypeSchema, type RefundType } from "./refund-type.js";

/** Refund details for a single order line. */
export type RefundOrderLine = {
  lineNumber: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  refundAmount: Money;
  /**
   * Indicates whether the refund is issued for a return (`RETURN`), cancellation (`CANCELLATION`),
   * or goodwill adjustment (`GOODWILL`).
   */
  refundType: RefundType;
  /**
   * Optional explanation for the refund, up to 500 characters. For example, "Customer returned item
   * due to defect."
   */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const refundOrderLineProperties: s.Shape<RefundOrderLine> = {
  lineNumber: s.string(),
  refundAmount: moneySchema,
  refundType: refundTypeSchema,
  reason: s.optional(s.string()),
};

export const refundOrderLineInternalSchema: Schema<RefundOrderLine> = s.object<RefundOrderLine>(
  refundOrderLineProperties,
  { additionalProperties: s.json() },
);

export const refundOrderLineSchema: Schema<RefundOrderLine> = s.lazySchema(() =>
  s.object<RefundOrderLine>(
    {
      ...refundOrderLineProperties,
      reason: s.optional(s.string().check(s.maxLength(500))),
    },
    { additionalProperties: s.json() },
  ),
);
