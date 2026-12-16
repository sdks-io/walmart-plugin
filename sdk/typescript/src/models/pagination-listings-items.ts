import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Pagination information for the search results. */
export type PaginationListingsItems = {
  /** Token for retrieving the next page of results. This field is absent on the last page. */
  nextToken?: string;
  /** Token for retrieving the previous page of results. This field is absent on the first page. */
  previousToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationListingsItemsSchema: Schema<PaginationListingsItems> =
  s.object<PaginationListingsItems>(
    {
      nextToken: s.optional(s.string()),
      previousToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
