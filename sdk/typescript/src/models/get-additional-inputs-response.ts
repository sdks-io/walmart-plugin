import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAdditionalInputsResponse = {
  /**
   * JSON Schema (draft-07 compatible) describing the additional inputs required for the given
   * rateId. Served verbatim from the upstream carrier integration.
   */
  payload?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAdditionalInputsResponseSchema: Schema<GetAdditionalInputsResponse> =
  s.object<GetAdditionalInputsResponse>(
    {
      payload: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
