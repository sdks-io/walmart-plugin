import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buyboxOfferExpectedPriceResultSchema,
  type BuyboxOfferExpectedPriceResult,
} from "./buybox-offer-expected-price-result.js";
import { errorCatalogItemsSchema, type ErrorCatalogItems } from "./error-catalog-items.js";
import { offerIdentifierSchema, type OfferIdentifier } from "./offer-identifier.js";

/** Buybox offer expected price (BOEP) information returned for one offer. */
export type BuyboxOfferExpectedPriceResponseBody = {
  /** Identifies an offer by marketplace, seller, seller SKU, and fulfillment type. */
  offerIdentifier?: OfferIdentifier;
  /** BOEP results returned for the requested offer. */
  buyboxOfferExpectedPriceResults?: BuyboxOfferExpectedPriceResult[];
  /** Error responses returned when a request is unsuccessful. */
  errors?: ErrorCatalogItems[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyboxOfferExpectedPriceResponseBodySchema: Schema<BuyboxOfferExpectedPriceResponseBody> =
  s.object<BuyboxOfferExpectedPriceResponseBody>(
    {
      offerIdentifier: s.optional(s.lazy(() => offerIdentifierSchema)),
      buyboxOfferExpectedPriceResults: s.optional(
        s.array(s.lazy(() => buyboxOfferExpectedPriceResultSchema)),
      ),
      errors: s.optional(s.array(s.lazy(() => errorCatalogItemsSchema))),
    },
    { additionalProperties: s.json() },
  );
