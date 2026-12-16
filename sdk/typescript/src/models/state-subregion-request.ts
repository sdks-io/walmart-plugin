import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StateSubregionRequest = {
  stateSubregionCode: string;
  stateSubregionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateSubregionRequestSchema: Schema<StateSubregionRequest> = s.object<StateSubregionRequest>(
  {
    stateSubregionCode: s.string(),
    stateSubregionName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
