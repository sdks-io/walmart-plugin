import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productSchema, type Product } from "./product.js";

/** Schema for pricing information returned by the `getPricing` operation. */
export type Price = {
  /** Status of the pricing request for the item. */
  status: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sellerSku?: string;
  /** Walmart Item ID that identifies the item. */
  walmartItemId?: string;
  /** Pricing, offer, identifier, relationship, and sales information for an item. */
  product?: Product;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceSchema: Schema<Price> = s.object<Price>(
  {
    status: s.string(),
    sellerSku: s.optional(s.string()),
    walmartItemId: s.optional(s.string()),
    product: s.optional(s.lazy(() => productSchema)),
    _keysMap: {
      sellerSku: "SellerSKU",
      product: "Product",
    },
  },
  { additionalProperties: s.json() },
);
