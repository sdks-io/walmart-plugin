import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Order line affected by the shipment status update. */
export type UpdateShipmentStatusLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Numeric quantity and its unit of measure. */
  statusQuantity?: QuantityWithUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateShipmentStatusLineSchema: Schema<UpdateShipmentStatusLine> =
  s.object<UpdateShipmentStatusLine>(
    {
      lineNumber: s.string(),
      statusQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
    },
    { additionalProperties: s.json() },
  );
