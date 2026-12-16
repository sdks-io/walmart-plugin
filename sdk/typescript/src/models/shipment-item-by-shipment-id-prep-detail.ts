import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One preparation instruction for a shipment item (upstream `PrepDetailsList` entry). */
export type ShipmentItemByShipmentIdPrepDetail = {
  /** Preparation instruction type (Labeling or Polybagging). */
  prepInstruction?: string;
  /** Who performs the prep. Currently hardcoded to `WALMART` upstream. */
  prepOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipmentItemByShipmentIdPrepDetailSchema: Schema<ShipmentItemByShipmentIdPrepDetail> =
  s.object<ShipmentItemByShipmentIdPrepDetail>(
    {
      prepInstruction: s.optional(s.string()),
      prepOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
