import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether Walmart Item ID values or seller SKU values are used to identify the requested
 * items.
 */
export const ItemType = {
  WalmartItemId: "WalmartItemId",
  Sku: "Sku",
} as const;
export type ItemType = (typeof ItemType)[keyof typeof ItemType] | (string & {});

export const itemTypeSchema: EnumSchema<ItemType> = s.enumOf<ItemType>(ItemType);
