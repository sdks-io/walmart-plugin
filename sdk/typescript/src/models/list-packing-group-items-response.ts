import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonItemInternalSchema, commonItemSchema, type CommonItem } from "./common-item.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listPackingGroupItems` response. */
export type ListPackingGroupItemsResponse = {
  /** A list of items in the packing group. */
  items: CommonItem[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPackingGroupItemsResponseProperties: s.Shape<ListPackingGroupItemsResponse> = {
  items: s.array(s.lazy(() => commonItemInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listPackingGroupItemsResponseInternalSchema: Schema<ListPackingGroupItemsResponse> =
  s.object<ListPackingGroupItemsResponse>(listPackingGroupItemsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPackingGroupItemsResponseSchema: Schema<ListPackingGroupItemsResponse> = s.lazySchema(() =>
  s.object<ListPackingGroupItemsResponse>(
    {
      ...listPackingGroupItemsResponseProperties,
      items: s.array(s.lazy(() => commonItemSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
