import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buyboxOfferExpectedPriceResponseBodySchema,
  type BuyboxOfferExpectedPriceResponseBody,
} from "./buybox-offer-expected-price-response-body.js";
import {
  getOffersHttpStatusLineInternalSchema,
  getOffersHttpStatusLineSchema,
  type GetOffersHttpStatusLine,
} from "./get-offers-http-status-line.js";

/** Buybox offer expected price (BOEP) response for one request in the batch. */
export type BuyboxOfferExpectedPriceResponse = {
  /** HTTP status information associated with the response. */
  status?: GetOffersHttpStatusLine;
  /** Buybox offer expected price (BOEP) information returned for one offer. */
  body?: BuyboxOfferExpectedPriceResponseBody;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const buyboxOfferExpectedPriceResponseProperties: s.Shape<BuyboxOfferExpectedPriceResponse> = {
  status: s.optional(s.lazy(() => getOffersHttpStatusLineInternalSchema)),
  body: s.optional(s.lazy(() => buyboxOfferExpectedPriceResponseBodySchema)),
};

export const buyboxOfferExpectedPriceResponseInternalSchema: Schema<BuyboxOfferExpectedPriceResponse> =
  s.object<BuyboxOfferExpectedPriceResponse>(buyboxOfferExpectedPriceResponseProperties, {
    additionalProperties: s.json(),
  });

export const buyboxOfferExpectedPriceResponseSchema: Schema<BuyboxOfferExpectedPriceResponse> = s.lazySchema(
  () =>
    s.object<BuyboxOfferExpectedPriceResponse>(
      {
        ...buyboxOfferExpectedPriceResponseProperties,
        status: s.optional(s.lazy(() => getOffersHttpStatusLineSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
