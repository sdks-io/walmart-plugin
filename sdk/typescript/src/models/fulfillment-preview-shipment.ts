import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FulfillmentPreviewShipment = {
  earliestShipDate?: Date;
  latestShipDate?: Date;
  earliestArrivalDate?: Date;
  latestArrivalDate?: Date;
  shippingNotes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fulfillmentPreviewShipmentSchema: Schema<FulfillmentPreviewShipment> =
  s.object<FulfillmentPreviewShipment>(
    {
      earliestShipDate: s.optional(s.dateTime()),
      latestShipDate: s.optional(s.dateTime()),
      earliestArrivalDate: s.optional(s.dateTime()),
      latestArrivalDate: s.optional(s.dateTime()),
      shippingNotes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
