import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import { shipmentItemSchema, type ShipmentItem } from "./shipment-item.js";

/** The `getShipmentItems` response. */
export type GetShipmentItemsResponse = {
  /** Shipment items matching the requested date-range filter. */
  items: ShipmentItem[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getShipmentItemsResponseProperties: s.Shape<GetShipmentItemsResponse> = {
  items: s.array(s.lazy(() => shipmentItemSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const getShipmentItemsResponseInternalSchema: Schema<GetShipmentItemsResponse> =
  s.object<GetShipmentItemsResponse>(getShipmentItemsResponseProperties, { additionalProperties: s.json() });

export const getShipmentItemsResponseSchema: Schema<GetShipmentItemsResponse> = s.lazySchema(() =>
  s.object<GetShipmentItemsResponse>(
    {
      ...getShipmentItemsResponseProperties,
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
