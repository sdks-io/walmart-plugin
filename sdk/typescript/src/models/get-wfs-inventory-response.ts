import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paginationInventorySchema, type PaginationInventory } from "./pagination-inventory.js";
import { wfsItemInternalSchema, wfsItemSchema, type WfsItem } from "./wfs-item.js";

export type GetWfsInventoryResponse = {
  pagination?: PaginationInventory;
  inventorySummaries?: WfsItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getWfsInventoryResponseProperties: s.Shape<GetWfsInventoryResponse> = {
  pagination: s.optional(s.lazy(() => paginationInventorySchema)),
  inventorySummaries: s.optional(s.array(s.lazy(() => wfsItemInternalSchema))),
};

export const getWfsInventoryResponseInternalSchema: Schema<GetWfsInventoryResponse> =
  s.object<GetWfsInventoryResponse>(getWfsInventoryResponseProperties, { additionalProperties: s.json() });

export const getWfsInventoryResponseSchema: Schema<GetWfsInventoryResponse> = s.lazySchema(() =>
  s.object<GetWfsInventoryResponse>(
    {
      ...getWfsInventoryResponseProperties,
      inventorySummaries: s.optional(s.array(s.lazy(() => wfsItemSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
