import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buyboxOfferExpectedPriceRequestSchema,
  type BuyboxOfferExpectedPriceRequest,
} from "./buybox-offer-expected-price-request.js";

/** Request body for the `getBuyboxOfferExpectedPriceBatch` operation. */
export type GetBuyboxOfferExpectedPriceBatchRequest = {
  /** Buybox offer expected price (BOEP) requests to process in the batch. */
  requests?: BuyboxOfferExpectedPriceRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getBuyboxOfferExpectedPriceBatchRequestProperties: s.Shape<GetBuyboxOfferExpectedPriceBatchRequest> = {
  requests: s.optional(s.array(s.lazy(() => buyboxOfferExpectedPriceRequestSchema))),
};

export const getBuyboxOfferExpectedPriceBatchRequestInternalSchema: Schema<GetBuyboxOfferExpectedPriceBatchRequest> =
  s.object<GetBuyboxOfferExpectedPriceBatchRequest>(getBuyboxOfferExpectedPriceBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const getBuyboxOfferExpectedPriceBatchRequestSchema: Schema<GetBuyboxOfferExpectedPriceBatchRequest> =
  s.lazySchema(() =>
    s.object<GetBuyboxOfferExpectedPriceBatchRequest>(
      {
        ...getBuyboxOfferExpectedPriceBatchRequestProperties,
        requests: s.optional(
          s.array(s.lazy(() => buyboxOfferExpectedPriceRequestSchema)).check(s.minLength(1)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
