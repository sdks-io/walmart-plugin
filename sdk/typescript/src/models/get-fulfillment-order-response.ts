import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payloadInternalSchema, payloadSchema, type Payload } from "./payload.js";

export type GetFulfillmentOrderResponse = {
  payload?: Payload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getFulfillmentOrderResponseProperties: s.Shape<GetFulfillmentOrderResponse> = {
  payload: s.optional(s.lazy(() => payloadInternalSchema)),
};

export const getFulfillmentOrderResponseInternalSchema: Schema<GetFulfillmentOrderResponse> =
  s.object<GetFulfillmentOrderResponse>(getFulfillmentOrderResponseProperties, {
    additionalProperties: s.json(),
  });

export const getFulfillmentOrderResponseSchema: Schema<GetFulfillmentOrderResponse> = s.lazySchema(() =>
  s.object<GetFulfillmentOrderResponse>(
    {
      ...getFulfillmentOrderResponseProperties,
      payload: s.optional(s.lazy(() => payloadSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
