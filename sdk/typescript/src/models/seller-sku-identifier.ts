import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Walmart Marketplace, seller, and seller SKU identifiers for the item. */
export type SellerSkuIdentifier = {
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId: string;
  /** Seller identifier associated with the item. */
  sellerId: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sellerSku: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sellerSkuIdentifierSchema: Schema<SellerSkuIdentifier> = s.object<SellerSkuIdentifier>(
  {
    marketplaceId: s.string(),
    sellerId: s.string(),
    sellerSku: s.string(),
    _keysMap: {
      marketplaceId: "MarketplaceId",
      sellerId: "SellerId",
      sellerSku: "SellerSKU",
    },
  },
  { additionalProperties: s.json() },
);
