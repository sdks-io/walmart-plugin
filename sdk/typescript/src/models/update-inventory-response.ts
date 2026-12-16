import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateInventoryResponse = {
  sellerSku?: string;
  /** Echoed from request — plain integer, unit always EA. */
  quantity?: number;
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateInventoryResponseProperties: s.Shape<UpdateInventoryResponse> = {
  sellerSku: s.optional(s.string()),
  quantity: s.optional(s.int()),
  updatedAt: s.optional(s.dateTime()),
};

export const updateInventoryResponseInternalSchema: Schema<UpdateInventoryResponse> =
  s.object<UpdateInventoryResponse>(updateInventoryResponseProperties, { additionalProperties: s.json() });

export const updateInventoryResponseSchema: Schema<UpdateInventoryResponse> = s.lazySchema(() =>
  s.object<UpdateInventoryResponse>(
    {
      ...updateInventoryResponseProperties,
      quantity: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
