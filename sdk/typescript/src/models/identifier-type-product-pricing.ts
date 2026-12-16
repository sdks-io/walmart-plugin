import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sellerSkuIdentifierSchema, type SellerSkuIdentifier } from "./seller-sku-identifier.js";
import { walmartItemIdentifierSchema, type WalmartItemIdentifier } from "./walmart-item-identifier.js";

/**
 * Specifies the identifiers used to uniquely identify the item, including the Walmart Marketplace
 * item identifier and seller SKU identifier.
 */
export type IdentifierTypeProductPricing = {
  /** Walmart Marketplace and Walmart Item ID that identify the item. */
  marketplaceItem: WalmartItemIdentifier;
  /** Walmart Marketplace, seller, and seller SKU identifiers for the item. */
  skuIdentifier?: SellerSkuIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identifierTypeProductPricingSchema: Schema<IdentifierTypeProductPricing> =
  s.object<IdentifierTypeProductPricing>(
    {
      marketplaceItem: walmartItemIdentifierSchema,
      skuIdentifier: s.optional(s.lazy(() => sellerSkuIdentifierSchema)),
      _keysMap: {
        marketplaceItem: "MarketplaceItem",
        skuIdentifier: "SKUIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
