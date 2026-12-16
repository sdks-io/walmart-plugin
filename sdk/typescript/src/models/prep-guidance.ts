import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** High-level guidance on whether/how an item needs to be prepped. */
export const PrepGuidance = {
  ConsultHelpDocuments: "ConsultHelpDocuments",
  NoAdditionalPrepRequired: "NoAdditionalPrepRequired",
  SeePrepInstructionsList: "SeePrepInstructionsList",
} as const;
export type PrepGuidance = (typeof PrepGuidance)[keyof typeof PrepGuidance] | (string & {});

export const prepGuidanceSchema: EnumSchema<PrepGuidance> = s.enumOf<PrepGuidance>(PrepGuidance);
