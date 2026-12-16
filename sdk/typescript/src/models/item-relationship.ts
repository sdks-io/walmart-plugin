import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemSchema, type RelatedItem } from "./related-item.js";
import { typeSchema, type Type } from "./type.js";
import { variationThemeSchema, type VariationTheme } from "./variation-theme.js";

/** Relationship information between catalog items. */
export type ItemRelationship = {
  /** Type of relationship, such as `VARIATION`, `ACCESSORY`, or `BUNDLE_COMPONENT`. */
  type?: Type;
  childItems?: RelatedItem[];
  parentItems?: RelatedItem[];
  /** Attributes used to distinguish product variations, such as color and size. */
  variationTheme?: VariationTheme;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemRelationshipSchema: Schema<ItemRelationship> = s.object<ItemRelationship>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    childItems: s.optional(s.array(s.lazy(() => relatedItemSchema))),
    parentItems: s.optional(s.array(s.lazy(() => relatedItemSchema))),
    variationTheme: s.optional(s.lazy(() => variationThemeSchema)),
  },
  { additionalProperties: s.json() },
);
