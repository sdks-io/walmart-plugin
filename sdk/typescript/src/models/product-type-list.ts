import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productTypeSummarySchema, type ProductTypeSummary } from "./product-type-summary.js";

export type ProductTypeList = {
  productTypes?: ProductTypeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productTypeListSchema: Schema<ProductTypeList> = s.object<ProductTypeList>(
  {
    productTypes: s.optional(s.array(s.lazy(() => productTypeSummarySchema))),
  },
  { additionalProperties: s.json() },
);
