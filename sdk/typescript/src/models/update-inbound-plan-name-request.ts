import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request for updating the name of an inbound plan. */
export type UpdateInboundPlanNameRequest = {
  /** A human-readable name to update the inbound plan name to. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateInboundPlanNameRequestProperties: s.Shape<UpdateInboundPlanNameRequest> = {
  name: s.string(),
};

export const updateInboundPlanNameRequestInternalSchema: Schema<UpdateInboundPlanNameRequest> =
  s.object<UpdateInboundPlanNameRequest>(updateInboundPlanNameRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateInboundPlanNameRequestSchema: Schema<UpdateInboundPlanNameRequest> = s.lazySchema(() =>
  s.object<UpdateInboundPlanNameRequest>(
    {
      ...updateInboundPlanNameRequestProperties,
      name: s.string().check(s.minLength(1), s.maxLength(40)),
    },
    { additionalProperties: s.json() },
  ),
);
