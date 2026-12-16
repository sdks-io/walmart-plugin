import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generateTransportationOptions` response. */
export type GenerateTransportationOptionsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateTransportationOptionsResponseProperties: s.Shape<GenerateTransportationOptionsResponse> = {
  operationId: s.string(),
};

export const generateTransportationOptionsResponseInternalSchema: Schema<GenerateTransportationOptionsResponse> =
  s.object<GenerateTransportationOptionsResponse>(generateTransportationOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const generateTransportationOptionsResponseSchema: Schema<GenerateTransportationOptionsResponse> =
  s.lazySchema(() =>
    s.object<GenerateTransportationOptionsResponse>(
      {
        ...generateTransportationOptionsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
