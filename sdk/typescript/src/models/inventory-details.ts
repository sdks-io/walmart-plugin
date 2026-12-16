import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  researchingQuantityInternalSchema,
  researchingQuantitySchema,
  type ResearchingQuantity,
} from "./researching-quantity.js";
import {
  reservedQuantityInternalSchema,
  reservedQuantitySchema,
  type ReservedQuantity,
} from "./reserved-quantity.js";
import {
  unfulfillableQuantityInternalSchema,
  unfulfillableQuantitySchema,
  type UnfulfillableQuantity,
} from "./unfulfillable-quantity.js";

/** Inventory quantity breakdown for a SKU at a ship node. */
export type InventoryDetails = {
  /** Walmart Ship Node ID this entry's quantities apply to. */
  shipNode?: string;
  /**
   * Timestamp of the most recent inventory update for this SKU at this ship node. Null if no update
   * timestamp is available.
   */
  lastUpdated?: Date | null;
  /**
   * Date from which this inventory is available to sell at this ship node. Null if no availability
   * date has been set.
   */
  inventoryAvailableDate?: string | null;
  /**
   * Units currently available to sell at this ship node. Null if the upstream quantity is
   * unavailable.
   */
  fulfillableQuantity?: number | null;
  /**
   * Total units physically at this ship node, including available, reserved, and unfulfillable
   * units. Null if unavailable.
   */
  onHandQuantity?: number | null;
  /** Breakdown of reserved quantities. */
  reservedQuantity?: ReservedQuantity;
  /**
   * Units currently under investigation for discrepancies between expected and physical on-hand
   * counts. Null if no units are under investigation.
   */
  researchingQuantity?: ResearchingQuantity | null;
  /**
   * Units that cannot be fulfilled due to damage, defects, or expiry. Null if no unfulfillable
   * units exist.
   */
  unfulfillableQuantity?: UnfulfillableQuantity | null;
  /**
   * Units for which a shipment has been created but not yet shipped. Null if no data is available.
   */
  inboundWorkingQuantity?: number | null;
  /**
   * Units that have been shipped to the fulfillment center but not yet received. Null if no data is
   * available.
   */
  inboundShippedQuantity?: number | null;
  /** Units that are being received at the fulfillment center. Null if no data is available. */
  inboundReceivingQuantity?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const inventoryDetailsProperties: s.Shape<InventoryDetails> = {
  shipNode: s.optional(s.string()),
  lastUpdated: s.optionalNullable(s.dateTime()),
  inventoryAvailableDate: s.optionalNullable(s.dateOnly()),
  fulfillableQuantity: s.optionalNullable(s.int()),
  onHandQuantity: s.optionalNullable(s.int()),
  reservedQuantity: s.optional(s.lazy(() => reservedQuantityInternalSchema)),
  researchingQuantity: s.optionalNullable(s.lazy(() => researchingQuantityInternalSchema)),
  unfulfillableQuantity: s.optionalNullable(s.lazy(() => unfulfillableQuantityInternalSchema)),
  inboundWorkingQuantity: s.optionalNullable(s.int()),
  inboundShippedQuantity: s.optionalNullable(s.int()),
  inboundReceivingQuantity: s.optionalNullable(s.int()),
};

export const inventoryDetailsInternalSchema: Schema<InventoryDetails> = s.object<InventoryDetails>(
  inventoryDetailsProperties,
  { additionalProperties: s.json() },
);

export const inventoryDetailsSchema: Schema<InventoryDetails> = s.lazySchema(() =>
  s.object<InventoryDetails>(
    {
      ...inventoryDetailsProperties,
      fulfillableQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      onHandQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      reservedQuantity: s.optional(s.lazy(() => reservedQuantitySchema)),
      researchingQuantity: s.optionalNullable(s.lazy(() => researchingQuantitySchema)),
      unfulfillableQuantity: s.optionalNullable(s.lazy(() => unfulfillableQuantitySchema)),
      inboundWorkingQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      inboundShippedQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      inboundReceivingQuantity: s.optionalNullable(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
