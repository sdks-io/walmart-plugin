import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonBoxInternalSchema, commonBoxSchema, type CommonBox } from "./common-box.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** Paginated response containing boxes in an inbound plan. */
export type ListInboundPlanBoxesResponse = {
  /** Shipping boxes included in the inbound plan. */
  boxes: CommonBox[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listInboundPlanBoxesResponseProperties: s.Shape<ListInboundPlanBoxesResponse> = {
  boxes: s.array(s.lazy(() => commonBoxInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listInboundPlanBoxesResponseInternalSchema: Schema<ListInboundPlanBoxesResponse> =
  s.object<ListInboundPlanBoxesResponse>(listInboundPlanBoxesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listInboundPlanBoxesResponseSchema: Schema<ListInboundPlanBoxesResponse> = s.lazySchema(() =>
  s.object<ListInboundPlanBoxesResponse>(
    {
      ...listInboundPlanBoxesResponseProperties,
      boxes: s.array(s.lazy(() => commonBoxSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
