import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  itemOffersResponseInternalSchema,
  itemOffersResponseSchema,
  type ItemOffersResponse,
} from "./item-offers-response.js";

/** Response containing the results returned by the `getItemOffersBatch` operation. */
export type GetItemOffersBatchResponse = {
  /**
   * List of responses returned for the batched `getItemOffers` requests. Contains 1–20 responses.
   */
  responses?: ItemOffersResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getItemOffersBatchResponseProperties: s.Shape<GetItemOffersBatchResponse> = {
  responses: s.optional(s.array(s.lazy(() => itemOffersResponseInternalSchema))),
};

export const getItemOffersBatchResponseInternalSchema: Schema<GetItemOffersBatchResponse> =
  s.object<GetItemOffersBatchResponse>(getItemOffersBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const getItemOffersBatchResponseSchema: Schema<GetItemOffersBatchResponse> = s.lazySchema(() =>
  s.object<GetItemOffersBatchResponse>(
    {
      ...getItemOffersBatchResponseProperties,
      responses: s.optional(
        s.array(s.lazy(() => itemOffersResponseSchema)).check(s.minLength(1), s.maxLength(20)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
