import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityTypeSchema, type AvailabilityType } from "./availability-type.js";

/** Estimated time range in which an item is likely to ship after an order is placed. */
export type DetailedShippingTimeType = {
  /**
   * Minimum estimated time, in hours, until the item is likely to ship after the order is placed.
   */
  minimumHours?: number;
  /**
   * Maximum estimated time, in hours, until the item is likely to ship after the order is placed.
   */
  maximumHours?: number;
  /** Date when the item will be available for shipping. */
  availableDate?: string;
  /**
   * Indicates whether the item is available for shipping now, on a known future date, or on an
   * unspecified future date.
   */
  availabilityType?: AvailabilityType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailedShippingTimeTypeSchema: Schema<DetailedShippingTimeType> =
  s.object<DetailedShippingTimeType>(
    {
      minimumHours: s.optional(s.int()),
      maximumHours: s.optional(s.int()),
      availableDate: s.optional(s.string()),
      availabilityType: s.optional(s.lazy(() => availabilityTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
