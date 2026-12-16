import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { barcodeInstructionSchema, type BarcodeInstruction } from "./barcode-instruction.js";
import { prepGuidanceSchema, type PrepGuidance } from "./prep-guidance.js";
import { prepInstructionSchema, type PrepInstruction } from "./prep-instruction.js";

/** Prep instructions for a single ASIN. */
export type AsinPrepInstructions = {
  /** The Amazon Standard Identification Number. */
  asin?: string;
  /** Guidance on which barcode a seller should use when labeling an item. */
  barcodeInstruction?: BarcodeInstruction;
  /** High-level guidance on whether/how an item needs to be prepped. */
  prepGuidance?: PrepGuidance;
  /** A list of preparation instructions applicable to this item. */
  prepInstructionList?: PrepInstruction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asinPrepInstructionsSchema: Schema<AsinPrepInstructions> = s.object<AsinPrepInstructions>(
  {
    asin: s.optional(s.string()),
    barcodeInstruction: s.optional(s.lazy(() => barcodeInstructionSchema)),
    prepGuidance: s.optional(s.lazy(() => prepGuidanceSchema)),
    prepInstructionList: s.optional(s.array(s.lazy(() => prepInstructionSchema))),
  },
  { additionalProperties: s.json() },
);
