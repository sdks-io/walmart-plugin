import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import {
  shipmentItemByShipmentIdInternalSchema,
  shipmentItemByShipmentIdSchema,
  type ShipmentItemByShipmentId,
} from "./shipment-item-by-shipment-id.js";

/**
 * The `getShipmentItemsByShipmentId` response . `pagination.nextToken` is sourced directly from
 * upstream Inbound Order Workflow's `NextToken` field (unlike most other list operations in this
 * API, which already use a lowercase `nextToken` upstream) -- pass it back as the `paginationToken`
 * query parameter to fetch the next page.
 */
export type GetShipmentItemsByShipmentIdResponse = {
  /** The items in the confirmed shipment. */
  items: ShipmentItemByShipmentId[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getShipmentItemsByShipmentIdResponseProperties: s.Shape<GetShipmentItemsByShipmentIdResponse> = {
  items: s.array(s.lazy(() => shipmentItemByShipmentIdInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const getShipmentItemsByShipmentIdResponseInternalSchema: Schema<GetShipmentItemsByShipmentIdResponse> =
  s.object<GetShipmentItemsByShipmentIdResponse>(getShipmentItemsByShipmentIdResponseProperties, {
    additionalProperties: s.json(),
  });

export const getShipmentItemsByShipmentIdResponseSchema: Schema<GetShipmentItemsByShipmentIdResponse> =
  s.lazySchema(() =>
    s.object<GetShipmentItemsByShipmentIdResponse>(
      {
        ...getShipmentItemsByShipmentIdResponseProperties,
        items: s.array(s.lazy(() => shipmentItemByShipmentIdSchema)),
        pagination: s.optional(s.lazy(() => commonPaginationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
