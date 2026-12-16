import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StateSubregion = {
  stateSubregionCode?: string;
  stateSubregionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateSubregionSchema: Schema<StateSubregion> = s.object<StateSubregion>(
  {
    stateSubregionCode: s.optional(s.string()),
    stateSubregionName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
