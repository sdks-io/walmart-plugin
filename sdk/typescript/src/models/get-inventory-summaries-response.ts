import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inventorySummaryInternalSchema,
  inventorySummarySchema,
  type InventorySummary,
} from "./inventory-summary.js";
import { paginationInventorySchema, type PaginationInventory } from "./pagination-inventory.js";

export type GetInventorySummariesResponse = {
  pagination?: PaginationInventory;
  inventorySummaries?: InventorySummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getInventorySummariesResponseProperties: s.Shape<GetInventorySummariesResponse> = {
  pagination: s.optional(s.lazy(() => paginationInventorySchema)),
  inventorySummaries: s.optional(s.array(s.lazy(() => inventorySummaryInternalSchema))),
};

export const getInventorySummariesResponseInternalSchema: Schema<GetInventorySummariesResponse> =
  s.object<GetInventorySummariesResponse>(getInventorySummariesResponseProperties, {
    additionalProperties: s.json(),
  });

export const getInventorySummariesResponseSchema: Schema<GetInventorySummariesResponse> = s.lazySchema(() =>
  s.object<GetInventorySummariesResponse>(
    {
      ...getInventorySummariesResponseProperties,
      inventorySummaries: s.optional(s.array(s.lazy(() => inventorySummarySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
