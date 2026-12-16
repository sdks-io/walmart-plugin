import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type Event = {
  /** Carrier-normalized event code (e.g. PICKED_UP, OUT_FOR_DELIVERY, DELIVERED, EXCEPTION). */
  eventCode: string;
  eventTime: Date;
  location?: Location;
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    eventCode: s.string(),
    eventTime: s.dateTime(),
    location: s.optional(s.lazy(() => locationSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
