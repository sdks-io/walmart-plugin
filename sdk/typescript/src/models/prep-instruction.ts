import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A single preparation action applicable to an item. */
export const PrepInstruction = {
  Polybagging: "Polybagging",
  BubbleWrapping: "BubbleWrapping",
  Taping: "Taping",
  NoPrep: "NoPrep",
  Labeling: "Labeling",
} as const;
export type PrepInstruction = (typeof PrepInstruction)[keyof typeof PrepInstruction] | (string & {});

export const prepInstructionSchema: EnumSchema<PrepInstruction> = s.enumOf<PrepInstruction>(PrepInstruction);
