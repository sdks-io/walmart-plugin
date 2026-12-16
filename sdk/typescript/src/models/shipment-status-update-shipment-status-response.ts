import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Shipment status recorded for the specified order lines. */
export const ShipmentStatusUpdateShipmentStatusResponse = {
  ReadyForPickup: "READY_FOR_PICKUP",
  PickedUp: "PICKED_UP",
  InTransit: "IN_TRANSIT",
  OutForDelivery: "OUT_FOR_DELIVERY",
} as const;
export type ShipmentStatusUpdateShipmentStatusResponse =
  | (typeof ShipmentStatusUpdateShipmentStatusResponse)[keyof typeof ShipmentStatusUpdateShipmentStatusResponse]
  | (string & {});

export const shipmentStatusUpdateShipmentStatusResponseSchema: EnumSchema<ShipmentStatusUpdateShipmentStatusResponse> =
  s.enumOf<ShipmentStatusUpdateShipmentStatusResponse>(ShipmentStatusUpdateShipmentStatusResponse);
