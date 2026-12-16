import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An error encountered while processing the `getPrepInstructions` request. */
export type PrepInstructionsError = {
  code?: string;
  message?: string;
  details?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prepInstructionsErrorSchema: Schema<PrepInstructionsError> = s.object<PrepInstructionsError>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
