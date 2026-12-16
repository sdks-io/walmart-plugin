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
import { itemOffersRequestSchema, type ItemOffersRequest } from "./item-offers-request.js";

/**
 * Result for one Walmart Item ID offer request in a batch, including the corresponding request
 * information.
 */
export type ItemOffersResponse = {
  /** Additional HTTP headers returned for an individual batch request. */
  headers?: HttpResponseHeaders;
  /** HTTP status information associated with the response. */
  status?: GetOffersHttpStatusLine;
  /** Response schema for `getListingOffers` and `getItemOffers` operations. */
  body: GetOffersResponse;
  /** Request parameters for one `getItemOffers` operation in the batch. */
  request: ItemOffersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemOffersResponseProperties: s.Shape<ItemOffersResponse> = {
  headers: s.optional(s.lazy(() => httpResponseHeadersSchema)),
  status: s.optional(s.lazy(() => getOffersHttpStatusLineInternalSchema)),
  body: getOffersResponseInternalSchema,
  request: itemOffersRequestSchema,
};

export const itemOffersResponseInternalSchema: Schema<ItemOffersResponse> = s.object<ItemOffersResponse>(
  itemOffersResponseProperties,
  { additionalProperties: s.json() },
);

export const itemOffersResponseSchema: Schema<ItemOffersResponse> = s.lazySchema(() =>
  s.object<ItemOffersResponse>(
    {
      ...itemOffersResponseProperties,
      status: s.optional(s.lazy(() => getOffersHttpStatusLineSchema)),
      body: getOffersResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
