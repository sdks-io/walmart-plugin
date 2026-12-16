import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonBoxInternalSchema, commonBoxSchema, type CommonBox } from "./common-box.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listPackingGroupBoxes` response. */
export type ListPackingGroupBoxesResponse = {
  /** A list of boxes in the packing group. */
  boxes: CommonBox[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPackingGroupBoxesResponseProperties: s.Shape<ListPackingGroupBoxesResponse> = {
  boxes: s.array(s.lazy(() => commonBoxInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listPackingGroupBoxesResponseInternalSchema: Schema<ListPackingGroupBoxesResponse> =
  s.object<ListPackingGroupBoxesResponse>(listPackingGroupBoxesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPackingGroupBoxesResponseSchema: Schema<ListPackingGroupBoxesResponse> = s.lazySchema(() =>
  s.object<ListPackingGroupBoxesResponse>(
    {
      ...listPackingGroupBoxesResponseProperties,
      boxes: s.array(s.lazy(() => commonBoxSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
