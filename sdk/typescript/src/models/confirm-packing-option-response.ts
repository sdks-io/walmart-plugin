import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `confirmPackingOption` response. */
export type ConfirmPackingOptionResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const confirmPackingOptionResponseProperties: s.Shape<ConfirmPackingOptionResponse> = {
  operationId: s.string(),
};

export const confirmPackingOptionResponseInternalSchema: Schema<ConfirmPackingOptionResponse> =
  s.object<ConfirmPackingOptionResponse>(confirmPackingOptionResponseProperties, {
    additionalProperties: s.json(),
  });

export const confirmPackingOptionResponseSchema: Schema<ConfirmPackingOptionResponse> = s.lazySchema(() =>
  s.object<ConfirmPackingOptionResponse>(
    {
      ...confirmPackingOptionResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
