import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitOrdersSchema, type UnitOrders } from "./unit-orders.js";

/** Numeric quantity and its unit of measure. */
export type QuantityWithUnit = {
  /** Numeric quantity in the specified unit. */
  amount?: number;
  /** Unit of measure for the quantity. */
  unit?: UnitOrders;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quantityWithUnitSchema: Schema<QuantityWithUnit> = s.object<QuantityWithUnit>(
  {
    amount: s.optional(s.float64()),
    unit: s.optional(s.lazy(() => unitOrdersSchema)),
  },
  { additionalProperties: s.json() },
);
