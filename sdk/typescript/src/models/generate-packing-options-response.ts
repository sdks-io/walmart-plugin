import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generatePackingOptions` response. */
export type GeneratePackingOptionsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generatePackingOptionsResponseProperties: s.Shape<GeneratePackingOptionsResponse> = {
  operationId: s.string(),
};

export const generatePackingOptionsResponseInternalSchema: Schema<GeneratePackingOptionsResponse> =
  s.object<GeneratePackingOptionsResponse>(generatePackingOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const generatePackingOptionsResponseSchema: Schema<GeneratePackingOptionsResponse> = s.lazySchema(() =>
  s.object<GeneratePackingOptionsResponse>(
    {
      ...generatePackingOptionsResponseProperties,
      operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
