import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FormatShipping = {
  Pdf: "PDF",
  Png: "PNG",
  Zpl203: "ZPL203",
  Zpl300: "ZPL300",
} as const;
export type FormatShipping = (typeof FormatShipping)[keyof typeof FormatShipping] | (string & {});

export const formatShippingSchema: EnumSchema<FormatShipping> = s.enumOf<FormatShipping>(FormatShipping);
