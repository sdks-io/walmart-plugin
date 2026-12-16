import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import {
  inventoryDetailsInternalSchema,
  inventoryDetailsSchema,
  type InventoryDetails,
} from "./inventory-details.js";

/**
 * One row per seller SKU. Inventory quantities are broken out per ship-node in `inventoryDetails[]`
 * — a SKU stocked at multiple ship-nodes has multiple entries.
 */
export type InventorySummary = {
  sellerSku: string;
  /** Item title as listed on the marketplace. Null if not available. */
  productName?: string | null;
  walmartItemId?: string;
  /** Item condition. */
  condition?: Condition;
  /**
   * Inventory quantity breakdown per ship-node. One entry per ship-node this SKU has an active node
   * for. Empty array if the SKU is known but has no active ship-node entries.
   */
  inventoryDetails?: InventoryDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const inventorySummaryProperties: s.Shape<InventorySummary> = {
  sellerSku: s.string(),
  productName: s.optionalNullable(s.string()),
  walmartItemId: s.optional(s.string()),
  condition: s.optional(s.lazy(() => conditionSchema)),
  inventoryDetails: s.optional(s.array(s.lazy(() => inventoryDetailsInternalSchema))),
};

export const inventorySummaryInternalSchema: Schema<InventorySummary> = s.object<InventorySummary>(
  inventorySummaryProperties,
  { additionalProperties: s.json() },
);

export const inventorySummarySchema: Schema<InventorySummary> = s.lazySchema(() =>
  s.object<InventorySummary>(
    {
      ...inventorySummaryProperties,
      inventoryDetails: s.optional(s.array(s.lazy(() => inventoryDetailsSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
