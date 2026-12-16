import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Error information returned when a fee estimate cannot be calculated. */
export type FeesEstimateError = {
  /** Type of fee estimate error. */
  type: string;
  /** Code identifying the fee estimate error. */
  code: string;
  /** Message describing the fee estimate error. */
  message: string;
  /** Additional details about the fee estimate error. */
  detail: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateErrorSchema: Schema<FeesEstimateError> = s.object<FeesEstimateError>(
  {
    type: s.string(),
    code: s.string(),
    message: s.string(),
    detail: s.array(s.string()),
    _keysMap: {
      type: "Type",
      code: "Code",
      message: "Message",
      detail: "Detail",
    },
  },
  { additionalProperties: s.json() },
);
