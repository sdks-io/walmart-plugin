import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerIdentifierSchema, type OfferIdentifier } from "./offer-identifier.js";

/** Buybox offer information, including the offer identifier, item condition, and price. */
export type BuyboxOffer = {
  /** Identifies an offer by marketplace, seller, seller SKU, and fulfillment type. */
  offerIdentifier?: OfferIdentifier;
  /** Item condition for the buybox offer. */
  condition?: string;
  /** Currency type and monetary value. */
  price?: MoneyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buyboxOfferSchema: Schema<BuyboxOffer> = s.object<BuyboxOffer>(
  {
    offerIdentifier: s.optional(s.lazy(() => offerIdentifierSchema)),
    condition: s.optional(s.string()),
    price: s.optional(s.lazy(() => moneyTypeSchema)),
  },
  { additionalProperties: s.json() },
);
