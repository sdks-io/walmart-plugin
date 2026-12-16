import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonPaginationInternalSchema,
  commonPaginationSchema,
  type CommonPagination,
} from "./common-pagination.js";
import {
  shipmentSummaryInternalSchema,
  shipmentSummarySchema,
  type ShipmentSummary,
} from "./shipment-summary.js";

/** The `getShipments` response. */
export type GetShipmentsResponse = {
  /** Shipments matching the requested filters. */
  shipments: ShipmentSummary[];
  /** Contains tokens to fetch from a certain page. */
  pagination?: CommonPagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getShipmentsResponseProperties: s.Shape<GetShipmentsResponse> = {
  shipments: s.array(s.lazy(() => shipmentSummaryInternalSchema)),
  pagination: s.optional(s.lazy(() => commonPaginationInternalSchema)),
};

export const getShipmentsResponseInternalSchema: Schema<GetShipmentsResponse> =
  s.object<GetShipmentsResponse>(getShipmentsResponseProperties, { additionalProperties: s.json() });

export const getShipmentsResponseSchema: Schema<GetShipmentsResponse> = s.lazySchema(() =>
  s.object<GetShipmentsResponse>(
    {
      ...getShipmentsResponseProperties,
      shipments: s.array(s.lazy(() => shipmentSummarySchema)),
      pagination: s.optional(s.lazy(() => commonPaginationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
