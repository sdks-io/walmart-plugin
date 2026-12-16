import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Small Parcel Delivery (SPD) tracking items input information. */
export type CommonSpdTrackingItemInput = {
  /** The ID provided by Walmart that identifies a given box. */
  boxId: string;
  /** The tracking ID associated with each box in a non-partnered SPD shipment. */
  trackingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSpdTrackingItemInputProperties: s.Shape<CommonSpdTrackingItemInput> = {
  boxId: s.string(),
  trackingId: s.string(),
};

export const commonSpdTrackingItemInputInternalSchema: Schema<CommonSpdTrackingItemInput> =
  s.object<CommonSpdTrackingItemInput>(commonSpdTrackingItemInputProperties, {
    additionalProperties: s.json(),
  });

export const commonSpdTrackingItemInputSchema: Schema<CommonSpdTrackingItemInput> = s.lazySchema(() =>
  s.object<CommonSpdTrackingItemInput>(
    {
      ...commonSpdTrackingItemInputProperties,
      boxId: s.string().check(s.minLength(1), s.maxLength(1024)),
      trackingId: s.string().check(s.minLength(1), s.maxLength(64)),
    },
    { additionalProperties: s.json() },
  ),
);
