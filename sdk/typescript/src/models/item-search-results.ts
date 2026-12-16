import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemInternalSchema, itemSchema, type Item } from "./item.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { refinementsSchema, type Refinements } from "./refinements.js";

/** Matching catalog items, result count, and available search navigation information. */
export type ItemSearchResults = {
  /** Number of matching catalog items reported by the search. */
  numberOfResults?: number;
  /** Pagination tokens, when available for the search operation. */
  pagination?: Pagination;
  /** Department and classification information associated with search results. */
  refinements?: Refinements;
  items?: Item[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemSearchResultsProperties: s.Shape<ItemSearchResults> = {
  numberOfResults: s.optional(s.int()),
  pagination: s.optional(s.lazy(() => paginationSchema)),
  refinements: s.optional(s.lazy(() => refinementsSchema)),
  items: s.optional(s.array(s.lazy(() => itemInternalSchema))),
};

export const itemSearchResultsInternalSchema: Schema<ItemSearchResults> = s.object<ItemSearchResults>(
  itemSearchResultsProperties,
  { additionalProperties: s.json() },
);

export const itemSearchResultsSchema: Schema<ItemSearchResults> = s.lazySchema(() =>
  s.object<ItemSearchResults>(
    {
      ...itemSearchResultsProperties,
      items: s.optional(s.array(s.lazy(() => itemSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
