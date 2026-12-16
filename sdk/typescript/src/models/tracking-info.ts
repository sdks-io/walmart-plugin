import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { carrierSchema, type Carrier } from "./carrier.js";
import { methodCodeSchema, type MethodCode } from "./method-code.js";

/** Carrier, tracking number, and shipment details. */
export type TrackingInfo = {
  /** Carrier responsible for the shipment. */
  carrier: Carrier;
  /** Carrier tracking number for the shipment. */
  trackingNumber: string;
  /** Date and time when the shipment was shipped, in ISO 8601 format. */
  shippedDate: Date;
  /** Shipping service method for the shipment. */
  methodCode?: MethodCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingInfoSchema: Schema<TrackingInfo> = s.object<TrackingInfo>(
  {
    carrier: carrierSchema,
    trackingNumber: s.string(),
    shippedDate: s.dateTime(),
    methodCode: s.optional(s.lazy(() => methodCodeSchema)),
  },
  { additionalProperties: s.json() },
);
