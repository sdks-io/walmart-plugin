import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buyboxOfferExpectedPriceResponseInternalSchema,
  buyboxOfferExpectedPriceResponseSchema,
  type BuyboxOfferExpectedPriceResponse,
} from "./buybox-offer-expected-price-response.js";

/** Response schema for the `getBuyboxOfferExpectedPriceBatch` operation. */
export type GetBuyboxOfferExpectedPriceBatchResponse = {
  /** Buybox offer expected price (BOEP) responses returned for the batch. */
  responses?: BuyboxOfferExpectedPriceResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getBuyboxOfferExpectedPriceBatchResponseProperties: s.Shape<GetBuyboxOfferExpectedPriceBatchResponse> =
  {
    responses: s.optional(s.array(s.lazy(() => buyboxOfferExpectedPriceResponseInternalSchema))),
  };

export const getBuyboxOfferExpectedPriceBatchResponseInternalSchema: Schema<GetBuyboxOfferExpectedPriceBatchResponse> =
  s.object<GetBuyboxOfferExpectedPriceBatchResponse>(getBuyboxOfferExpectedPriceBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const getBuyboxOfferExpectedPriceBatchResponseSchema: Schema<GetBuyboxOfferExpectedPriceBatchResponse> =
  s.lazySchema(() =>
    s.object<GetBuyboxOfferExpectedPriceBatchResponse>(
      {
        ...getBuyboxOfferExpectedPriceBatchResponseProperties,
        responses: s.optional(s.array(s.lazy(() => buyboxOfferExpectedPriceResponseSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
