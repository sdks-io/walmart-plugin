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

/** Common response schema for `ItemOffersResponse` and `ListingOffersResponse`. */
export type BatchOffersResponse = {
  /** Additional HTTP headers returned for an individual batch request. */
  headers?: HttpResponseHeaders;
  /** HTTP status information associated with the response. */
  status?: GetOffersHttpStatusLine;
  /** Response schema for `getListingOffers` and `getItemOffers` operations. */
  body: GetOffersResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchOffersResponseProperties: s.Shape<BatchOffersResponse> = {
  headers: s.optional(s.lazy(() => httpResponseHeadersSchema)),
  status: s.optional(s.lazy(() => getOffersHttpStatusLineInternalSchema)),
  body: getOffersResponseInternalSchema,
};

export const batchOffersResponseInternalSchema: Schema<BatchOffersResponse> = s.object<BatchOffersResponse>(
  batchOffersResponseProperties,
  { additionalProperties: s.json() },
);

export const batchOffersResponseSchema: Schema<BatchOffersResponse> = s.lazySchema(() =>
  s.object<BatchOffersResponse>(
    {
      ...batchOffersResponseProperties,
      status: s.optional(s.lazy(() => getOffersHttpStatusLineSchema)),
      body: getOffersResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
