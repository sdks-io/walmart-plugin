import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonItemInternalSchema, commonItemSchema, type CommonItem } from "./common-item.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** Paginated response containing items in an inbound plan. */
export type ListInboundPlanItemsResponse = {
  /** Items included in the inbound plan. */
  items: CommonItem[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInboundPlanItemsResponseProperties: s.Shape<ListInboundPlanItemsResponse> = {
  items: s.array(s.lazy(() => commonItemInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listInboundPlanItemsResponseInternalSchema: Schema<ListInboundPlanItemsResponse> =
  s.object<ListInboundPlanItemsResponse>(listInboundPlanItemsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInboundPlanItemsResponseSchema: Schema<ListInboundPlanItemsResponse> = s.lazySchema(() =>
  s.object<ListInboundPlanItemsResponse>(
    {
      ...listInboundPlanItemsResponseProperties,
      items: s.array(s.lazy(() => commonItemSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
