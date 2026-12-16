import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationInventory = {
  nextToken?: string;
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationInventorySchema: Schema<PaginationInventory> = s.object<PaginationInventory>(
  {
    nextToken: s.optional(s.string()),
    totalCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
