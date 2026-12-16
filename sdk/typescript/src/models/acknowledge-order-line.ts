import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Order line and status to acknowledge. */
export type AcknowledgeOrderLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Status code indicating the acknowledgment of the order line. @default "Acknowledged" */
  statusCode?: "Acknowledged";
  /** Quantity of the order line being acknowledged. */
  statusQuantity?: QuantityWithUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acknowledgeOrderLineSchema: Schema<AcknowledgeOrderLine> = s.object<AcknowledgeOrderLine>(
  {
    lineNumber: s.string(),
    statusCode: s.defaulted(s.literal("Acknowledged"), "Acknowledged"),
    statusQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
  },
  { additionalProperties: s.json() },
);
