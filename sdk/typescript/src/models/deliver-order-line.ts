import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Delivery information for an order line. */
export type DeliverOrderLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Numeric quantity and its unit of measure. */
  deliveredQuantity?: QuantityWithUnit;
  /**
   * Tracking number reported by the carrier at delivery. This value is optional and is not
   * validated against the tracking number provided at shipment.
   */
  trackingNumber?: string;
  /** Optional package identifier for a delivery that includes multiple packages. */
  packageNumber?: string;
  /** Date and time when the carrier reported delivery, in ISO 8601 format. */
  deliveredDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverOrderLineSchema: Schema<DeliverOrderLine> = s.object<DeliverOrderLine>(
  {
    lineNumber: s.string(),
    deliveredQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
    trackingNumber: s.optional(s.string()),
    packageNumber: s.optional(s.string()),
    deliveredDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
