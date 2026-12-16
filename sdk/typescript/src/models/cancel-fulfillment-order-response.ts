import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorListInternalSchema, errorListSchema, type ErrorList } from "./error-list.js";

export type CancelFulfillmentOrderResponse = {
  /**
   * RFC 9457 problem details object returned by a failed request. Carries the RFC 9457 standard
   * members plus an `errors` extension member listing each individual error. Clients must ignore
   * members they don't recognise (RFC 9457 section 3.2).
   */
  errors?: ErrorList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cancelFulfillmentOrderResponseProperties: s.Shape<CancelFulfillmentOrderResponse> = {
  errors: s.optional(s.lazy(() => errorListInternalSchema)),
};

export const cancelFulfillmentOrderResponseInternalSchema: Schema<CancelFulfillmentOrderResponse> =
  s.object<CancelFulfillmentOrderResponse>(cancelFulfillmentOrderResponseProperties, {
    additionalProperties: s.json(),
  });

export const cancelFulfillmentOrderResponseSchema: Schema<CancelFulfillmentOrderResponse> = s.lazySchema(() =>
  s.object<CancelFulfillmentOrderResponse>(
    {
      ...cancelFulfillmentOrderResponseProperties,
      errors: s.optional(s.lazy(() => errorListSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
