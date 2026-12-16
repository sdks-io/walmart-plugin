import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listingOffersResponseInternalSchema,
  listingOffersResponseSchema,
  type ListingOffersResponse,
} from "./listing-offers-response.js";

/** Response containing the results returned by the `getListingOffersBatch` operation. */
export type GetListingOffersBatchResponse = {
  /**
   * List of responses returned for the batched `getListingOffers` requests. Contains 1–20
   * responses.
   */
  responses?: ListingOffersResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getListingOffersBatchResponseProperties: s.Shape<GetListingOffersBatchResponse> = {
  responses: s.optional(s.array(s.lazy(() => listingOffersResponseInternalSchema))),
};

export const getListingOffersBatchResponseInternalSchema: Schema<GetListingOffersBatchResponse> =
  s.object<GetListingOffersBatchResponse>(getListingOffersBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const getListingOffersBatchResponseSchema: Schema<GetListingOffersBatchResponse> = s.lazySchema(() =>
  s.object<GetListingOffersBatchResponse>(
    {
      ...getListingOffersBatchResponseProperties,
      responses: s.optional(
        s.array(s.lazy(() => listingOffersResponseSchema)).check(s.minLength(1), s.maxLength(20)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
