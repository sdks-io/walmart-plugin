import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productTypeSummarySchema, type ProductTypeSummary } from "./product-type-summary.js";

export type TaxonomyProductTypeGroup = {
  productTypeGroupName?: string;
  description?: string;
  productTypes?: ProductTypeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxonomyProductTypeGroupSchema: Schema<TaxonomyProductTypeGroup> =
  s.object<TaxonomyProductTypeGroup>(
    {
      productTypeGroupName: s.optional(s.string()),
      description: s.optional(s.string()),
      productTypes: s.optional(s.array(s.lazy(() => productTypeSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
