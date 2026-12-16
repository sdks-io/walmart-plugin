import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Shipment status to record. For completed deliveries, use the dedicated delivery operation. */
export const ShipmentStatusOrders = {
  ReadyForPickup: "READY_FOR_PICKUP",
  PickedUp: "PICKED_UP",
  InTransit: "IN_TRANSIT",
  OutForDelivery: "OUT_FOR_DELIVERY",
} as const;
export type ShipmentStatusOrders =
  | (typeof ShipmentStatusOrders)[keyof typeof ShipmentStatusOrders]
  | (string & {});

export const shipmentStatusOrdersSchema: EnumSchema<ShipmentStatusOrders> =
  s.enumOf<ShipmentStatusOrders>(ShipmentStatusOrders);
