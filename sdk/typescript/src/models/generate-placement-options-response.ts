import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generatePlacementOptions` response. */
export type GeneratePlacementOptionsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generatePlacementOptionsResponseProperties: s.Shape<GeneratePlacementOptionsResponse> = {
  operationId: s.string(),
};

export const generatePlacementOptionsResponseInternalSchema: Schema<GeneratePlacementOptionsResponse> =
  s.object<GeneratePlacementOptionsResponse>(generatePlacementOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const generatePlacementOptionsResponseSchema: Schema<GeneratePlacementOptionsResponse> = s.lazySchema(
  () =>
    s.object<GeneratePlacementOptionsResponse>(
      {
        ...generatePlacementOptionsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
);
