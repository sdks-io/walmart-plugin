import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionTypeProductPricingSchema,
  type ConditionTypeProductPricing,
} from "./condition-type-product-pricing.js";

/** Marketplace and item identifiers associated with the offer results. */
export type ItemIdentifierProductPricing = {
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId: string;
  /** Walmart Item ID that identifies the item. */
  walmartItemId?: string;
  /** Seller stock keeping unit (SKU) that identifies the item. */
  sellerSku?: string;
  /** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
  itemCondition: ConditionTypeProductPricing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemIdentifierProductPricingSchema: Schema<ItemIdentifierProductPricing> =
  s.object<ItemIdentifierProductPricing>(
    {
      marketplaceId: s.string(),
      walmartItemId: s.optional(s.string()),
      sellerSku: s.optional(s.string()),
      itemCondition: conditionTypeProductPricingSchema,
      _keysMap: {
        marketplaceId: "MarketplaceId",
        sellerSku: "SellerSKU",
        itemCondition: "ItemCondition",
      },
    },
    { additionalProperties: s.json() },
  );
