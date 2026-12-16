import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  itemListingsItemsInternalSchema,
  itemListingsItemsSchema,
  type ItemListingsItems,
} from "./item-listings-items.js";
import { paginationListingsItemsSchema, type PaginationListingsItems } from "./pagination-listings-items.js";

/** Listings items that match the search criteria. */
export type ItemSearchResultsListingsItems = {
  /** Total number of listings items that match the search criteria. */
  numberOfResults: number;
  /** Pagination information for the search results. */
  pagination?: PaginationListingsItems;
  /** Listings items that match the search criteria. */
  items: ItemListingsItems[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemSearchResultsListingsItemsProperties: s.Shape<ItemSearchResultsListingsItems> = {
  numberOfResults: s.int(),
  pagination: s.optional(s.lazy(() => paginationListingsItemsSchema)),
  items: s.array(s.lazy(() => itemListingsItemsInternalSchema)),
};

export const itemSearchResultsListingsItemsInternalSchema: Schema<ItemSearchResultsListingsItems> =
  s.object<ItemSearchResultsListingsItems>(itemSearchResultsListingsItemsProperties, {
    additionalProperties: s.json(),
  });

export const itemSearchResultsListingsItemsSchema: Schema<ItemSearchResultsListingsItems> = s.lazySchema(() =>
  s.object<ItemSearchResultsListingsItems>(
    {
      ...itemSearchResultsListingsItemsProperties,
      items: s.array(s.lazy(() => itemListingsItemsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
