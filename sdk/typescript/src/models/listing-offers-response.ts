import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getOffersHttpStatusLineInternalSchema,
  getOffersHttpStatusLineSchema,
  type GetOffersHttpStatusLine,
} from "./get-offers-http-status-line.js";
import {
  getOffersResponseInternalSchema,
  getOffersResponseSchema,
  type GetOffersResponse,
} from "./get-offers-response.js";
import { httpResponseHeadersSchema, type HttpResponseHeaders } from "./http-response-headers.js";
import { listingOffersRequestSchema, type ListingOffersRequest } from "./listing-offers-request.js";

/**
 * Result for one seller SKU offer request in a batch, including the corresponding request
 * information.
 */
export type ListingOffersResponse = {
  /** Additional HTTP headers returned for an individual batch request. */
  headers?: HttpResponseHeaders;
  /** HTTP status information associated with the response. */
  status?: GetOffersHttpStatusLine;
  /** Response schema for `getListingOffers` and `getItemOffers` operations. */
  body: GetOffersResponse;
  /** Request parameters for one `getListingOffers` operation in the batch. */
  request?: ListingOffersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listingOffersResponseProperties: s.Shape<ListingOffersResponse> = {
  headers: s.optional(s.lazy(() => httpResponseHeadersSchema)),
  status: s.optional(s.lazy(() => getOffersHttpStatusLineInternalSchema)),
  body: getOffersResponseInternalSchema,
  request: s.optional(s.lazy(() => listingOffersRequestSchema)),
};

export const listingOffersResponseInternalSchema: Schema<ListingOffersResponse> =
  s.object<ListingOffersResponse>(listingOffersResponseProperties, { additionalProperties: s.json() });

export const listingOffersResponseSchema: Schema<ListingOffersResponse> = s.lazySchema(() =>
  s.object<ListingOffersResponse>(
    {
      ...listingOffersResponseProperties,
      status: s.optional(s.lazy(() => getOffersHttpStatusLineSchema)),
      body: getOffersResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
