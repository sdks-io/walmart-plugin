import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateInventoryRequest = {
  /** Declared on-hand quantity. Must be ≥ 0. */
  quantity: number;
  shipNode?: string;
  /** Lead time in days to ship (0-4 for standard) */
  fulfillmentLag?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateInventoryRequestProperties: s.Shape<UpdateInventoryRequest> = {
  quantity: s.int(),
  shipNode: s.optional(s.string()),
  fulfillmentLag: s.optional(s.int()),
};

export const updateInventoryRequestInternalSchema: Schema<UpdateInventoryRequest> =
  s.object<UpdateInventoryRequest>(updateInventoryRequestProperties, { additionalProperties: s.json() });

export const updateInventoryRequestSchema: Schema<UpdateInventoryRequest> = s.lazySchema(() =>
  s.object<UpdateInventoryRequest>(
    {
      ...updateInventoryRequestProperties,
      quantity: s.int().check(s.gte(0)),
      fulfillmentLag: s.optional(s.int().check(s.gte(0), s.lte(14))),
    },
    { additionalProperties: s.json() },
  ),
);
