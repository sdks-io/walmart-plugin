import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Response returned after creating an inbound plan. */
export type CreateInboundPlanResponse = {
  /** Unique identifier of the newly created inbound plan. */
  inboundPlanId: string;
  /** Unique identifier for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createInboundPlanResponseProperties: s.Shape<CreateInboundPlanResponse> = {
  inboundPlanId: s.string(),
  operationId: s.string(),
};

export const createInboundPlanResponseInternalSchema: Schema<CreateInboundPlanResponse> =
  s.object<CreateInboundPlanResponse>(createInboundPlanResponseProperties, {
    additionalProperties: s.json(),
  });

export const createInboundPlanResponseSchema: Schema<CreateInboundPlanResponse> = s.lazySchema(() =>
  s.object<CreateInboundPlanResponse>(
    {
      ...createInboundPlanResponseProperties,
      inboundPlanId: s.string().check(s.minLength(38), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
