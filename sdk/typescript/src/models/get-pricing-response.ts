import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCatalogItemsSchema, type ErrorCatalogItems } from "./error-catalog-items.js";
import { priceSchema, type Price } from "./price.js";

/** Response schema for `getPricing` and `getCompetitivePricing` operations. */
export type GetPricingResponse = {
  /** Payload for `getPricing` and `getCompetitivePricing` operations. */
  payload?: Price[];
  /** Error responses returned when a request is unsuccessful. */
  errors?: ErrorCatalogItems[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getPricingResponseProperties: s.Shape<GetPricingResponse> = {
  payload: s.optional(s.array(s.lazy(() => priceSchema))),
  errors: s.optional(s.array(s.lazy(() => errorCatalogItemsSchema))),
};

export const getPricingResponseInternalSchema: Schema<GetPricingResponse> = s.object<GetPricingResponse>(
  getPricingResponseProperties,
  { additionalProperties: s.json() },
);

export const getPricingResponseSchema: Schema<GetPricingResponse> = s.lazySchema(() =>
  s.object<GetPricingResponse>(
    {
      ...getPricingResponseProperties,
      payload: s.optional(s.array(s.lazy(() => priceSchema)).check(s.maxLength(20))),
    },
    { additionalProperties: s.json() },
  ),
);
