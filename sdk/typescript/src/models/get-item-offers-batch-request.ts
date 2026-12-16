import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemOffersRequestSchema, type ItemOffersRequest } from "./item-offers-request.js";

/** Request containing Walmart Item ID offer requests for the `getItemOffersBatch` operation. */
export type GetItemOffersBatchRequest = {
  /** List of `getItemOffers` requests to process in a batch. Contains 1–20 requests. */
  requests?: ItemOffersRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getItemOffersBatchRequestProperties: s.Shape<GetItemOffersBatchRequest> = {
  requests: s.optional(s.array(s.lazy(() => itemOffersRequestSchema))),
};

export const getItemOffersBatchRequestInternalSchema: Schema<GetItemOffersBatchRequest> =
  s.object<GetItemOffersBatchRequest>(getItemOffersBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const getItemOffersBatchRequestSchema: Schema<GetItemOffersBatchRequest> = s.lazySchema(() =>
  s.object<GetItemOffersBatchRequest>(
    {
      ...getItemOffersBatchRequestProperties,
      requests: s.optional(
        s.array(s.lazy(() => itemOffersRequestSchema)).check(s.minLength(1), s.maxLength(20)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
