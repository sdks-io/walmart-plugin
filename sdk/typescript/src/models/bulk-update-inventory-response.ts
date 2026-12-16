import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bulkItemErrorSchema, type BulkItemError } from "./bulk-item-error.js";
import {
  updateInventoryResponseInternalSchema,
  updateInventoryResponseSchema,
  type UpdateInventoryResponse,
} from "./update-inventory-response.js";

export type BulkUpdateInventoryResponse = {
  succeeded?: UpdateInventoryResponse[];
  errors?: BulkItemError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bulkUpdateInventoryResponseProperties: s.Shape<BulkUpdateInventoryResponse> = {
  succeeded: s.optional(s.array(s.lazy(() => updateInventoryResponseInternalSchema))),
  errors: s.optional(s.array(s.lazy(() => bulkItemErrorSchema))),
};

export const bulkUpdateInventoryResponseInternalSchema: Schema<BulkUpdateInventoryResponse> =
  s.object<BulkUpdateInventoryResponse>(bulkUpdateInventoryResponseProperties, {
    additionalProperties: s.json(),
  });

export const bulkUpdateInventoryResponseSchema: Schema<BulkUpdateInventoryResponse> = s.lazySchema(() =>
  s.object<BulkUpdateInventoryResponse>(
    {
      ...bulkUpdateInventoryResponseProperties,
      succeeded: s.optional(s.array(s.lazy(() => updateInventoryResponseSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
