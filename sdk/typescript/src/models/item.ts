import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemIdentifiersSchema, type ItemIdentifiers } from "./item-identifiers.js";
import { itemImageInternalSchema, itemImageSchema, type ItemImage } from "./item-image.js";
import { itemProductTypeSchema, type ItemProductType } from "./item-product-type.js";
import { itemRelationshipSchema, type ItemRelationship } from "./item-relationship.js";
import { salesRankInternalSchema, salesRankSchema, type SalesRank } from "./sales-rank.js";

/** Catalog information for an item in the specified marketplace. */
export type Item = {
  /**
   * Walmart catalog item identifier. Confirm whether this is a 14-digit Walmart Item ID or an
   * alphanumeric Walmart Product ID (WPID).
   */
  walmartItemId: string;
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId: string;
  /** Product attributes, such as name, brand, and description. */
  attributes?: Record<string, unknown>;
  /** Walmart item identifiers and seller SKU identifiers associated with the item. */
  identifiers?: ItemIdentifiers;
  images?: ItemImage[];
  productTypes?: ItemProductType[];
  salesRanks?: SalesRank[];
  /** Relationships between this catalog item and related catalog items. */
  relationships?: ItemRelationship[];
  /** Number of items in the variant group, when available. */
  variantCount?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemProperties: s.Shape<Item> = {
  walmartItemId: s.string(),
  marketplaceId: s.string(),
  attributes: s.optional(s.record(s.string(), s.unknown())),
  identifiers: s.optional(s.lazy(() => itemIdentifiersSchema)),
  images: s.optional(s.array(s.lazy(() => itemImageInternalSchema))),
  productTypes: s.optional(s.array(s.lazy(() => itemProductTypeSchema))),
  salesRanks: s.optional(s.array(s.lazy(() => salesRankInternalSchema))),
  relationships: s.optional(s.array(s.lazy(() => itemRelationshipSchema))),
  variantCount: s.optionalNullable(s.int()),
};

export const itemInternalSchema: Schema<Item> = s.object<Item>(itemProperties, {
  additionalProperties: s.json(),
});

export const itemSchema: Schema<Item> = s.lazySchema(() =>
  s.object<Item>(
    {
      ...itemProperties,
      images: s.optional(s.array(s.lazy(() => itemImageSchema))),
      salesRanks: s.optional(s.array(s.lazy(() => salesRankSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
