import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Product type assigned to the catalog item. */
export type ItemProductType = {
  /** Walmart product type, such as Electronics or Clothing. */
  productType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemProductTypeSchema: Schema<ItemProductType> = s.object<ItemProductType>(
  {
    productType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
