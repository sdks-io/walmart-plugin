import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The `confirmDeliveryWindowOptions` response. */
export type ConfirmDeliveryWindowOptionsResponse = {
  /** UUID for the given operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const confirmDeliveryWindowOptionsResponseProperties: s.Shape<ConfirmDeliveryWindowOptionsResponse> = {
  operationId: s.string(),
};

export const confirmDeliveryWindowOptionsResponseInternalSchema: Schema<ConfirmDeliveryWindowOptionsResponse> =
  s.object<ConfirmDeliveryWindowOptionsResponse>(confirmDeliveryWindowOptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const confirmDeliveryWindowOptionsResponseSchema: Schema<ConfirmDeliveryWindowOptionsResponse> =
  s.lazySchema(() =>
    s.object<ConfirmDeliveryWindowOptionsResponse>(
      {
        ...confirmDeliveryWindowOptionsResponseProperties,
        operationId: s.string().check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
      },
      { additionalProperties: s.json() },
    ),
  );
