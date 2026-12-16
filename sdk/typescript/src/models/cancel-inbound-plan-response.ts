import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Response returned after canceling an inbound plan. */
export type CancelInboundPlanResponse = {
  /** Unique identifier for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cancelInboundPlanResponseProperties: s.Shape<CancelInboundPlanResponse> = {
  operationId: s.string(),
};

export const cancelInboundPlanResponseInternalSchema: Schema<CancelInboundPlanResponse> =
  s.object<CancelInboundPlanResponse>(cancelInboundPlanResponseProperties, {
    additionalProperties: s.json(),
  });

export const cancelInboundPlanResponseSchema: Schema<CancelInboundPlanResponse> = s.lazySchema(() =>
  s.object<CancelInboundPlanResponse>(
    {
      ...cancelInboundPlanResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
