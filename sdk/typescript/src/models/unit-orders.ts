import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Unit of measure for the quantity. */
export const UnitOrders = {
  Ea: "EA",
  Each: "EACH",
  Case: "CASE",
  Carton: "CARTON",
} as const;
export type UnitOrders = (typeof UnitOrders)[keyof typeof UnitOrders] | (string & {});

export const unitOrdersSchema: EnumSchema<UnitOrders> = s.enumOf<UnitOrders>(UnitOrders);
