import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `setPrepDetails` response. */
export type SetPrepDetailsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const setPrepDetailsResponseProperties: s.Shape<SetPrepDetailsResponse> = {
  operationId: s.string(),
};

export const setPrepDetailsResponseInternalSchema: Schema<SetPrepDetailsResponse> =
  s.object<SetPrepDetailsResponse>(setPrepDetailsResponseProperties, { additionalProperties: s.json() });

export const setPrepDetailsResponseSchema: Schema<SetPrepDetailsResponse> = s.lazySchema(() =>
  s.object<SetPrepDetailsResponse>(
    {
      ...setPrepDetailsResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
