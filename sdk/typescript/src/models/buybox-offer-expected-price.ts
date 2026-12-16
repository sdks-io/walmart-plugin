import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";

/** Buybox offer expected price for a seller SKU. */
export type BuyboxOfferExpectedPrice = {
  /** Currency type and monetary value. */
  listingPrice?: MoneyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyboxOfferExpectedPriceSchema: Schema<BuyboxOfferExpectedPrice> =
  s.object<BuyboxOfferExpectedPrice>(
    {
      listingPrice: s.optional(s.lazy(() => moneyTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
