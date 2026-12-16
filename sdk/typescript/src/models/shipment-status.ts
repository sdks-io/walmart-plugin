import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a shipment, as returned by `getShipments` (upstream `ShipmentStatusList` /
 * `ShipmentData.ShipmentStatus`). A hard enum here is safe -- this is a net-new v4 response shape
 * with no pre-existing consumers, unlike the free-string `Shipment.status` field on the
 * `getShipment` sibling op (which carries the same vocabulary PLUS `UNCONFIRMED`, kept as a free
 * string there for that op's own historical reasons).
 */
export const ShipmentStatus = {
  PendingShipmentDetails: "PENDING_SHIPMENT_DETAILS",
  CarrierPending: "CARRIER_PENDING",
  TrackingNeeded: "TRACKING_NEEDED",
  Issues: "ISSUES",
  OutForDelivery: "OUT_FOR_DELIVERY",
  AwaitingTransit: "AWAITING_TRANSIT",
  InTransit: "IN_TRANSIT",
  TransferInProgress: "TRANSFER_IN_PROGRESS",
  Arrived: "ARRIVED",
  Receiving: "RECEIVING",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  Closed: "CLOSED",
  Processing: "PROCESSING",
} as const;
export type ShipmentStatus = (typeof ShipmentStatus)[keyof typeof ShipmentStatus] | (string & {});

export const shipmentStatusSchema: EnumSchema<ShipmentStatus> = s.enumOf<ShipmentStatus>(ShipmentStatus);
