import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `confirmPlacementOption` response. */
export type ConfirmPlacementOptionResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const confirmPlacementOptionResponseProperties: s.Shape<ConfirmPlacementOptionResponse> = {
  operationId: s.string(),
};

export const confirmPlacementOptionResponseInternalSchema: Schema<ConfirmPlacementOptionResponse> =
  s.object<ConfirmPlacementOptionResponse>(confirmPlacementOptionResponseProperties, {
    additionalProperties: s.json(),
  });

export const confirmPlacementOptionResponseSchema: Schema<ConfirmPlacementOptionResponse> = s.lazySchema(() =>
  s.object<ConfirmPlacementOptionResponse>(
    {
      ...confirmPlacementOptionResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
