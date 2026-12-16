import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionTypeProductPricingSchema,
  type ConditionTypeProductPricing,
} from "./condition-type-product-pricing.js";
import {
  itemIdentifierProductPricingSchema,
  type ItemIdentifierProductPricing,
} from "./item-identifier-product-pricing.js";
import { offerDetailSchema, type OfferDetail } from "./offer-detail.js";
import { summarySchema, type Summary } from "./summary.js";

/**
 * Offer results returned by the `getListingOffers` and `getItemOffers` operations, including
 * summary pricing and individual offers.
 */
export type GetOffersResult = {
  /** Walmart Marketplace identifier associated with the offer results. */
  marketplaceId: string;
  /** Walmart Item ID that identifies the item. */
  walmartItemId?: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sku?: string;
  /** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
  itemCondition: ConditionTypeProductPricing;
  /** Status of the offer request for the item. */
  status: string;
  /** Marketplace and item identifiers associated with the offer results. */
  identifier: ItemIdentifierProductPricing;
  /**
   * Price and offer summary for the item, including `LowestPrices`, `BuyBoxPrices`, and
   * `NumberOfOffers`.
   */
  summary: Summary;
  /**
   * Offer details returned for the item. The list contains the number of entries specified by
   * `TotalOfferCount` in `Summary`, or 20 entries, whichever is fewer.
   */
  offers: OfferDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOffersResultProperties: s.Shape<GetOffersResult> = {
  marketplaceId: s.string(),
  walmartItemId: s.optional(s.string()),
  sku: s.optional(s.string()),
  itemCondition: conditionTypeProductPricingSchema,
  status: s.string(),
  identifier: itemIdentifierProductPricingSchema,
  summary: summarySchema,
  offers: s.array(s.lazy(() => offerDetailSchema)),
  _keysMap: {
    sku: "SKU",
    itemCondition: "ItemCondition",
    identifier: "Identifier",
    summary: "Summary",
    offers: "Offers",
  },
};

export const getOffersResultInternalSchema: Schema<GetOffersResult> = s.object<GetOffersResult>(
  getOffersResultProperties,
  { additionalProperties: s.json() },
);

export const getOffersResultSchema: Schema<GetOffersResult> = s.lazySchema(() =>
  s.object<GetOffersResult>(
    {
      ...getOffersResultProperties,
      offers: s.array(s.lazy(() => offerDetailSchema)).check(s.maxLength(20)),
    },
    { additionalProperties: s.json() },
  ),
);
