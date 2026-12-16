import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fulfillmentChannelSchema, type FulfillmentChannel } from "./fulfillment-channel.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";
import { offerCustomerTypeSchema, type OfferCustomerType } from "./offer-customer-type.js";
import { priceTypeSchema, type PriceType } from "./price-type.js";
import {
  quantityDiscountPriceTypeSchema,
  type QuantityDiscountPriceType,
} from "./quantity-discount-price-type.js";

/** Pricing, fulfillment, condition, and seller SKU information for an offer. */
export type OfferTypeProductPricing = {
  /**
   * Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`).
   */
  offerType?: OfferCustomerType;
  /** Price information for an offer. `LandedPrice` is the sum of `ListingPrice` and `Shipping`. */
  buyingPrice: PriceType;
  /** Currency type and monetary value. */
  regularPrice: MoneyType;
  /** Currency type and monetary value. */
  businessPrice?: MoneyType;
  /** Item pricing information when buying in bulk. */
  quantityDiscountPrices?: QuantityDiscountPriceType[];
  /** Fulfillment channel for the offer listing. Possible values are `WFS` and `SELLER`. */
  fulfillmentChannel: FulfillmentChannel;
  /**
   * Item condition for the offer listing. Possible values are `New`, `Restored`, and `Pre-Owned`.
   */
  itemCondition: string;
  /** Item subcondition for the offer listing. */
  itemSubCondition: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sellerSku: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerTypeProductPricingSchema: Schema<OfferTypeProductPricing> =
  s.object<OfferTypeProductPricing>(
    {
      offerType: s.optional(s.lazy(() => offerCustomerTypeSchema)),
      buyingPrice: priceTypeSchema,
      regularPrice: moneyTypeSchema,
      businessPrice: s.optional(s.lazy(() => moneyTypeSchema)),
      quantityDiscountPrices: s.optional(s.array(s.lazy(() => quantityDiscountPriceTypeSchema))),
      fulfillmentChannel: fulfillmentChannelSchema,
      itemCondition: s.string(),
      itemSubCondition: s.string(),
      sellerSku: s.string(),
      _keysMap: {
        buyingPrice: "BuyingPrice",
        regularPrice: "RegularPrice",
        fulfillmentChannel: "FulfillmentChannel",
        itemCondition: "ItemCondition",
        itemSubCondition: "ItemSubCondition",
        sellerSku: "SellerSKU",
      },
    },
    { additionalProperties: s.json() },
  );
