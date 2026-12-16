import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateRequestSchema, type StateRequest } from "./state-request.js";

export type SubRegionRequest = {
  /** Sub-region code. Observed values today: MW, NE, SO, WE. */
  subRegionCode: string;
  subRegionName?: string;
  states?: StateRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subRegionRequestSchema: Schema<SubRegionRequest> = s.object<SubRegionRequest>(
  {
    subRegionCode: s.string(),
    subRegionName: s.optional(s.string()),
    states: s.optional(s.array(s.lazy(() => stateRequestSchema))),
  },
  { additionalProperties: s.json() },
);
