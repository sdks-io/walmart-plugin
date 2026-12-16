import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSubregionRequestSchema, type StateSubregionRequest } from "./state-subregion-request.js";

export type StateRequest = {
  stateCode: string;
  stateName?: string;
  stateSubregions?: StateSubregionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateRequestSchema: Schema<StateRequest> = s.object<StateRequest>(
  {
    stateCode: s.string(),
    stateName: s.optional(s.string()),
    stateSubregions: s.optional(s.array(s.lazy(() => stateSubregionRequestSchema))),
  },
  { additionalProperties: s.json() },
);
