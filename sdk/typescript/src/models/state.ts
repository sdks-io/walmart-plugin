import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSubregionSchema, type StateSubregion } from "./state-subregion.js";

export type State = {
  stateCode?: string;
  stateName?: string;
  stateSubregions?: StateSubregion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateSchema: Schema<State> = s.object<State>(
  {
    stateCode: s.optional(s.string()),
    stateName: s.optional(s.string()),
    stateSubregions: s.optional(s.array(s.lazy(() => stateSubregionSchema))),
  },
  { additionalProperties: s.json() },
);
