import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionTypeSchema, type ConditionType } from "./condition-type.js";
import {
  itemImageListingsItemsInternalSchema,
  itemImageListingsItemsSchema,
  type ItemImageListingsItems,
} from "./item-image-listings-items.js";
import { statusSchema, type Status } from "./status.js";

/** Listing summary for a specific marketplace. */
export type ItemSummaryByMarketplace = {
  marketplaceId?: string;
  /** Walmart item identifier. */
  walmartItemId?: string;
  /** Walmart product type. */
  productType?: string;
  /** Condition of the item. */
  conditionType?: ConditionType;
  /** Status of the listing. */
  status?: Status;
  /** Name of the item. */
  itemName?: string;
  /** Date and time when the listing was created. */
  createdDate?: Date;
  /** Date and time when the listing was last updated. */
  lastUpdatedDate?: Date;
  /** Image associated with the listing. */
  mainImage?: ItemImageListingsItems;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemSummaryByMarketplaceProperties: s.Shape<ItemSummaryByMarketplace> = {
  marketplaceId: s.optional(s.string()),
  walmartItemId: s.optional(s.string()),
  productType: s.optional(s.string()),
  conditionType: s.optional(s.lazy(() => conditionTypeSchema)),
  status: s.optional(s.lazy(() => statusSchema)),
  itemName: s.optional(s.string()),
  createdDate: s.optional(s.dateTime()),
  lastUpdatedDate: s.optional(s.dateTime()),
  mainImage: s.optional(s.lazy(() => itemImageListingsItemsInternalSchema)),
};

export const itemSummaryByMarketplaceInternalSchema: Schema<ItemSummaryByMarketplace> =
  s.object<ItemSummaryByMarketplace>(itemSummaryByMarketplaceProperties, { additionalProperties: s.json() });

export const itemSummaryByMarketplaceSchema: Schema<ItemSummaryByMarketplace> = s.lazySchema(() =>
  s.object<ItemSummaryByMarketplace>(
    {
      ...itemSummaryByMarketplaceProperties,
      mainImage: s.optional(s.lazy(() => itemImageListingsItemsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
