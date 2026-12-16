import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LabelType = {
  Unique: "UNIQUE",
  Barcode2D: "BARCODE_2D",
  Pallet: "PALLET",
} as const;
export type LabelType = (typeof LabelType)[keyof typeof LabelType] | (string & {});

export const labelTypeSchema: EnumSchema<LabelType> = s.enumOf<LabelType>(LabelType);
