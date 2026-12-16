import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingOffersRequestSchema, type ListingOffersRequest } from "./listing-offers-request.js";

/** Request containing listing-offer requests for the `getListingOffersBatch` operation. */
export type GetListingOffersBatchRequest = {
  /** List of `getListingOffers` requests to process in a batch. Contains 1–20 requests. */
  requests?: ListingOffersRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getListingOffersBatchRequestProperties: s.Shape<GetListingOffersBatchRequest> = {
  requests: s.optional(s.array(s.lazy(() => listingOffersRequestSchema))),
};

export const getListingOffersBatchRequestInternalSchema: Schema<GetListingOffersBatchRequest> =
  s.object<GetListingOffersBatchRequest>(getListingOffersBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const getListingOffersBatchRequestSchema: Schema<GetListingOffersBatchRequest> = s.lazySchema(() =>
  s.object<GetListingOffersBatchRequest>(
    {
      ...getListingOffersBatchRequestProperties,
      requests: s.optional(
        s.array(s.lazy(() => listingOffersRequestSchema)).check(s.minLength(1), s.maxLength(20)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
