import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idTypeFeesEstimateIdentifierSchema,
  type IdTypeFeesEstimateIdentifier,
} from "./id-type-fees-estimate-identifier.js";
import { priceToEstimateFeesSchema, type PriceToEstimateFees } from "./price-to-estimate-fees.js";

/** Item identifier and request information associated with the fee estimate result. */
export type FeesEstimateIdentifier = {
  /** Marketplace identifier associated with the fee estimate result. */
  marketplaceId?: string;
  /** Type of item identifier associated with the fee estimate result. */
  idType?: IdTypeFeesEstimateIdentifier;
  /** Item identifier associated with the fee estimate result. */
  idValue?: string;
  /** Indicates whether Walmart Fulfillment Services (WFS) fulfills the item. */
  isWalmartFulfilled?: boolean;
  /** Price information used to estimate fees. */
  priceToEstimateFees?: PriceToEstimateFees;
  /** Seller identifier associated with the fee estimate result. */
  sellerId?: string;
  /** Identifier provided in the request and returned with the fee estimate result. */
  sellerInputIdentifier?: string;
  /** Fulfillment program information associated with the fee estimate request. */
  optionalFulfillmentProgram?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feesEstimateIdentifierSchema: Schema<FeesEstimateIdentifier> = s.object<FeesEstimateIdentifier>(
  {
    marketplaceId: s.optional(s.string()),
    idType: s.optional(s.lazy(() => idTypeFeesEstimateIdentifierSchema)),
    idValue: s.optional(s.string()),
    isWalmartFulfilled: s.optional(s.boolean()),
    priceToEstimateFees: s.optional(s.lazy(() => priceToEstimateFeesSchema)),
    sellerId: s.optional(s.string()),
    sellerInputIdentifier: s.optional(s.string()),
    optionalFulfillmentProgram: s.optional(s.string()),
    _keysMap: {
      marketplaceId: "MarketplaceId",
      idType: "IdType",
      idValue: "IdValue",
      isWalmartFulfilled: "IsWalmartFulfilled",
      priceToEstimateFees: "PriceToEstimateFees",
      sellerId: "SellerId",
      sellerInputIdentifier: "SellerInputIdentifier",
      optionalFulfillmentProgram: "OptionalFulfillmentProgram",
    },
  },
  { additionalProperties: s.json() },
);
