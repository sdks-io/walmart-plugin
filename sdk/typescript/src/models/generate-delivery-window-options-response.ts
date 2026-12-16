import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `generateDeliveryWindowOptions` response. */
export type GenerateDeliveryWindowOptionsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generateDeliveryWindowOptionsResponseProperties: s.Shape<GenerateDeliveryWindowOptionsResponse> = {
  operationId: s.string(),
};

export const generateDeliveryWindowOptionsResponseInternalSchema: Schema<GenerateDeliveryWindowOptionsResponse> =
  s.object<GenerateDeliveryWindowOptionsResponse>(generateDeliveryWindowOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const generateDeliveryWindowOptionsResponseSchema: Schema<GenerateDeliveryWindowOptionsResponse> =
  s.lazySchema(() =>
    s.object<GenerateDeliveryWindowOptionsResponse>(
      {
        ...generateDeliveryWindowOptionsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
