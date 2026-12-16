import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BulkInventoryItem = {
  sellerSku: string;
  /** Declared on-hand quantity. Must be ≥ 0. */
  quantity: number;
  shipNode?: string;
  fulfillmentLag?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bulkInventoryItemProperties: s.Shape<BulkInventoryItem> = {
  sellerSku: s.string(),
  quantity: s.int(),
  shipNode: s.optional(s.string()),
  fulfillmentLag: s.optional(s.int()),
};

export const bulkInventoryItemInternalSchema: Schema<BulkInventoryItem> = s.object<BulkInventoryItem>(
  bulkInventoryItemProperties,
  { additionalProperties: s.json() },
);

export const bulkInventoryItemSchema: Schema<BulkInventoryItem> = s.lazySchema(() =>
  s.object<BulkInventoryItem>(
    {
      ...bulkInventoryItemProperties,
      quantity: s.int().check(s.gte(0)),
      fulfillmentLag: s.optional(s.int().check(s.gte(0), s.lte(14))),
    },
    { additionalProperties: s.json() },
  ),
);
