import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Unit used for package length, width, and height. Default: `IN`. */
export const DimensionUnit = {
  In: "IN",
  Cm: "CM",
} as const;
export type DimensionUnit = (typeof DimensionUnit)[keyof typeof DimensionUnit] | (string & {});

export const dimensionUnitSchema: EnumSchema<DimensionUnit> = s.enumOf<DimensionUnit>(DimensionUnit);
