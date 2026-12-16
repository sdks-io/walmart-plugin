import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { barcodeInstructionSchema, type BarcodeInstruction } from "./barcode-instruction.js";
import { prepFeeDetailSchema, type PrepFeeDetail } from "./prep-fee-detail.js";
import { prepGuidanceSchema, type PrepGuidance } from "./prep-guidance.js";
import { prepInstructionSchema, type PrepInstruction } from "./prep-instruction.js";

/** Prep instructions for a single seller SKU. */
export type SkuPrepInstructions = {
  /** The merchant SKU, a merchant-supplied identifier for a specific SKU. */
  sellerSku?: string;
  /** The Amazon Standard Identification Number associated with the seller SKU, if known. */
  asin?: string;
  /** Guidance on which barcode a seller should use when labeling an item. */
  barcodeInstruction?: BarcodeInstruction;
  /** High-level guidance on whether/how an item needs to be prepped. */
  prepGuidance?: PrepGuidance;
  /** A list of preparation instructions applicable to this item. */
  prepInstructionList?: PrepInstruction[];
  /** A list of prep fees applicable to this item, one entry per prep instruction. */
  prepFeesDetailsList?: PrepFeeDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const skuPrepInstructionsSchema: Schema<SkuPrepInstructions> = s.object<SkuPrepInstructions>(
  {
    sellerSku: s.optional(s.string()),
    asin: s.optional(s.string()),
    barcodeInstruction: s.optional(s.lazy(() => barcodeInstructionSchema)),
    prepGuidance: s.optional(s.lazy(() => prepGuidanceSchema)),
    prepInstructionList: s.optional(s.array(s.lazy(() => prepInstructionSchema))),
    prepFeesDetailsList: s.optional(s.array(s.lazy(() => prepFeeDetailSchema))),
  },
  { additionalProperties: s.json() },
);
