import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusShippingSchema, type StatusShipping } from "./status-shipping.js";

export type TrackingSummary = {
  status?: StatusShipping;
  statusUpdatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackingSummarySchema: Schema<TrackingSummary> = s.object<TrackingSummary>(
  {
    status: s.optional(s.lazy(() => statusShippingSchema)),
    statusUpdatedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
