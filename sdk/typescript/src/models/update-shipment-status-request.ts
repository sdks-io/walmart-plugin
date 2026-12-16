import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentStatusOrdersSchema, type ShipmentStatusOrders } from "./shipment-status-orders.js";
import {
  updateShipmentStatusLineSchema,
  type UpdateShipmentStatusLine,
} from "./update-shipment-status-line.js";

/** Request to record shipment status for specified order lines. */
export type UpdateShipmentStatusRequest = {
  /** Shipment status to record. For completed deliveries, use the dedicated delivery operation. */
  shipmentStatus: ShipmentStatusOrders;
  /**
   * Date and time when the shipment status changed, in ISO 8601 format. If omitted, the service
   * uses its current time.
   */
  statusDate?: Date;
  orderLines: UpdateShipmentStatusLine[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateShipmentStatusRequestProperties: s.Shape<UpdateShipmentStatusRequest> = {
  shipmentStatus: shipmentStatusOrdersSchema,
  statusDate: s.optional(s.dateTime()),
  orderLines: s.array(s.lazy(() => updateShipmentStatusLineSchema)),
};

export const updateShipmentStatusRequestInternalSchema: Schema<UpdateShipmentStatusRequest> =
  s.object<UpdateShipmentStatusRequest>(updateShipmentStatusRequestProperties, {
    additionalProperties: s.json(),
  });

export const updateShipmentStatusRequestSchema: Schema<UpdateShipmentStatusRequest> = s.lazySchema(() =>
  s.object<UpdateShipmentStatusRequest>(
    {
      ...updateShipmentStatusRequestProperties,
      orderLines: s.array(s.lazy(() => updateShipmentStatusLineSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
