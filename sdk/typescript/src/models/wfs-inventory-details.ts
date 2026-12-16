import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemLifecycleSchema, type ItemLifecycle } from "./item-lifecycle.js";
import { publishingStatusSchema, type PublishingStatus } from "./publishing-status.js";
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
import { stockStatusSchema, type StockStatus } from "./stock-status.js";
import {
  unfulfillableQuantityInternalSchema,
  unfulfillableQuantitySchema,
  type UnfulfillableQuantity,
} from "./unfulfillable-quantity.js";
import {
  wfsInventoryAgeInternalSchema,
  wfsInventoryAgeSchema,
  type WfsInventoryAge,
} from "./wfs-inventory-age.js";
import {
  wfsUnavailableQuantityInternalSchema,
  wfsUnavailableQuantitySchema,
  type WfsUnavailableQuantity,
} from "./wfs-unavailable-quantity.js";

export type WfsInventoryDetails = {
  /** Current listing state of the item on Walmart.com. */
  publishingStatus?: PublishingStatus;
  /** Lifecycle state of the item in the Walmart catalog. */
  itemLifecycle?: ItemLifecycle;
  /** Stock health label based on current days of supply. */
  stockStatus?: StockStatus;
  /** Units currently available to sell. */
  fulfillableQuantity?: number;
  /**
   * Units reserved and not available for immediate sale. Null if no breakdown data is available.
   */
  reservedQuantity?: ReservedQuantity | null;
  /** Units currently in transit and not yet available to sell. */
  inboundQuantity?: number;
  /**
   * Total units physically at fulfillment centers, including available, reserved, and unavailable
   * units.
   */
  onHandQuantity?: number;
  unavailableQuantity?: WfsUnavailableQuantity;
  /**
   * Units under investigation for inventory discrepancies. Null if no units are under
   * investigation.
   */
  researchingQuantity?: ResearchingQuantity | null;
  /**
   * Units that cannot be fulfilled due to damage, defects, or expiry. Null if no unfulfillable
   * units exist.
   */
  unfulfillableQuantity?: UnfulfillableQuantity | null;
  /**
   * Units grouped by storage duration. Used for long-term storage fee assessment. 7 buckets:
   * days365Plus, days365To450, and days450Plus reflect the upstream split-aged-buckets feature —
   * days365Plus is the pre-split total.
   */
  inventoryAge?: WfsInventoryAge;
  /** Date item first arrived at a fulfillment center. Null if not yet received. */
  firstInStockDate?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const wfsInventoryDetailsProperties: s.Shape<WfsInventoryDetails> = {
  publishingStatus: s.optional(s.lazy(() => publishingStatusSchema)),
  itemLifecycle: s.optional(s.lazy(() => itemLifecycleSchema)),
  stockStatus: s.optional(s.lazy(() => stockStatusSchema)),
  fulfillableQuantity: s.optional(s.int()),
  reservedQuantity: s.optionalNullable(s.lazy(() => reservedQuantityInternalSchema)),
  inboundQuantity: s.optional(s.int()),
  onHandQuantity: s.optional(s.int()),
  unavailableQuantity: s.optional(s.lazy(() => wfsUnavailableQuantityInternalSchema)),
  researchingQuantity: s.optionalNullable(s.lazy(() => researchingQuantityInternalSchema)),
  unfulfillableQuantity: s.optionalNullable(s.lazy(() => unfulfillableQuantityInternalSchema)),
  inventoryAge: s.optional(s.lazy(() => wfsInventoryAgeInternalSchema)),
  firstInStockDate: s.optionalNullable(s.dateOnly()),
};

export const wfsInventoryDetailsInternalSchema: Schema<WfsInventoryDetails> = s.object<WfsInventoryDetails>(
  wfsInventoryDetailsProperties,
  { additionalProperties: s.json() },
);

export const wfsInventoryDetailsSchema: Schema<WfsInventoryDetails> = s.lazySchema(() =>
  s.object<WfsInventoryDetails>(
    {
      ...wfsInventoryDetailsProperties,
      fulfillableQuantity: s.optional(s.int().check(s.gte(0))),
      reservedQuantity: s.optionalNullable(s.lazy(() => reservedQuantitySchema)),
      inboundQuantity: s.optional(s.int().check(s.gte(0))),
      onHandQuantity: s.optional(s.int().check(s.gte(0))),
      unavailableQuantity: s.optional(s.lazy(() => wfsUnavailableQuantitySchema)),
      researchingQuantity: s.optionalNullable(s.lazy(() => researchingQuantitySchema)),
      unfulfillableQuantity: s.optionalNullable(s.lazy(() => unfulfillableQuantitySchema)),
      inventoryAge: s.optional(s.lazy(() => wfsInventoryAgeSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
