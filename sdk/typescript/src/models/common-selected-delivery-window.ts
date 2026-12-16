import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Selected delivery window attributes. */
export type CommonSelectedDeliveryWindow = {
  /**
   * The type of delivery window availability. Values: `AVAILABLE`, `BLOCKED`, `CONGESTED`,
   * `DISCOUNTED`.
   */
  availabilityType: string;
  /** Identifier of a delivery window option. */
  deliveryWindowOptionId: string;
  /** The timestamp at which this window can no longer be edited. */
  editableUntil?: Date;
  /**
   * The end timestamp of the window. In ISO 8601 local datetime format with pattern
   * `yyyy-MM-ddTHH:mm`, in the local time of the destination fulfillment center, so it carries no
   * UTC offset.
   */
  endDate: string;
  /**
   * The start timestamp of the window. In ISO 8601 local datetime format with pattern
   * `yyyy-MM-ddTHH:mm`, in the local time of the destination fulfillment center, so it carries no
   * UTC offset.
   */
  startDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonSelectedDeliveryWindowProperties: s.Shape<CommonSelectedDeliveryWindow> = {
  availabilityType: s.string(),
  deliveryWindowOptionId: s.string(),
  editableUntil: s.optional(s.dateTime()),
  endDate: s.string(),
  startDate: s.string(),
};

export const commonSelectedDeliveryWindowInternalSchema: Schema<CommonSelectedDeliveryWindow> =
  s.object<CommonSelectedDeliveryWindow>(commonSelectedDeliveryWindowProperties, {
    additionalProperties: s.json(),
  });

export const commonSelectedDeliveryWindowSchema: Schema<CommonSelectedDeliveryWindow> = s.lazySchema(() =>
  s.object<CommonSelectedDeliveryWindow>(
    {
      ...commonSelectedDeliveryWindowProperties,
      deliveryWindowOptionId: s
        .string()
        .check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
