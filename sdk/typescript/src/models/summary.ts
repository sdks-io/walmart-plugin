import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buyBoxPriceTypeSchema, type BuyBoxPriceType } from "./buy-box-price-type.js";
import { lowestPriceTypeSchema, type LowestPriceType } from "./lowest-price-type.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerCountTypeSchema, type OfferCountType } from "./offer-count-type.js";
import { salesRankTypeSchema, type SalesRankType } from "./sales-rank-type.js";

/**
 * Price and offer summary for the item, including `LowestPrices`, `BuyBoxPrices`, and
 * `NumberOfOffers`.
 */
export type Summary = {
  /** Total number of unique offers represented in `NumberOfOffers`. */
  totalOfferCount: number;
  /** Total number of offers, grouped by condition and fulfillment channel. */
  numberOfOffers?: OfferCountType[];
  /** Lowest prices returned for the item. */
  lowestPrices?: LowestPriceType[];
  /** Buy Box prices returned for the item. */
  buyBoxPrices?: BuyBoxPriceType[];
  /** Currency type and monetary value. */
  listPrice?: MoneyType;
  /** Currency type and monetary value. */
  competitivePriceThreshold?: MoneyType;
  /** Currency type and monetary value. */
  suggestedLowerPricePlusShipping?: MoneyType;
  /** Sales rank information for the item, by category. */
  salesRankings?: SalesRankType[];
  /**
   * Total number of offers eligible for the Buy Box, grouped by condition and fulfillment channel.
   */
  buyBoxEligibleOffers?: OfferCountType[];
  /**
   * Timestamp when offers will be available for processing if `status` is
   * `ActiveButTooSoonForProcessing`.
   */
  offersAvailableTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summarySchema: Schema<Summary> = s.object<Summary>(
  {
    totalOfferCount: s.int(),
    numberOfOffers: s.optional(s.array(s.lazy(() => offerCountTypeSchema))),
    lowestPrices: s.optional(s.array(s.lazy(() => lowestPriceTypeSchema))),
    buyBoxPrices: s.optional(s.array(s.lazy(() => buyBoxPriceTypeSchema))),
    listPrice: s.optional(s.lazy(() => moneyTypeSchema)),
    competitivePriceThreshold: s.optional(s.lazy(() => moneyTypeSchema)),
    suggestedLowerPricePlusShipping: s.optional(s.lazy(() => moneyTypeSchema)),
    salesRankings: s.optional(s.array(s.lazy(() => salesRankTypeSchema))),
    buyBoxEligibleOffers: s.optional(s.array(s.lazy(() => offerCountTypeSchema))),
    offersAvailableTime: s.optional(s.dateTime()),
    _keysMap: {
      totalOfferCount: "TotalOfferCount",
      numberOfOffers: "NumberOfOffers",
      lowestPrices: "LowestPrices",
      buyBoxPrices: "BuyBoxPrices",
      listPrice: "ListPrice",
      competitivePriceThreshold: "CompetitivePriceThreshold",
      suggestedLowerPricePlusShipping: "SuggestedLowerPricePlusShipping",
      salesRankings: "SalesRankings",
      buyBoxEligibleOffers: "BuyBoxEligibleOffers",
      offersAvailableTime: "OffersAvailableTime",
    },
  },
  { additionalProperties: s.json() },
);
