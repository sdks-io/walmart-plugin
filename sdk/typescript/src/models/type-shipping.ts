import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeShipping = {
  Label: "LABEL",
  Receipt: "RECEIPT",
  CustomsForm: "CUSTOMS_FORM",
  CommercialInvoice: "COMMERCIAL_INVOICE",
} as const;
export type TypeShipping = (typeof TypeShipping)[keyof typeof TypeShipping] | (string & {});

export const typeShippingSchema: EnumSchema<TypeShipping> = s.enumOf<TypeShipping>(TypeShipping);
