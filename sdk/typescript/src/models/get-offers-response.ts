import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCatalogItemsSchema, type ErrorCatalogItems } from "./error-catalog-items.js";
import {
  getOffersResultInternalSchema,
  getOffersResultSchema,
  type GetOffersResult,
} from "./get-offers-result.js";

/** Response schema for `getListingOffers` and `getItemOffers` operations. */
export type GetOffersResponse = {
  /**
   * Offer results returned by the `getListingOffers` and `getItemOffers` operations, including
   * summary pricing and individual offers.
   */
  payload?: GetOffersResult;
  /** Error responses returned when a request is unsuccessful. */
  errors?: ErrorCatalogItems[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOffersResponseProperties: s.Shape<GetOffersResponse> = {
  payload: s.optional(s.lazy(() => getOffersResultInternalSchema)),
  errors: s.optional(s.array(s.lazy(() => errorCatalogItemsSchema))),
};

export const getOffersResponseInternalSchema: Schema<GetOffersResponse> = s.object<GetOffersResponse>(
  getOffersResponseProperties,
  { additionalProperties: s.json() },
);

export const getOffersResponseSchema: Schema<GetOffersResponse> = s.lazySchema(() =>
  s.object<GetOffersResponse>(
    {
      ...getOffersResponseProperties,
      payload: s.optional(s.lazy(() => getOffersResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
