import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Guidance on which barcode a seller should use when labeling an item. */
export const BarcodeInstruction = {
  RequiresFnskuLabel: "RequiresFNSKULabel",
  CanUseOriginalBarcode: "CanUseOriginalBarcode",
  MustProvideSellerSku: "MustProvideSellerSKU",
} as const;
export type BarcodeInstruction = (typeof BarcodeInstruction)[keyof typeof BarcodeInstruction] | (string & {});

export const barcodeInstructionSchema: EnumSchema<BarcodeInstruction> =
  s.enumOf<BarcodeInstruction>(BarcodeInstruction);
