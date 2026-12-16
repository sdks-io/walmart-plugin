import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UnitWeight = {
  Oz: "oz",
  G: "g",
  Lb: "lb",
  Kg: "kg",
} as const;
export type UnitWeight = (typeof UnitWeight)[keyof typeof UnitWeight] | (string & {});

export const unitWeightSchema: EnumSchema<UnitWeight> = s.enumOf<UnitWeight>(UnitWeight);
