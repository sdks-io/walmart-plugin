import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailedShippingTimeTypeSchema,
  type DetailedShippingTimeType,
} from "./detailed-shipping-time-type.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "./offer-customer-type.js";
import {
  quantityDiscountPriceTypeSchema,
  type QuantityDiscountPriceType,
} from "./quantity-discount-price-type.js";
import { sellerFeedbackTypeSchema, type SellerFeedbackType } from "./seller-feedback-type.js";
import { shipsFromTypeSchema, type ShipsFromType } from "./ships-from-type.js";
import { wfsPrimeDetailsTypeSchema, type WfsPrimeDetailsType } from "./wfs-prime-details-type.js";

/** Pricing, fulfillment, shipping, condition, and seller information for an offer. */
export type OfferDetail = {
  /** Indicates whether the offer belongs to the seller making the request. */
  myOffer?: boolean;
  /**
   * Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`).
   */
  offerType?: OfferCustomerType;
  /**
   * Item subcondition. Possible values are `New`, `Mint`, `Very Good`, `Good`, `Acceptable`,
   * `Poor`, `Club`, `OEM`, `Warranty`, `Refurbished Warranty`, `Refurbished`, `Open Box`, and
   * `Other`.
   */
  subCondition: string;
  /** Name of the seller associated with the offer. */
  sellerName?: string;
  /** Information about the condition of the item. */
  conditionNotes?: string;
  /**
   * Seller feedback information, including the percentage of positive feedback and total number of
   * ratings.
   */
  sellerFeedbackRating?: SellerFeedbackType;
  /** Estimated time range in which an item is likely to ship after an order is placed. */
  shippingTime: DetailedShippingTimeType;
  /** Currency type and monetary value. */
  listingPrice: MoneyType;
  /** Item pricing information for bulk purchases. */
  quantityDiscountPrices?: QuantityDiscountPriceType[];
  /** Currency type and monetary value. */
  shipping: MoneyType;
  /** State and country from which the item ships. */
  shipsFrom?: ShipsFromType;
  /** Indicates whether Walmart Fulfillment Services (WFS) fulfills the offer. */
  isFulfilledByWfs: boolean;
  /** Walmart Fulfillment Services (WFS) Prime eligibility information for the offer. */
  wfsPrimeDetails?: WfsPrimeDetailsType;
  /** Indicates whether the offer is currently the Buy Box winner. */
  isBuyBoxWinner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerDetailSchema: Schema<OfferDetail> = s.object<OfferDetail>(
  {
    myOffer: s.optional(s.boolean()),
    offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
    subCondition: s.string(),
    sellerName: s.optional(s.string()),
    conditionNotes: s.optional(s.string()),
    sellerFeedbackRating: s.optional(s.lazy(() => sellerFeedbackTypeSchema)),
    shippingTime: detailedShippingTimeTypeSchema,
    listingPrice: moneyTypeSchema,
    quantityDiscountPrices: s.optional(s.array(s.lazy(() => quantityDiscountPriceTypeSchema))),
    shipping: moneyTypeSchema,
    shipsFrom: s.optional(s.lazy(() => shipsFromTypeSchema)),
    isFulfilledByWfs: s.boolean(),
    wfsPrimeDetails: s.optional(s.lazy(() => wfsPrimeDetailsTypeSchema)),
    isBuyBoxWinner: s.optional(s.boolean()),
    _keysMap: {
      myOffer: "MyOffer",
      subCondition: "SubCondition",
      sellerName: "SellerName",
      conditionNotes: "ConditionNotes",
      sellerFeedbackRating: "SellerFeedbackRating",
      shippingTime: "ShippingTime",
      listingPrice: "ListingPrice",
      shipping: "Shipping",
      shipsFrom: "ShipsFrom",
      isFulfilledByWfs: "IsFulfilledByWFS",
      wfsPrimeDetails: "WFSPrimeDetails",
      isBuyBoxWinner: "IsBuyBoxWinner",
    },
  },
  { additionalProperties: s.json() },
);
