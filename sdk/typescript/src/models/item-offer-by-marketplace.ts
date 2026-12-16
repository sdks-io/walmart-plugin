import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";
import { offerTypeSchema, type OfferType } from "./offer-type.js";
import { pointsSchema, type Points } from "./points.js";

/** Offer details for a specific marketplace. */
export type ItemOfferByMarketplace = {
  marketplaceId?: string;
  /** Type of offer for the listing. */
  offerType?: OfferType;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  price?: Money;
  /** Points associated with a listing offer. */
  points?: Points;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemOfferByMarketplaceSchema: Schema<ItemOfferByMarketplace> = s.object<ItemOfferByMarketplace>(
  {
    marketplaceId: s.optional(s.string()),
    offerType: s.optional(s.lazy(() => offerTypeSchema)),
    price: s.optional(s.lazy(() => moneySchema)),
    points: s.optional(s.lazy(() => pointsSchema)),
  },
  { additionalProperties: s.json() },
);
