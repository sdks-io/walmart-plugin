import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancellationReasonSchema, type CancellationReason } from "./cancellation-reason.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Order line and reason for cancellation. */
export type CancelOrderLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Numeric quantity and its unit of measure. */
  cancelQuantity?: QuantityWithUnit;
  /** Reason for canceling the order line. */
  cancellationReason: CancellationReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelOrderLineSchema: Schema<CancelOrderLine> = s.object<CancelOrderLine>(
  {
    lineNumber: s.string(),
    cancelQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
    cancellationReason: cancellationReasonSchema,
  },
  { additionalProperties: s.json() },
);
