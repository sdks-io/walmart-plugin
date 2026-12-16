import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commonBoxInternalSchema, commonBoxSchema, type CommonBox } from "./common-box.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";

/** The `listShipmentBoxes` response. */
export type ListShipmentBoxesResponse = {
  /** A list of boxes in a shipment. */
  boxes: CommonBox[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShipmentBoxesResponseProperties: s.Shape<ListShipmentBoxesResponse> = {
  boxes: s.array(s.lazy(() => commonBoxInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const listShipmentBoxesResponseInternalSchema: Schema<ListShipmentBoxesResponse> =
  s.object<ListShipmentBoxesResponse>(listShipmentBoxesResponseProperties, {
    additionalProperties: s.json(),
  });

export const listShipmentBoxesResponseSchema: Schema<ListShipmentBoxesResponse> = s.lazySchema(() =>
  s.object<ListShipmentBoxesResponse>(
    {
      ...listShipmentBoxesResponseProperties,
      boxes: s.array(s.lazy(() => commonBoxSchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
