import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxonomyCategorySchema, type TaxonomyCategory } from "./taxonomy-category.js";

export type Taxonomy = {
  categories?: TaxonomyCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxonomySchema: Schema<Taxonomy> = s.object<Taxonomy>(
  {
    categories: s.optional(s.array(s.lazy(() => taxonomyCategorySchema))),
  },
  { additionalProperties: s.json() },
);
