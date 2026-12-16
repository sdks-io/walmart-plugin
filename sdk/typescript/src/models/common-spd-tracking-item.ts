import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains information used to track and identify a Small Parcel Delivery (SPD) item. */
export type CommonSpdTrackingItem = {
  /** The ID provided by Walmart that identifies a given box. */
  boxId?: string;
  /** The tracking ID associated with each box in a non-partnered SPD shipment. */
  trackingId?: string;
  /**
   * Indicates whether Walmart has validated the tracking number. Possible values: `VALID`,
   * `INVALID`, `UNKNOWN`. (aligned with the Inbound Order Workflow upstream vocabulary)
   */
  trackingNumberValidationStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSpdTrackingItemProperties: s.Shape<CommonSpdTrackingItem> = {
  boxId: s.optional(s.string()),
  trackingId: s.optional(s.string()),
  trackingNumberValidationStatus: s.optional(s.string()),
};

export const commonSpdTrackingItemInternalSchema: Schema<CommonSpdTrackingItem> =
  s.object<CommonSpdTrackingItem>(commonSpdTrackingItemProperties, { additionalProperties: s.json() });

export const commonSpdTrackingItemSchema: Schema<CommonSpdTrackingItem> = s.lazySchema(() =>
  s.object<CommonSpdTrackingItem>(
    {
      ...commonSpdTrackingItemProperties,
      boxId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      trackingId: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
      trackingNumberValidationStatus: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
