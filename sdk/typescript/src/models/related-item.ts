import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelatedItem = {
  /** Walmart item ID of the related catalog item. */
  walmartItemId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemSchema: Schema<RelatedItem> = s.object<RelatedItem>(
  {
    walmartItemId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
