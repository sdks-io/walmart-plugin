import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonItemInternalSchema, commonItemSchema, type CommonItem } from "./common-item.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listShipmentItems` response. */
export type ListShipmentItemsResponse = {
  /** The items in a shipment. */
  items: CommonItem[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShipmentItemsResponseProperties: s.Shape<ListShipmentItemsResponse> = {
  items: s.array(s.lazy(() => commonItemInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listShipmentItemsResponseInternalSchema: Schema<ListShipmentItemsResponse> =
  s.object<ListShipmentItemsResponse>(listShipmentItemsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listShipmentItemsResponseSchema: Schema<ListShipmentItemsResponse> = s.lazySchema(() =>
  s.object<ListShipmentItemsResponse>(
    {
      ...listShipmentItemsResponseProperties,
      items: s.array(s.lazy(() => commonItemSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
