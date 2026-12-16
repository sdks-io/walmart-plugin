import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quantityWithUnitSchema, type QuantityWithUnit } from "./quantity-with-unit.js";

/** Order line included in a shipped package. */
export type ShipPackageLine = {
  /** Line identifier within the purchase order. */
  lineNumber: string;
  /** Numeric quantity and its unit of measure. */
  shipQuantity?: QuantityWithUnit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipPackageLineSchema: Schema<ShipPackageLine> = s.object<ShipPackageLine>(
  {
    lineNumber: s.string(),
    shipQuantity: s.optional(s.lazy(() => quantityWithUnitSchema)),
  },
  { additionalProperties: s.json() },
);
