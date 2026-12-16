import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains information pertaining to a delivery window option. */
export type CommonDeliveryWindowOption = {
  /**
   * The type of delivery window availability. Values: `AVAILABLE`, `BLOCKED`, `CONGESTED`,
   * `DISCOUNTED`.
   */
  availabilityType: string;
  /** Identifier of a delivery window option. */
  deliveryWindowOptionId: string;
  /**
   * The time at which this delivery window option ends. In ISO 8601 local datetime format with
   * pattern `yyyy-MM-ddTHH:mm`, in the local time of the destination fulfillment center, so it
   * carries no UTC offset.
   */
  endDate: string;
  /**
   * The time at which this delivery window option starts. In ISO 8601 local datetime format with
   * pattern `yyyy-MM-ddTHH:mm`, in the local time of the destination fulfillment center, so it
   * carries no UTC offset.
   */
  startDate: string;
  /**
   * The time at which this delivery window option is no longer valid. In ISO 8601 local datetime
   * format with pattern `yyyy-MM-ddTHH:mm`, in the local time of the destination fulfillment
   * center, so it carries no UTC offset.
   */
  validUntil: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonDeliveryWindowOptionProperties: s.Shape<CommonDeliveryWindowOption> = {
  availabilityType: s.string(),
  deliveryWindowOptionId: s.string(),
  endDate: s.string(),
  startDate: s.string(),
  validUntil: s.string(),
};

export const commonDeliveryWindowOptionInternalSchema: Schema<CommonDeliveryWindowOption> =
  s.object<CommonDeliveryWindowOption>(commonDeliveryWindowOptionProperties, {
    additionalProperties: s.json(),
  });

export const commonDeliveryWindowOptionSchema: Schema<CommonDeliveryWindowOption> = s.lazySchema(() =>
  s.object<CommonDeliveryWindowOption>(
    {
      ...commonDeliveryWindowOptionProperties,
      deliveryWindowOptionId: s
        .string()
        .check(s.minLength(36), s.maxLength(38), s.pattern("^[a-zA-Z0-9-]*$")),
    },
    { additionalProperties: s.json() },
  ),
);
