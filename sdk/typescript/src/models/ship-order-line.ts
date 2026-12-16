import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";
import { trackingInfoSchema, type TrackingInfo } from "./tracking-info.js";

/** Order line and tracking information for a shipment. */
export type ShipOrderLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Numeric quantity and its unit of measure. */
  shipQuantity?: QuantityWithUnit;
  /** Carrier, tracking number, and shipment details. */
  trackingInfo: TrackingInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipOrderLineSchema: Schema<ShipOrderLine> = s.object<ShipOrderLine>(
  {
    lineNumber: s.string(),
    shipQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
    trackingInfo: trackingInfoSchema,
  },
  { additionalProperties: s.json() },
);
