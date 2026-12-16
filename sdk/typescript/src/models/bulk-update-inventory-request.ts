import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bulkInventoryItemInternalSchema,
  bulkInventoryItemSchema,
  type BulkInventoryItem,
} from "./bulk-inventory-item.js";

export type BulkUpdateInventoryRequest = {
  /** Max 10 items. */
  items: BulkInventoryItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bulkUpdateInventoryRequestProperties: s.Shape<BulkUpdateInventoryRequest> = {
  items: s.array(s.lazy(() => bulkInventoryItemInternalSchema)),
};

export const bulkUpdateInventoryRequestInternalSchema: Schema<BulkUpdateInventoryRequest> =
  s.object<BulkUpdateInventoryRequest>(bulkUpdateInventoryRequestProperties, {
    additionalProperties: s.json(),
  });

export const bulkUpdateInventoryRequestSchema: Schema<BulkUpdateInventoryRequest> = s.lazySchema(() =>
  s.object<BulkUpdateInventoryRequest>(
    {
      ...bulkUpdateInventoryRequestProperties,
      items: s.array(s.lazy(() => bulkInventoryItemSchema)).check(s.minLength(1), s.maxLength(10)),
    },
    { additionalProperties: s.json() },
  ),
);
