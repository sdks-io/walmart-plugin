import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buyboxOfferExpectedPriceSchema,
  type BuyboxOfferExpectedPrice,
} from "./buybox-offer-expected-price.js";
import { buyboxOfferSchema, type BuyboxOffer } from "./buybox-offer.js";

/** Buybox offer expected price result for a specific offer. */
export type BuyboxOfferExpectedPriceResult = {
  /** Buybox offer expected price for a seller SKU. */
  buyboxOfferExpectedPrice?: BuyboxOfferExpectedPrice;
  /** Status of the buybox offer expected price (BOEP) request. */
  resultStatus?: string;
  /** Buybox offer information, including the offer identifier, item condition, and price. */
  competingBuyboxOffer?: BuyboxOffer;
  /** Buybox offer information, including the offer identifier, item condition, and price. */
  currentBuyboxOffer?: BuyboxOffer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyboxOfferExpectedPriceResultSchema: Schema<BuyboxOfferExpectedPriceResult> =
  s.object<BuyboxOfferExpectedPriceResult>(
    {
      buyboxOfferExpectedPrice: s.optional(s.lazy(() => buyboxOfferExpectedPriceSchema)),
      resultStatus: s.optional(s.string()),
      competingBuyboxOffer: s.optional(s.lazy(() => buyboxOfferSchema)),
      currentBuyboxOffer: s.optional(s.lazy(() => buyboxOfferSchema)),
    },
    { additionalProperties: s.json() },
  );
