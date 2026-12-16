import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taxonomyProductTypeGroupSchema,
  type TaxonomyProductTypeGroup,
} from "./taxonomy-product-type-group.js";

export type TaxonomyCategory = {
  /** Canonical category name (also the `category` query-filter value). */
  category?: string;
  description?: string;
  productTypeGroups?: TaxonomyProductTypeGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxonomyCategorySchema: Schema<TaxonomyCategory> = s.object<TaxonomyCategory>(
  {
    category: s.optional(s.string()),
    description: s.optional(s.string()),
    productTypeGroups: s.optional(s.array(s.lazy(() => taxonomyProductTypeGroupSchema))),
  },
  { additionalProperties: s.json() },
);
