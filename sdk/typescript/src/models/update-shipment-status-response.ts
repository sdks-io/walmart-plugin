import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shipmentStatusUpdateShipmentStatusResponseSchema,
  type ShipmentStatusUpdateShipmentStatusResponse,
} from "./shipment-status-update-shipment-status-response.js";

/** Recorded shipment status and timestamp. */
export type UpdateShipmentStatusResponse = {
  /** Purchase order identifier assigned by Walmart. */
  purchaseOrderId?: string;
  /** Shipment status recorded for the specified order lines. */
  shipmentStatus?: ShipmentStatusUpdateShipmentStatusResponse;
  /** Date and time when the status was updated, in ISO 8601 format. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateShipmentStatusResponseSchema: Schema<UpdateShipmentStatusResponse> =
  s.object<UpdateShipmentStatusResponse>(
    {
      purchaseOrderId: s.optional(s.string()),
      shipmentStatus: s.optional(s.lazy(() => shipmentStatusUpdateShipmentStatusResponseSchema)),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
